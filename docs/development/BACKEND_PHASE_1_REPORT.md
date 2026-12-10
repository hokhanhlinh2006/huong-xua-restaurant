# Báo cáo Backend Phase 1

**Ngày kiểm tra:** 10/12/2026  
**Trạng thái:** READY WITH CONDITIONS

## 1. Tổng quan

Đã khởi tạo Backend tại `backend/` bằng Java 21, Spring Boot 4.2.0 và Gradle Wrapper 9.9.3. Đã triển khai response envelope, `GET /api/v1/health`, cấu hình Security tối thiểu, Global Exception Handler, cấu hình PostgreSQL theo environment variables, README và kiểm thử.

Phase 1 không bao gồm nghiệp vụ đăng nhập, người dùng, danh mục/món ăn, giỏ hàng, đơn hàng, thanh toán, AI, frontend, schema nghiệp vụ hoặc migration. Không thay đổi SRS, tài liệu T003 hoặc quyết định nghiệp vụ.

## 2. Kiểm tra workspace trước khi triển khai

- Workspace chưa có source/backend hoặc cấu hình ứng dụng; đã tạo mới trong `backend/`.
- Không có Git repository tại workspace root; vì vậy không thể cung cấp `git status` hợp lệ.
- Java tại máy là OpenJDK 21.0.13 LTS.
- Gradle Wrapper của dự án là 9.9.3; build chạy bằng wrapper, không phụ thuộc Gradle cài toàn hệ thống.
- Không tìm thấy `psql` hoặc `pg_isready`; probe TCP tới `localhost:5432` trả `Connection refused`, nên PostgreSQL chưa chạy tại cổng mặc định.
- Tài liệu báo cáo được tạo trong `docs/development/` sau khi phát hiện thư mục chưa tồn tại.

## 3. Cấu trúc và file quan trọng

- `backend/build.gradle`, `settings.gradle`, `gradle/wrapper/`, `gradlew`: cấu hình và wrapper.
- `backend/src/main/java/vn/edu/huongxua/health/HealthController.java`: endpoint health.
- `backend/src/main/java/vn/edu/huongxua/common/response/`: response envelope và lỗi validation.
- `backend/src/main/java/vn/edu/huongxua/common/config/SecurityConfiguration.java`: chỉ mở `GET /api/v1/health`; từ chối các route khác.
- `backend/src/main/java/vn/edu/huongxua/common/exception/ApiExceptionHandler.java`: lỗi validation, 404 và lỗi không mong muốn.
- `backend/src/main/resources/application.yml`, `application-dev.yml`: cấu hình ứng dụng và PostgreSQL theo environment.
- `backend/src/test/resources/application-test.yml`: loại cấu hình DataSource trong test.
- `backend/README.md`: hướng dẫn chạy, cấu hình, test, build và API.

Không tạo package hoặc class rỗng cho các module nghiệp vụ chưa triển khai.

## 4. API

| Method | Endpoint | Quyền truy cập | Kết quả |
|---|---|---|---|
| GET | `/api/v1/health` | Public | HTTP 200, JSON envelope gồm `success`, `message`, `data.status`, `data.service`, `timestamp` |

Live verification bằng HTTP trả về `200` và JSON:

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

Lệnh kiểm tra live dùng `bootRun` với profile test và loại DataSource auto-configuration bằng tham số tạm thời; đây không phải bằng chứng PostgreSQL đã kết nối.

## 5. Testing

### TDD

- **RED:** trước khi tạo controller, chạy 7 test Health API. Cả 7 đều thất bại với HTTP 404 hoặc không có response JSON/JSON path, xác nhận endpoint chưa tồn tại.
- **GREEN/REFACTOR:** sau triển khai, chạy lại bộ test; tất cả 14 test pass.

### Test cases

| ID | Kiểm tra | Kết quả |
|---|---|---|
| TC01 | `GET /api/v1/health` trả HTTP 200 | PASS |
| TC02 | `success` là `true` | PASS |
| TC03 | Message tiếng Việt đúng yêu cầu | PASS |
| TC04 | `data.status` là `UP` | PASS |
| TC05 | `data.service` là `huong-xua-backend` | PASS |
| TC06 | Timestamp parse được theo ISO-8601 | PASS |
| TC07 | Content-Type tương thích `application/json` | PASS |
| TC08 | Health endpoint truy cập được khi chưa xác thực | PASS |
| Bổ sung | Route khác không được mở công khai | PASS |
| Bổ sung | Lỗi tài nguyên không tồn tại trả envelope HTTP 404 | PASS |
| Bổ sung | Request vi phạm validation trả HTTP 400 và chi tiết trường | PASS |
| Bổ sung | Lỗi ngoài dự kiến trả HTTP 500, không lộ chi tiết lỗi cho client | PASS |
| Bổ sung | Spring application context khởi tạo bằng test profile | PASS |

