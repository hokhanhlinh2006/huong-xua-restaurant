# Báo cáo PostgreSQL Setup – Backend Phase 1.5

**Ngày:** 10/12/2026  
**Trạng thái:** READY WITH CONDITIONS

## 1. Môi trường trước khi thiết lập

- macOS; Java 21.0.13; Gradle Wrapper 9.9.3.
- PostgreSQL 17.12 Homebrew, service `postgresql@17` ở trạng thái `started`.
- `pg_isready -h localhost -p 5432`: accepting connections.
- Workspace root không phải Git repository; không có Git status để báo cáo.
- Cấu hình cũ dùng DB name `huongxua`, không có Hikari pool config và đặt Hibernate JDBC timezone `UTC`.
- `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USERNAME`, `DB_PASSWORD` chưa được đặt trong environment. Không có `.pgpass`.

## 2. Database và application role đã kiểm tra

Trước thao tác, PostgreSQL chỉ có `postgres`, `template0`, `template1`; không có database `huong_xua` hay role `huong_xua_app`. Kết nối local administrator dùng role hiện tại `khanhly`.

Do các đối tượng đích chưa tồn tại, đã tạo:

- Database `huong_xua`, owner `huong_xua_app`, encoding `UTF8`.
- Role `huong_xua_app`: tạo với quyền tối thiểu (`NOSUPERUSER`, `NOCREATEDB`, `NOCREATEROLE`, `NOINHERIT`); hiện được giữ `NOLOGIN` do localhost dùng `trust` và role chưa có password.
- Kiểm tra catalog: role không có quyền superuser/create database/create role; `CONNECT` vào DB và `USAGE`/`CREATE` trong schema `public` được phép do role sở hữu database.
- DB không có bảng trong schema `public`; không tạo schema/bảng nghiệp vụ, migration hoặc dữ liệu.
- Server và DB xác nhận timezone `Asia/Ho_Chi_Minh`; `SHOW server_encoding` trả `UTF8`.

**Mật khẩu role chưa được thiết lập.** PostgreSQL catalog xác nhận role hiện chưa có password verifier. Không có secret được nhập, lưu hoặc ghi ra báo cáo. Cần chủ dự án đặt mật khẩu trực tiếp bằng `\password huong_xua_app` trong `psql`; không gửi mật khẩu qua chat.

`pg_hba_file_rules` ban đầu cho thấy kết nối TCP localhost tới `127.0.0.1` và `::1` dùng `trust` cho mọi database/role. Với sự chấp thuận của chủ dự án, đã thêm hai rule `scram-sha-256` chỉ cho `huong_xua_app` tới `huong_xua`, đặt trước các rule trust rộng hơn. PostgreSQL reload thành công; các rule mới không có parse error; `password_encryption` là `scram-sha-256`. Các rule khác không đổi. Role vẫn `NOLOGIN` cho đến khi chủ dự án đặt password.

## 3. Thay đổi đã thực hiện

- Cập nhật `backend/src/main/resources/application-dev.yml`:
  - JDBC URL mặc định đến `huong_xua`.
  - Username mặc định `huong_xua_app`; password bắt buộc từ `DB_PASSWORD`.
  - HikariCP development pool: tối đa 5 kết nối, idle tối thiểu 1, timeout/lifetime phù hợp cho local.
  - Khởi tạo session timezone `Asia/Ho_Chi_Minh`; Hibernate JDBC timezone cùng giá trị.
  - Giữ nguyên `ddl-auto: validate`, không bật schema generation.
