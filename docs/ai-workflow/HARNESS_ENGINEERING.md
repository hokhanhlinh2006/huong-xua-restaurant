# Harness Engineering – môi trường kiểm chứng cho Agent

Harness Engineering là thiết lập quy tắc, kiểm tra và bằng chứng để Agent thay đổi phần mềm an toàn, có thể lặp lại. Tài liệu này đề xuất quy trình; không cài công cụ, sửa build config, tạo CI hay chạy migration.

## 1. Hiện trạng workspace

Tại lần khảo sát, workspace chỉ có SRS và tài liệu Markdown. Chưa tìm thấy `package.json`, `build.gradle`, `gradlew`, `.github/workflows` hoặc Git repository. Vì vậy:

- `./gradlew clean test` là lệnh dự kiến theo stack, **chưa có wrapper để chạy/xác minh**.
- Chưa có cơ sở khẳng định `npm run lint`, `npm run build`, `npm run test` tồn tại; kiểm tra script trong `package.json` sau khi frontend được khởi tạo.
- Không có test/build runtime hiện tại; không tuyên bố pass.
- Không thay đổi cấu hình hoặc cài tooling trong task thiết lập quy trình.

## 2. Cổng xác minh

| Kiểm tra | Trước khi chạy | Quy trình / bằng chứng |
|---|---|---|
| Build | Kiểm tra wrapper, task, JDK/Node version, profile và dependency đã được project chốt | Chạy task phù hợp; ghi command, exit code, thời gian, commit/branch và lỗi đã che secret. |
| Automated tests | Xác định test runner, test scope, test DB cô lập và fixtures | Chạy targeted test trước; sau đó regression theo risk. Ghi ID, pass/fail/blocked/not run. |
| Static analysis/lint/format | Kiểm tra công cụ và config đã có trong repo | Chạy script thật; không tự thêm tool, không format toàn repo ngoài scope. |
| Environment validation | Kiểm tra tên biến bắt buộc và presence/type/URL format | Báo thiếu biến mà không in value, password, token hoặc toàn bộ process environment. |
| Test data | Xác nhận dữ liệu synthetic/seed version và môi trường | Tách test DB khỏi dữ liệu demo/prod; không tạo bàn, bank/QR, ingredients giả làm dữ liệu thật. |
| Logging/error | Kiểm tra logs/responses và cách correlation ID hoạt động | Che PII/secret; lỗi phải rõ và không success-shaped. |
| Database migration | Review migration, thứ tự, constraint và rollback/restore plan | Chỉ chạy trên DB local/test được cấp; kiểm tra schema/seed; không chạy destructive reset hay production migration tự động. |
| Secrets | Review diff/config/CI và secret scanning nếu tool đã có | Dùng environment/secret store; sample file chỉ tên biến hoặc giá trị giả; không echo secret. |
| Git safety | Kiểm tra `git status`, branch, diff và repo root | Không stage/commit/push/merge nếu không được yêu cầu; không dùng destructive reset/checkout. |

## 3. Pre-commit checks

Khi repository và scripts tồn tại, đề xuất checklist local trước khi tạo commit:

1. Xem diff và `git status`; loại bỏ secret/PII và file generated không cần thiết.
2. Chạy formatter/linter tương ứng với file đã đổi.
3. Chạy targeted tests; chạy build nếu thay đổi ảnh hưởng compile/package.
4. Kiểm tra migration và docs/traceability.
5. Người dùng quyết định có commit hay không; Agent không tự commit nếu chưa được yêu cầu.

Đây là quy trình đề xuất, không phải hook đã cấu hình.

## 4. Pull Request checks

Khi GitHub repo/CI được thiết lập, PR nên yêu cầu:

- Build FE/BE theo scripts thật.
- Unit/API/integration tests; PostgreSQL service riêng nếu cần.
- Lint/static analysis/format check nếu được cấu hình.
- Kiểm tra migration/seed trên DB test.
- Secret/dependency scan nếu đã được owner chọn.
- Review yêu cầu, quyền, diff, test evidence và traceability.

Không có `.github/workflows` hiện tại; không tạo pipeline cho tới khi được giao/phê duyệt. CI không deploy production tự động.

## 5. Khi build/test thất bại

1. Giữ nguyên trạng thái lỗi; ghi command, exit code, test ID và log đã che dữ liệu nhạy cảm.
2. Phân loại: lỗi code, test regression, môi trường, fixture, dependency hoặc flaky.
3. Đọc failure cụ thể, tái hiện bằng test tối thiểu; không chạy lặp vô hạn.
4. Nếu lỗi môi trường, ghi rõ điều kiện cần; không sửa expected behavior.
5. Sửa trong scope; chạy lại test mục tiêu và regression phù hợp.
6. Nếu cần đổi AC/scope/config dependency, dừng và xin owner.
7. Báo rõ lỗi còn lại; không chuyển `FAIL` thành `PASS` bằng cách bỏ test.

## 6. Lộ trình thiết lập

- **Tuần 3:** sau khi design/baseline được duyệt, khởi tạo wrapper/build và test profile theo kế hoạch; bổ sung health/config check tối thiểu.
- **Tuần 3–4:** thêm test/lint/format scripts dựa trên dependency đã được owner chấp thuận.
- **Tuần 4 trở đi:** thiết lập Postman/Playwright/JUnit checks phù hợp; CI sau khi có repository.
- **Trước tích hợp DB:** tạo test database credentials riêng; review migration trước apply.

Ngày/tuần là kế hoạch; xác nhận thực tế và năng lực 15 giờ/tuần trước khi cam kết. Không đặt CI/secret/database thật trong tài liệu mẫu.
