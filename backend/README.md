# Backend HƯƠNG XƯA

Backend Phase 1 là nền tảng Spring Boot cho dự án HƯƠNG XƯA. Phạm vi hiện tại gồm cấu hình PostgreSQL, bảo mật tối thiểu, API health check, response thống nhất, xử lý lỗi và kiểm thử. Chưa triển khai nghiệp vụ tài khoản, thực đơn, giỏ hàng, đơn hàng, thanh toán hoặc AI.

## Công nghệ

- Java 21.
- Spring Boot 4.2.0.
- Gradle Wrapper 9.9.3.
- Spring Web MVC, Spring Data JPA, Spring Security, Jakarta Validation.
- PostgreSQL JDBC Driver.
- JUnit 5, Spring Boot Test và MockMvc.

## Yêu cầu môi trường

- JDK 21.
- PostgreSQL 17 (hoặc phiên bản được dự án xác nhận tương thích).
- Homebrew trên macOS nếu cài/điều khiển PostgreSQL bằng các lệnh bên dưới.
- Mạng để Gradle tải wrapper và dependencies ở lần chạy đầu.

Không cần cài Gradle toàn hệ thống; dùng Gradle Wrapper trong thư mục này.

## Cài đặt và khởi động PostgreSQL trên macOS

Cài PostgreSQL 17 nếu máy chưa có:

```bash
brew install postgresql@17
```

Khởi động dịch vụ Homebrew và xác nhận đang nhận kết nối:

```bash
brew services start postgresql@17
brew services list
psql --version
pg_isready -h localhost -p 5432
```

Không khởi động lại nếu service đã ở trạng thái `started`.

## Database và application role

Database local sử dụng tên `huong_xua`; application role là `huong_xua_app`. Trước khi tạo, kết nối bằng PostgreSQL administrator của máy và kiểm tra database/role hiện có:

```bash
psql -d postgres
```

Trong `psql`, kiểm tra bằng `\du huong_xua_app` và `\l huong_xua`. Chỉ chạy các lệnh tạo nếu đối tượng tương ứng chưa tồn tại:

```sql
CREATE ROLE huong_xua_app NOLOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE NOINHERIT;
\password huong_xua_app
CREATE DATABASE huong_xua OWNER huong_xua_app ENCODING 'UTF8' TEMPLATE template0;
```

`\password` yêu cầu nhập mật khẩu hai lần mà không đưa mật khẩu vào câu lệnh hoặc shell history. Nếu role đã tồn tại, không chạy lại `CREATE ROLE`; chỉ đặt/cập nhật mật khẩu nếu cần. Nếu database đã tồn tại, không chạy lại `CREATE DATABASE` hoặc thay đổi owner/dữ liệu khi chưa kiểm tra.

Trước khi bật `LOGIN`, xác minh host authentication bằng `SHOW hba_file;` và:

```sql
SELECT line_number, type, database, user_name, address, auth_method
FROM pg_hba_file_rules
WHERE type = 'host'
ORDER BY line_number;
```

Không bật application role nếu localhost đang dùng `trust`, vì cách đó bỏ qua password. Chủ dự án đã chấp thuận thêm các rule SCRAM giới hạn cho database/role này vào `pg_hba.conf` cục bộ; chúng đứng trước rule `trust` rộng hơn. Các rule còn lại không bị thay đổi. Role vẫn ở `NOLOGIN` cho đến khi password được thiết lập.

Các rule đã áp dụng trên máy phát triển:

```text
host huong_xua huong_xua_app 127.0.0.1/32 scram-sha-256
host huong_xua huong_xua_app ::1/128 scram-sha-256
```

Đã reload PostgreSQL và xác nhận các rule trên được nạp không lỗi; `password_encryption` hiện là `scram-sha-256`. Sau khi đặt password trực tiếp bằng `\password huong_xua_app`, administrator chạy `ALTER ROLE huong_xua_app LOGIN;`.

Thoát `psql` bằng `\q`. Xác minh với application role:

```bash
psql -h localhost -p 5432 -U huong_xua_app -d huong_xua -W
```

Sau khi đăng nhập, có thể kiểm tra:

