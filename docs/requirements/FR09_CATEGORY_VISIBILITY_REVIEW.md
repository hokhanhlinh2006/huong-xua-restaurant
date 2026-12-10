# Rà soát FR-09 – Ẩn/hiện danh mục

**Trạng thái quyết định:** **PENDING OWNER CONFIRMATION**.  
**Nguồn:** SRS v1.0 FR-09/AC-10/§11; ODT-06; DEC-01; CP-06/CP-07; US-A02; PBI-11; TAC-14.  
**Lưu ý:** Không chọn phương án thay chủ dự án; không sửa các tài liệu nguồn.

## 1. Yêu cầu nguồn và điểm chưa thống nhất

FR-09 trong SRS v1.0 quy định ADMIN có thể **thêm, sửa, ẩn danh mục và món ăn**, đồng thời cập nhật giá, trạng thái và dữ liệu món. AC-10 chỉ nêu thêm/sửa/ẩn món, không nói riêng về trạng thái danh mục.

ODT-06 đã xác nhận chính sách ẩn/hiện món, không xóa vật lý món và giữ lịch sử. ODT-06 không chốt cách xử lý món khi danh mục bị ẩn. DEC-01 ghi thêm/sửa danh mục và yêu cầu đối chiếu khả năng ẩn/hiện danh mục với FR-09. US-A02/TAC-14 hiện mô tả thao tác ẩn/hiện danh mục nhưng TAC-14.6 vẫn để cách xử lý món thuộc danh mục ẩn cho chủ dự án xác nhận.

Ngoài ra, phạm vi quản lý menu trong tài liệu cần được đối chiếu với giới hạn MVP trước đó về việc không thêm/xóa món hoặc tạo danh mục mới. DEC-01/TAC-02 hiện diễn giải 38 món/8 danh mục là seed, không phải giới hạn. Cần xác nhận đây là quyết định phạm vi có hiệu lực nếu còn khác với baseline trước đó.

## 2. So sánh phương án

| Tiêu chí | Phương án A – ADMIN ẩn/hiện danh mục | Phương án B – Không ẩn/hiện danh mục trong MVP |
|---|---|---|
| Phạm vi chức năng | ADMIN thêm/sửa/ẩn/hiện danh mục. Danh mục ẩn không hiện với CUSTOMER; món thuộc danh mục ẩn cũng không hiện và không thể đặt. ADMIN/STAFF vẫn xem nội bộ. | ADMIN chỉ thêm/sửa danh mục; không có thao tác ẩn/hiện danh mục. Món vẫn có trạng thái ẩn/hiện riêng theo ODT-06. |
| Database | Cần lưu trạng thái danh mục. SRS §11 đã mô tả `categories.status`; cần quy định giá trị/trạng thái và bảo toàn liên kết món. Không xóa danh mục có dữ liệu. | Có thể vẫn giữ trường trạng thái do SRS §11 đã liệt kê, nhưng không dùng để thay đổi trạng thái trong MVP; cần quyết định giá trị mặc định và tránh dùng trạng thái mơ hồ. |
| API | ADMIN endpoint cập nhật trạng thái danh mục; endpoint menu công khai lọc danh mục ẩn và món thuộc danh mục ẩn. Backend phải chặn tạo đơn cho món trong danh mục ẩn. API nội bộ cho ADMIN/STAFF vẫn trả dữ liệu quản lý. | Không cung cấp thao tác đổi trạng thái danh mục; endpoint menu công khai không cần cascade lọc theo trạng thái danh mục. Vẫn phải chặn món ẩn theo ODT-06. |
| UI | Màn quản lý danh mục có nút ẩn/hiện và trạng thái; CUSTOMER không thấy danh mục/món ẩn. ADMIN/STAFF thấy trong giao diện nội bộ. | Không có nút ẩn/hiện danh mục; CUSTOMER thấy danh mục theo trạng thái mặc định; ADMIN/STAFF quản lý thêm/sửa. |
| Phân quyền | Chỉ ADMIN được thay đổi trạng thái danh mục. CUSTOMER không truy cập dữ liệu ẩn qua API công khai. STAFF/ADMIN xem dữ liệu nội bộ theo nhu cầu vận hành. | Chỉ ADMIN được thêm/sửa danh mục; không có endpoint ẩn/hiện. Phân quyền món vẫn theo ODT-06. |
| Acceptance Criteria | Bổ sung ca: ẩn danh mục làm ẩn toàn bộ món ở public, không đặt được; nội bộ vẫn xem; hiện lại khôi phục hiển thị; không xóa lịch sử. | Bỏ/đánh dấu không áp dụng ca ẩn/hiện danh mục; giữ ca ẩn/hiện món; xác nhận API không cung cấp thao tác ẩn danh mục. |
| Test Cases | Admin authorization; hiển thị công khai; gọi API trực tiếp; checkout món trong danh mục ẩn; hiện lại; snapshot đơn cũ; dữ liệu nội bộ; danh mục rỗng/có món. | Admin add/edit; không có toggle/API trạng thái; món ẩn vẫn bị chặn; danh mục không làm mất món/đơn; quyền truy cập. |
| Độ phức tạp | Trung bình: thêm/kiểm soát trạng thái, lọc nhất quán ở menu và checkout, kiểm thử nhiều lớp. SRS đã có trường `categories.status`, có thể giảm phần thay đổi schema nhưng chưa xác nhận mô hình thực tế. | Thấp hơn A: bỏ workflow toggle/cascade; vẫn cần kiểm tra yêu cầu FR-09 và xác định giá trị trạng thái danh mục trong schema. |
| Khả năng trong MVP 10 tuần | Có thể triển khai nếu xác nhận sớm, dữ liệu và phạm vi quản lý menu ổn định; cần ưu tiên trước khi chốt thiết kế menu/API. Không có căn cứ để bảo đảm effort hiện tại. | Có thể triển khai trong 10 tuần với phạm vi hẹp hơn, nhưng chỉ sau khi chủ dự án chấp thuận điều chỉnh FR-09/CP. |
| Tác động với SRS | Gần với FR-09 hiện hành; cần bổ sung quy tắc hiệu lực đối với các món thuộc danh mục ẩn. | Là thay đổi/ngoại lệ so với FR-09 hiện hành; phải có CP được chủ dự án duyệt và cập nhật SRS phiên bản kế tiếp. |