- Cập nhật `backend/README.md` với lệnh Homebrew, cách kiểm tra service, quy trình kiểm tra/tạo DB và role, nhập mật khẩu an toàn bằng `\password`, environment variables và chạy backend.
- Không tạo `.env` hoặc `.env.example`; hiện không cần file mẫu. `.gitignore` hiện có `.env`, `.env.*` và ngoại lệ `!.env.example`.
- Loại trừ `UserDetailsServiceAutoConfiguration` để Spring không tạo và ghi log mật khẩu mặc định không được sử dụng; giữ nguyên Security filter chain và quy tắc bảo vệ hiện có.
- Đặt role mới thành `NOLOGIN` sau khi phát hiện `trust` trên localhost; thêm scoped SCRAM rules sau khi được owner chấp thuận. Chưa bật lại khi chưa có password.
- Không chỉnh `application-test.yml`, tests, dependencies, `SecurityConfiguration` hay API Health.

## 4. Cấu hình Spring Boot

Development profile lấy host/port/database/user/password từ environment variables (host `localhost`, port `5432`, database `huong_xua`, user `huong_xua_app` là giá trị mặc định). HikariCP dùng pool local tối đa 5 connections. PostgreSQL session và Hibernate JDBC được đặt `Asia/Ho_Chi_Minh`.

Test profile vẫn loại DataSource auto-configuration; test hiện tại không phụ thuộc PostgreSQL. Không tạo endpoint kiểm tra DB.

## 5. Kết quả xác minh PostgreSQL

| Kiểm tra | Kết quả |
|---|---|
| PostgreSQL version | PASS — 17.12 Homebrew |
| Service | PASS — Homebrew service `started` |
| TCP readiness | PASS — localhost:5432 accepting |
| Database | PASS — `huong_xua`, owner `huong_xua_app`, UTF8 |
| Role tồn tại/quyền DB | PASS — owner DB, không có đặc quyền admin |
| Role có thể đăng nhập | BLOCKED — hiện `NOLOGIN` đến khi cấu hình password auth an toàn |
| Host password authentication | PASS — scoped SCRAM rules có hiệu lực trước các rule trust rộng hơn |
| Server/DB timezone | PASS — `Asia/Ho_Chi_Minh` |
| Database encoding | PASS — `UTF8` |
| Public application tables | PASS — 0; không có schema nghiệp vụ |
| Đăng nhập TCP bằng application role | BLOCKED — chưa đặt mật khẩu |

Các truy vấn thuộc tính database được chạy qua local administrator role `khanhly`; đây **không** phải bằng chứng rằng `huong_xua_app` đã xác thực thành công.

## 6. Kết quả xác minh Spring Boot

- **Development profile/DataSource:** NOT RUN — thiếu password của application role; không thể xác minh đăng nhập JDBC mà không có owner nhập secret.
- **Hibernate/JPA khởi tạo với PostgreSQL:** NOT RUN — phụ thuộc DataSource authentication; không suy diễn thành công từ cấu hình hoặc unit test.
- **Health API bằng development profile:** NOT RUN vì cùng lý do. API source và test không thay đổi.
- Port `8080` hiện do nginx lắng nghe và trả `404` HTML cho health path; không phải Backend. Không dừng/thay đổi nginx. Dùng `SERVER_PORT=18080` cho lần chạy Backend tiếp theo.
- Không thấy lỗi connection refused/database not found trong bước kiểm tra server/database admin; không thực hiện kết nối JDBC bằng application role.
- Security vẫn được bật; kiểm thử security regression vẫn pass. Không còn generated default security password trong test logs sau khi loại user auto-configuration không dùng.

Để hoàn tất sau khi owner đặt mật khẩu:

1. Chủ dự án chạy `psql -d postgres`, nhập `\password huong_xua_app` tại prompt ẩn, rồi administrator bật `ALTER ROLE huong_xua_app LOGIN;`.
2. Xác minh bằng `psql -h localhost -p 5432 -U huong_xua_app -d huong_xua -W` và chạy `SELECT current_database(), current_user, version(); SHOW timezone; SHOW server_encoding;`.
3. Trong Terminal, nhập secret ẩn vào biến `DB_PASSWORD`, export các `DB_*`, chạy `./gradlew --no-daemon bootRun`; xác nhận Hibernate/JPA và Hikari khởi tạo không lỗi.
4. Dùng `SERVER_PORT=18080` vì port 8080 đang do nginx sử dụng; từ terminal khác gọi `curl -i http://localhost:18080/api/v1/health`, xác nhận HTTP 200; sau đó dừng server và `unset DB_PASSWORD`.

