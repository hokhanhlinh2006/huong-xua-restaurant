# TDD Workflow

TDD (Test-Driven Development – phát triển dựa trên kiểm thử trước) dùng chu trình **RED → GREEN → REFACTOR**. Áp dụng cho thay đổi có logic/behavior đáng kiểm chứng; không ép cho đổi nội dung tài liệu hoặc thay đổi tĩnh không có logic.

## 1. RED

1. Chọn một Acceptance Criterion đã duyệt và viết test nhỏ nhất thể hiện behavior.
2. Chạy đúng test mới trong môi trường phù hợp.
3. Xác nhận test thất bại vì behavior chưa có, không phải compile/setup/fixture lỗi.
4. Ghi test ID, command, actual failure và lý do.

Không đổi expected result để làm test đỏ; nếu AC sai/thiếu, dừng và yêu cầu BA/owner sửa nguồn.

## 2. GREEN

1. Viết lượng code nhỏ nhất đáp ứng test.
2. Chạy test mục tiêu rồi các test liên quan.
3. Xác nhận không làm yếu validation, quyền, data integrity hoặc test cũ.
4. Ghi command/exit status và kết quả.

Không xóa test hoặc thêm fallback thành công giả để làm build xanh.

## 3. REFACTOR

1. Cải thiện tên, cấu trúc, trùng lặp và khả năng bảo trì; giữ behavior.
2. Chạy lại test mục tiêu và regression phù hợp.
3. Kiểm tra diff, formatter/linter/build có thật trong repository.
4. Chỉ hoàn tất khi test vẫn xanh và không có lỗi mới.

Nếu test fail sau refactor, phân loại regression/setup/expectation; không thay AC/test để che lỗi.

## 4. Áp dụng theo stack HƯƠNG XƯA

| Phần | Công cụ dự kiến | Dùng cho |
|---|---|---|
| Backend | JUnit 5, Spring Boot Test; MockMvc khi phù hợp | Domain/service, validation, authorization, HTTP contract, transaction/integration với test DB. |
| Frontend | Component test nếu có framework phù hợp trong repo; Playwright | Component behavior; E2E login/cart/checkout/role flows. |
| API | Postman Collection; tự động hóa nếu runner đã có | Contract, status/error, auth, negative/boundary, regression. |
| AI | Bộ evaluation riêng, mock provider và test tích hợp khi được cấu hình | Grounding, giá/menu, allergy safety, hallucination, timeout/fallback. |

Stack/framework phụ cho component testing, Postman runner và AI evaluator chưa được chốt/khảo sát trong workspace; không tự cài.

## 5. Quy tắc chọn test

- Bao gồm positive, negative, boundary, authorization, data integrity và exception theo rủi ro.
- Test API role/ownership ở server, không chỉ UI.
- Test migration/transaction trên database cô lập; không dùng production.
- Freeze `Clock` cho thời gian Takeaway; test data bàn/ingredients phải là synthetic và gắn nhãn.
- CP-dependent tests có status `BLOCKED` tới khi owner duyệt.
- TDD không thay thế code review, full regression hoặc AI safety review.

## 6. Không phù hợp để ép TDD

Thay đổi tài liệu thuần túy, cấu hình văn bản không có behavior, prototype UI bỏ đi hoặc investigation có thể dùng kiểm tra khác. Vẫn cần review nội dung và xác nhận không làm lệch quy tắc. Không dùng lý do “TDD không phù hợp” để bỏ test cho logic nghiệp vụ/bảo mật.

## 7. Bằng chứng tối thiểu

Mỗi task ghi: AC/Test ID, test fail ban đầu (nếu áp dụng), lệnh và kết quả RED/GREEN/REFACTOR, test regression, môi trường và lỗi còn mở. Không có code trong workspace hiện tại nên workflow này là hướng dẫn, chưa có runtime test evidence.