```sql
SELECT current_database(), current_user, version();
SHOW timezone;
SHOW server_encoding;
```

Mong đợi database `huong_xua`, role `huong_xua_app`, timezone `Asia/Ho_Chi_Minh`, encoding `UTF8`. Application role không phải superuser và không được cấp quyền tạo role/database.

## Cấu hình Backend và kết nối

Profile mặc định là `dev`. Cấu hình kết nối nằm trong `src/main/resources/application-dev.yml` và lấy thông tin từ environment variables:

| Biến | Mặc định | Ghi chú |
|---|---|---|
| `DB_HOST` | `localhost` | Host PostgreSQL |
| `DB_PORT` | `5432` | Port PostgreSQL |
| `DB_NAME` | `huong_xua` | Tên database |
| `DB_USERNAME` | `huong_xua_app` | Application role |
| `DB_PASSWORD` | Không có | Bắt buộc; không lưu trong source hoặc Git |
| `SERVER_PORT` | `8080` | Port của Backend |

`application-dev.yml` lấy JDBC URL, username và password từ environment variables (các giá trị mặc định chỉ áp dụng cho host, port, DB name và role). HikariCP development pool giới hạn tối đa 5 kết nối và khởi tạo session timezone `Asia/Ho_Chi_Minh`; Hibernate dùng cùng timezone và `ddl-auto: validate`. Không tự tạo/cập nhật schema.

Không đưa password vào source, README, shell command, `.env` hoặc Git. `.gitignore` loại trừ `.env` và `.env.*` nhưng cho phép `.env.example`; dự án hiện không tự nạp `.env`.

Trong Terminal, nhập password ẩn vào biến môi trường và chạy Backend:

```bash
export DB_HOST=localhost
export DB_PORT=5432
export DB_NAME=huong_xua
export DB_USERNAME=huong_xua_app
export SERVER_PORT=18080
printf 'DB_PASSWORD: '
read -s -r DB_PASSWORD
printf '\n'
export DB_PASSWORD
./gradlew --no-daemon bootRun
```

Sau khi dừng ứng dụng, xóa biến khỏi shell:

```bash
unset DB_PASSWORD
```

Trong terminal khác, gọi health endpoint:

```bash
curl -i http://localhost:18080/api/v1/health
```

Để xác nhận kết nối PostgreSQL, dựa trên log khởi động thành công của DataSource/Hibernate và kiểm tra thêm bằng `psql` với application role. Health endpoint chỉ kiểm tra Backend, không truy vấn database.

Trong môi trường hiện tại, nginx đang giữ port `8080`; dùng `SERVER_PORT=18080` để kiểm thử Backend mà không dừng hoặc thay đổi nginx.

## Chạy kiểm thử và build

```bash
./gradlew clean test
./gradlew build
```

Test dùng profile `test` để loại DataSource auto-configuration; vì vậy bộ test không cần PostgreSQL và không chứng minh kết nối database.

## Health Check API

`GET /api/v1/health` không yêu cầu đăng nhập. Các route khác mặc định bị từ chối cho đến khi được triển khai và cấu hình ở phase phù hợp.

Ví dụ:

```bash
curl -i http://localhost:8080/api/v1/health
```

Response thành công:

```json
{
  "success": true,
  "message": "Hệ thống đang hoạt động",
  "data": {
    "status": "UP",
    "service": "huong-xua-backend"
  },
  "timestamp": "2026-12-10T06:22:11.754095Z"
}
```

Health check chỉ xác nhận Backend đang hoạt động; không kiểm tra trạng thái PostgreSQL.

## Cấu trúc thư mục

```text
backend/
├── gradle/                         # Gradle Wrapper
├── src/
│   ├── main/
│   │   ├── java/vn/edu/huongxua/
│   │   │   ├── common/
│   │   │   │   ├── config/
│   │   │   │   ├── exception/
│   │   │   │   └── response/
│   │   │   ├── health/
│   │   │   └── HuongXuaBackendApplication.java
│   │   └── resources/
│   │       ├── application.yml
│   │       └── application-dev.yml
│   └── test/
│       ├── java/vn/edu/huongxua/
│       └── resources/application-test.yml
├── build.gradle
├── settings.gradle
└── README.md
```