## 7. Test và build

- `./gradlew clean test`: **PASS**, 14 tests, 0 failures.
- `./gradlew build`: **PASS**.
- Đây là regression/unit/MVC tests theo test profile; không phải database integration test. Kết nối JDBC thật vẫn pending.

## 8. Vấn đề còn tồn tại

1. Owner cần đặt password application role trực tiếp trong `psql`, sau đó bật role `LOGIN`; không gửi password qua chat hoặc lưu trong source.
2. Owner xác nhận chưa chạy bước đặt password/kết nối/khởi chạy Spring. Không dựa vào xác nhận biểu mẫu trước đó do trạng thái PostgreSQL cho thấy role vẫn `NOLOGIN`/không password verifier; port 8080 là nginx.
3. Chưa thực hiện được TCP login của `huong_xua_app`, Spring DataSource initialization, Hibernate/JPA startup hoặc Health API khi bật `dev`.
4. Workspace chưa là Git repository nên không thể báo `git status`.
5. PostgreSQL server đã ở `Asia/Ho_Chi_Minh`; Hikari init statement cũng đặt session timezone rõ ràng. Không đổi cấu hình timezone toàn hệ thống.

## 9. File tạo mới/chỉnh sửa

### Tạo mới

- `backend/POSTGRESQL_SETUP_REPORT.md`

### Chỉnh sửa

- `backend/src/main/resources/application-dev.yml`
- `backend/README.md`
- `backend/src/main/java/vn/edu/huongxua/HuongXuaBackendApplication.java` — loại default generated user auto-configuration, không tắt Spring Security.
- `/opt/homebrew/var/postgresql@17/pg_hba.conf` — hai scoped SCRAM rules đã thêm theo owner approval; các rule khác giữ nguyên.

Không chỉnh `application.yml`, `application-test.yml`, code API, tests, build dependencies hoặc các tài liệu dự án khác. Không tạo file secret, không commit/push.

## 10. Acceptance checklist

| Tiêu chí | Trạng thái |
|---|---|
| PostgreSQL service hoạt động | PASS |
| Database `huong_xua` tồn tại | PASS |
| Role `huong_xua_app` tồn tại | PASS — hiện `NOLOGIN` |
| Scoped localhost password authentication | PASS — SCRAM rules đã nạp |
| Application role có password và LOGIN | BLOCKED — chủ dự án cần đặt password rồi bật LOGIN |
| Application user kết nối DB | BLOCKED |
| Spring Boot chạy development profile | NOT RUN |
| DataSource khởi tạo thành công | NOT RUN |
| Hibernate/JPA khởi tạo thành công | NOT RUN |
| Health API HTTP 200 với development profile | NOT RUN — 8080 thuộc nginx; dùng 18080 |
| Không hard-code password | PASS — kiểm tra source/config không tìm thấy |
| `.env` bị ignore | PASS — cấu hình `.gitignore` đã kiểm tra |
| Không sinh default security password không cần thiết | PASS — không còn trong test logs; filter chain vẫn được kiểm thử |
| `./gradlew clean test` | PASS — 14/14 |
| `./gradlew build` | PASS |
| README cập nhật | PASS |
| Báo cáo setup được tạo | PASS |

**Kết luận: READY WITH CONDITIONS.** Hạ tầng PostgreSQL local và cấu hình không-secret đã sẵn sàng; chưa thể nghiệm thu kết nối Spring Boot thực tế cho đến khi owner đặt password an toàn và các bước xác minh ở mục 6 hoàn tất.