Kết quả tổng: **14 tests, 14 passed, 0 failed**.

## 6. Build

| Lệnh | Kết quả |
|---|---|
| `./gradlew clean test` | PASS |
| `./gradlew build` | PASS |
| Live `GET http://localhost:18080/api/v1/health` | HTTP 200, JSON đúng shape |

## 7. Code review

- **BLOCKER:** Không phát hiện.
- **CRITICAL:** Không phát hiện.
- **HIGH:** Không phát hiện trong phạm vi Phase 1.
- **MEDIUM:** Chưa xác minh được kết nối PostgreSQL do máy không có công cụ CLI và cổng mặc định không được xác nhận đang lắng nghe.
- **LOW:** Chưa có module nghiệp vụ hoặc test tích hợp database; nằm ngoài phạm vi Phase 1.

Security chỉ cho phép `GET /api/v1/health`; không bật Basic/Form login giả và không mở API khác. Exception không mong muốn được log server-side, client chỉ nhận thông báo tổng quát. Rà soát mã nguồn không tìm thấy password/API key hard-code; `DB_USERNAME` và `DB_PASSWORD` được yêu cầu từ environment.

## 8. Database

- Cấu hình PostgreSQL dùng `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USERNAME`, `DB_PASSWORD`.
- Database dự kiến `huongxua`, port mặc định `5432`.
- **Kết nối PostgreSQL: NOT VERIFIED.** Không có `psql`/`pg_isready` và không xác nhận được PostgreSQL đang chạy.
- Không tạo database, không chạy migration. JPA đặt `ddl-auto: validate`.
- Test độc lập database bằng test profile; kết quả test không được diễn giải thành database integration pass.

## 9. File changes

### Tạo mới

- `backend/.gitattributes`
- `backend/.gitignore`
- `backend/README.md`
- `backend/build.gradle`
- `backend/settings.gradle`
- `backend/gradlew`, `backend/gradlew.bat`
- `backend/gradle/wrapper/gradle-wrapper.jar`
- `backend/gradle/wrapper/gradle-wrapper.properties`
- `backend/src/main/java/vn/edu/huongxua/HuongXuaBackendApplication.java`
- `backend/src/main/java/vn/edu/huongxua/common/config/SecurityConfiguration.java`
- `backend/src/main/java/vn/edu/huongxua/common/exception/ApiExceptionHandler.java`
- `backend/src/main/java/vn/edu/huongxua/common/response/ApiResponse.java`
- `backend/src/main/java/vn/edu/huongxua/common/response/ValidationError.java`
- `backend/src/main/java/vn/edu/huongxua/health/HealthController.java`
- `backend/src/main/resources/application.yml`
- `backend/src/main/resources/application-dev.yml`
- `backend/src/test/java/vn/edu/huongxua/HuongXuaBackendApplicationTests.java`
- `backend/src/test/java/vn/edu/huongxua/common/exception/ApiExceptionHandlerTest.java`
- `backend/src/test/java/vn/edu/huongxua/health/HealthApiTest.java`
- `backend/src/test/java/vn/edu/huongxua/health/HealthSecurityTest.java`
- `backend/src/test/resources/application-test.yml`
- `docs/development/BACKEND_PHASE_1_REPORT.md`

### Thay đổi hoặc loại bỏ file scaffold

- `backend/.gitignore`: bổ sung loại trừ `.env` và biến thể; vẫn cho phép `.env.example`.
- `backend/build.gradle`: bỏ các test starter JPA, Security và Validation không được sử dụng; giữ MVC test starter cần cho JUnit/MockMvc.
- `backend/src/test/java/vn/edu/huongxua/HuongXuaBackendApplicationTests.java`: kích hoạt profile test để không cần PostgreSQL.
- `backend/src/main/resources/application.properties`: loại bỏ file mặc định do Initializr tạo, thay bằng YAML.
- `backend/HELP.md`: loại bỏ hướng dẫn Spring Initializr chung, không cần cho dự án sau khi có README riêng.

Không sửa source/tài liệu đã có bên ngoài phạm vi; không tạo `.env`, không commit hoặc push.

## 10. Đánh giá

**READY WITH CONDITIONS** cho Backend Phase 1: source, TDD, 14 test, build và live HTTP health check đều có bằng chứng pass. Điều kiện còn lại là cấu hình và xác minh PostgreSQL trong môi trường development trước khi tích hợp chức năng phụ thuộc database. Không đánh giá các phase nghiệp vụ là sẵn sàng hoặc đã được phê duyệt.