## 3. Các quy tắc chung ở cả hai phương án

- Món vẫn có khả năng ẩn/hiện theo ODT-06.
- Không xóa vật lý món ăn.
- Không xóa vật lý danh mục có dữ liệu liên quan; quy tắc danh mục rỗng cần nhất quán với DEC-01.
- Lịch sử đơn hàng và snapshot tên/giá không bị thay đổi khi món/danh mục đổi trạng thái.
- Chỉ ADMIN được thao tác quản trị; Backend phải kiểm tra quyền, không chỉ ẩn nút trên UI.
- CUSTOMER không thể đặt món không còn khả dụng theo trạng thái có hiệu lực.
- Không tạo thêm, xóa hoặc sửa danh sách 38 món/8 danh mục bằng dữ liệu giả trong quá trình rà soát.

## 4. Đánh giá và khuyến nghị

**Khuyến nghị chuyên môn:** Phương án A khớp trực tiếp hơn với FR-09 hiện hành và tránh âm thầm bỏ yêu cầu SRS. Tuy nhiên, không nên đưa vào baseline trước khi chủ dự án xác nhận cách xử lý món thuộc danh mục ẩn, quyền xem nội bộ và ranh giới quản lý danh mục trong MVP. Đây không phải lựa chọn thay chủ dự án.

Nếu chủ dự án chọn B, cần sửa CP-07/CP-06 để thể hiện rõ phạm vi bị loại khỏi MVP, cập nhật US-A02/PBI-11/TAC-14/Traceability và phê duyệt thay đổi SRS. Không thể dùng B như một giả định triển khai trong khi FR-09 còn hiệu lực.

## 5. Nội dung cần chủ dự án xác nhận

1. Chọn A hay B cho MVP.
2. Nếu chọn A: món thuộc danh mục ẩn có bị ẩn khỏi CUSTOMER, không thể đặt, nhưng vẫn xem trong giao diện nội bộ không?
3. Nếu chọn A: khi hiện lại danh mục, món có trạng thái ẩn riêng tiếp tục ẩn, đúng không?
4. Nếu chọn B: chấp thuận thay đổi phạm vi FR-09 qua CP và cập nhật SRS sau khi duyệt không?
5. Xác nhận quyết định có hiệu lực về 38 món/8 danh mục: cố định nội dung trong MVP hay chỉ là dữ liệu seed không giới hạn? Điều này ảnh hưởng TAC-02, TAC-14, PBI-11 và kiểm thử.

**Kết luận trạng thái:** **PENDING OWNER CONFIRMATION**. CP-07 vẫn chờ chủ dự án xác nhận; CP-06 không được hiểu là đã chốt cách ẩn danh mục.
