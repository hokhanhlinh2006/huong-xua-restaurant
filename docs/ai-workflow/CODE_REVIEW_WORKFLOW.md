# Code Review Workflow

Code Review là kiểm tra độc lập thay đổi so với đặc tả, nghiệp vụ và rủi ro. Reviewer ưu tiên lỗi thực tế, không dùng review để tự ý mở rộng scope.

## 1. Quy trình

1. Xác nhận PR/diff, Task/Feature, AC, files thay đổi và test evidence.
2. Đọc phần code đủ để hiểu caller/callee, module boundary và behavior liên quan.
3. Kiểm tra test có bao phủ behavior; chạy test chỉ khi được giao và môi trường an toàn.
4. Ghi finding theo mẫu bên dưới; nêu giới hạn review.
5. Developer xử lý BLOCKER/CRITICAL trước khi báo hoàn tất; các mức khác được sửa hoặc ghi quyết định.
6. Sau fix, reviewer đọc lại diff mới và regression evidence.

Reviewer phải độc lập với việc triển khai nếu khả năng cho phép. Nếu cùng Agent tự review, ghi rõ **self-review**, không nhận là review độc lập.

## 2. Checklist

- [ ] Đúng Requirement/Story/AC và scope đã duyệt?
- [ ] Logic nghiệp vụ và state transition đúng?
- [ ] Đúng architecture/module boundary?
- [ ] Code rõ, naming tiếng Anh nhất quán, dễ bảo trì?
- [ ] Lỗi/exception hiển thị rõ, không broad catch/success giả?
- [ ] Validation cả client lẫn server theo đúng authority?
- [ ] Authentication/session xử lý đúng?
- [ ] Authorization/ownership kiểm tra ở Backend?
- [ ] Transaction, concurrency, idempotency và history giữ toàn vẹn?
- [ ] Không lộ secrets/PII; không có injection/unsafe output?
- [ ] Hiệu năng phù hợp dữ liệu và MVP; không tối ưu quá sớm?
- [ ] Tests kiểm tra positive, negative, boundary và role phù hợp?
- [ ] Build/lint/format evidence đúng với script hiện có?
- [ ] API/DB docs/Traceability có được cập nhật?

## 3. Severity

| Mức | Ý nghĩa | Hành động |
|---|---|---|
| **BLOCKER** | Chặn tích hợp/phát hành; data loss, phạm vi sai hoặc lỗi nghiêm trọng không có workaround an toàn. | Không approve; dừng và xử lý/owner quyết định. |
| **CRITICAL** | Lỗi nghiêm trọng về security, quyền, giao dịch hoặc dữ liệu; khai thác/ảnh hưởng lớn. | Không approve; sửa và test trước merge/release. |
| **HIGH** | Lỗi nghiệp vụ/authorization/data integrity hoặc AC trọng yếu có tác động lớn. | Sửa trước khi hoàn tất; ngoại lệ chỉ khi owner chấp nhận rủi ro bằng văn bản. |
| **MEDIUM** | Lỗi có ảnh hưởng giới hạn, workaround tồn tại hoặc edge case quan trọng. | Sửa trong task hoặc tạo issue rõ ràng, owner quyết định nếu đổi scope. |
| **LOW** | Cải tiến nhỏ hoặc khả năng bảo trì không làm sai behavior hiện tại. | Đề xuất tùy chọn; không trình bày như blocker. |

Không nâng severity chỉ vì sở thích formatting; severity dựa trên tác động và khả năng xảy ra.

## 4. Mẫu finding

```text
[SEVERITY] Short title
File/symbol/line:
Evidence / condition:
Impact:
Expected behavior / source:
Suggested minimal fix:
Test that should catch it:
```

Mỗi finding phải trỏ vị trí cụ thể, giải thích tác động và có căn cứ. Kết luận “không thấy lỗi” chỉ áp dụng trong files/flows đã xem, không phải đảm bảo toàn hệ thống an toàn.

## 5. Thay đổi cần owner approval

Reviewer không tự sửa hoặc approve thay chủ dự án khi finding đòi hỏi thay nghiệp vụ, API contract, schema lớn, bảo mật, MVP scope, data policy hoặc deployment. Đưa lựa chọn và tác động để owner quyết định. Security review chuyên biệt chỉ được yêu cầu/chạy theo quy trình được dự án cho phép; không gắn nhãn “security audit” cho checklist thông thường.
