# T003 – Decisions, ODT Resolution và SRS Change Requests

**Phiên bản:** 0.3 – Đã đồng bộ ODT-01–ODT-12; chờ xác nhận SRS conflict/nghiệm thu
**Nguồn xác nhận:** Quyết định nghiệp vụ và kế hoạch do chủ dự án cung cấp trong yêu cầu ngày 09/12/2026.  
**Nguyên tắc:** Tài liệu này ghi nhận trạng thái quyết định; không sửa SRS v1.0 gốc. Mã `T003-PROP-*` là ID đề xuất, không phải requirement ID chính thức.

## 1. Quyết định đã xác nhận

| ID | Quyết định | Truy nguyên/ảnh hưởng |
|---|---|---|
| DEC-01 | 38 món/8 danh mục là dữ liệu seed; không giới hạn tổng số món/danh mục. ADMIN thêm/sửa món, giá, hình ảnh, trạng thái và ẩn/hiện; thêm/sửa danh mục. Không xóa vật lý món trong MVP; chỉ xóa danh mục rỗng. Phạm vi ẩn/hiện danh mục cần đối chiếu SRS FR-09. | FR-02/FR-09, SRS §9, SRS AC-10; T003-PROP-01; TAC-02/TAC-14 |
| DEC-02 | Guest xem menu và thêm giỏ localStorage. Sau login, hệ thống gộp với giỏ tài khoản; cùng món thì cộng số lượng, giữ món chỉ có ở một giỏ, hiển thị kết quả. Merge một lần, retry/đăng nhập lại không cộng trùng và không tạo đơn. Backend kiểm tra giá/availability; giá đổi phải thông báo và yêu cầu xác nhận lại; món ngừng kinh doanh không đặt được. Login bắt buộc trước tạo đơn. | FR-06/FR-07, BR-01/BR-04/BR-05; T003-PROP-02; ODT-01; TAC-04/TAC-05/TAC-07 |
| DEC-03 | Dine-in chọn bàn từ danh sách cấu hình sẵn trong database; CUSTOMER chỉ chọn mã dạng B01/B02… do chủ dự án cung cấp, không tự nhập. Mã bàn lưu trong đơn và hiển thị STAFF. Không có UI quản lý bàn, sơ đồ, đặt bàn, trạng thái bàn hoặc kiểm tra bàn trống. | OPEN-02; T003-PROP-03; ODT-02; TAC-08 |
| DEC-04 | Takeaway bắt buộc tên người nhận, số điện thoại di động Việt Nam và thời gian nhận dự kiến hợp lệ trong tương lai theo Asia/Ho_Chi_Minh; lưu và hiển thị STAFF theo format ODT-09. | BR-07/OPEN-03; T003-PROP-04; ODT-03/09; TAC-09 |
| DEC-05 | Thanh toán CASH hoặc VIETQR. Dine-in: CASH tại quầy sau bữa ăn hoặc VIETQR. Takeaway: CASH khi nhận hoặc VIETQR. Trạng thái ban đầu UNPAID; STAFF/ADMIN kiểm tra thủ công và xác nhận PAID, lưu actor/time. CUSTOMER không đánh dấu đã thanh toán. Không có API ngân hàng, biên lai tải lên hoặc xác nhận tự động. | OPEN-01; T003-PROP-05; ODT-04; TAC-10 |
| DEC-06 | Hủy PENDING: CUSTOMER là chủ đơn, STAFF/ADMIN được hủy, không cần lý do. Hủy CONFIRMED/PREPARING/READY: CUSTOMER không tự hủy; STAFF/ADMIN được hủy và phải nhập lý do. COMPLETED/CANCELLED không hủy lại. Không xóa đơn; ghi actor/time. Đơn đã PAID bị hủy vẫn PAID; không có refund workflow/status; STAFF/ADMIN có thể ghi chú nội bộ. | OPEN-04/BR-11/FR-15; T003-PROP-06; ODT-05/10; TAC-12/TAC-13 |
| DEC-07 | CUSTOMER tự quản lý họ tên/số điện thoại; email chỉ sau xác minh; mật khẩu qua chức năng riêng. CUSTOMER không đổi role/trạng thái. ADMIN quản lý role/trạng thái và tài khoản STAFF; API kiểm tra quyền. | FR-05/FR-11/BR-12; T003-PROP-07; ODT-12; TAC-06/TAC-15 |
| DEC-08 | STAFF nhập/cập nhật thành phần món; chỉ ADMIN xác minh/phê duyệt và lưu người/thời điểm. Khi dữ liệu đổi, xác minh cũ mất hiệu lực. Chỉ dữ liệu hiện được xác minh mới dùng tư vấn dị ứng; CUSTOMER nhập nguyên liệu cần tránh; thiếu/chưa xác minh thì AI cảnh báo và khuyên hỏi nhân viên. | FR-13/BR-10/OPEN-05; T003-PROP-08; ODT-07; TAC-16/TAC-17 |
| DEC-09 | Kế hoạch 10 tuần: W1–2 phân tích/thiết kế; W3–4 Backend; W5–6 Frontend; W7 AI/tích hợp/ổn định; W8–9 kiểm thử; W10 regression/sửa lỗi/báo cáo/tài liệu/demo. Năng lực 15 giờ/tuần, 6 ngày/tuần, khoảng 2.5 giờ/ngày, tổng 150 giờ. | SMART Goals SG-01–SG-06; Backlog planning |

## 2. ODT-01–ODT-12 đã xác nhận (RESOLVED)

| ID | Trạng thái | Quyết định cuối cùng | Dữ liệu/giới hạn còn thiếu | Truy nguyên |
|---|---|---|---|---|
| ODT-01 | RESOLVED | Guest cart lưu localStorage. Khi đăng nhập, gộp với giỏ tài khoản; cùng món thì cộng số lượng, giữ các món chỉ có ở một giỏ, hiển thị giỏ sau gộp. Merge chỉ một lần và retry/đăng nhập lại không cộng trùng; merge không tạo đơn. Backend kiểm tra lại giá/trạng thái; đổi giá phải thông báo và yêu cầu xác nhận lại. | Không còn thiếu quy tắc merge. | US-C03/US-C04/US-X03; PBI-03/PBI-04; TAC-04/TAC-05/TAC-07 |
| ODT-02 | RESOLVED | Danh sách bàn Dine-in được cấu hình sẵn trong database; mã dạng B01, B02, B03… CUSTOMER chỉ chọn trong danh sách, không tự nhập; không có giao diện ADMIN quản lý bàn hay quản lý trạng thái bàn. Mã bàn lưu trong đơn và hiển thị STAFF. | Chủ dự án chưa cung cấp số lượng và danh sách mã bàn thực tế; không tự tạo danh sách cuối. | US-C06/US-S02; PBI-05/PBI-10; TAC-08/TAC-13 |
| ODT-03 | RESOLVED | Thời gian Takeaway phải là ngày giờ hợp lệ trong tương lai, dùng Asia/Ho_Chi_Minh. Không kiểm tra giờ mở cửa hoặc lead-time tối thiểu. Backend kiểm tra lại; lưu/hiển thị thống nhất theo múi giờ Việt Nam. | Không còn thiếu quy tắc thời gian. | US-C07; PBI-06; TAC-09 |
| ODT-04 | RESOLVED | Thanh toán CASH hoặc VietQR thủ công. Hiển thị QR theo thông tin ngân hàng chính thức; nội dung chuyển khoản chứa mã đơn (ví dụ `HUONGXUA DH001`). Không yêu cầu tải biên lai. STAFF hoặc ADMIN kiểm tra giao dịch thực tế mới được xác nhận `UNPAID → PAID`; lưu người và thời điểm. Không tích hợp API ngân hàng, không tự xác nhận và không tạo thông tin ngân hàng giả. | Thông tin ngân hàng/QR chính thức và tài khoản nhận tiền chưa được cung cấp. | US-C08/US-S04/US-A07/US-X04; PBI-07; TAC-10 |
| ODT-05 | RESOLVED | Không xây workflow hoàn tiền trong MVP; không có trạng thái `REFUND_PENDING`/`REFUNDED`. Đơn đã PAID nhưng bị hủy giữ `order_status=CANCELLED`, `payment_status=PAID`. STAFF/ADMIN có thể ghi chú nội bộ về xử lý hoàn tiền; không tự đổi trạng thái thanh toán. | Không còn thiếu quyết định phạm vi refund; thao tác hoàn tiền thực tế nằm ngoài hệ thống MVP. | US-W05/US-S03/US-A04; PBI-09/PBI-W05; TAC-12/TAC-13 |
| ODT-06 | RESOLVED | Không xóa vật lý món ăn trong MVP. ADMIN được ẩn/hiện; món ẩn không xuất hiện trong menu CUSTOMER và không thể đặt; giữ nguyên dữ liệu món và lịch sử giao dịch. | Không còn thiếu chính sách xóa món. | US-A02/US-X03; PBI-01/PBI-11; TAC-02/TAC-07/TAC-14 |
| ODT-07 | RESOLVED | STAFF nhập/cập nhật thành phần món; chỉ ADMIN xác minh/phê duyệt. Lưu người và thời điểm xác minh. Khi thành phần thay đổi, xác minh cũ mất hiệu lực và phải xác minh lại. AI chỉ dùng dữ liệu đã xác minh; nếu thiếu/chưa xác minh thì báo chưa đủ thông tin, khuyên hỏi nhân viên và không khẳng định an toàn. | Bộ dữ liệu nguyên liệu thực tế cần nhà hàng cung cấp/ADMIN xác minh; không tự tạo thành phần. | US-S05/US-A05/US-C12; PBI-13/PBI-14; TAC-16/TAC-17 |
| ODT-08 | RESOLVED | MVP chỉ hiển thị tên HƯƠNG XƯA và giới thiệu thương hiệu. Không hiển thị địa chỉ, điện thoại, giờ hoạt động hoặc thông tin liên hệ cho đến khi có dữ liệu chính thức; không dùng placeholder gây hiểu nhầm. | Thông tin liên hệ chưa được cung cấp; không cần để hiển thị trong MVP theo quyết định hiện tại. | US-C01; PBI-01; TAC-01 |
| ODT-09 | RESOLVED | Ngày giờ hiển thị `dd/MM/yyyy HH:mm`, đồng hồ 24 giờ, timezone Asia/Ho_Chi_Minh trên form, chi tiết đơn và giao diện STAFF. Số điện thoại chỉ nhận số di động Việt Nam: 10 chữ số, bắt đầu `0`, đầu số `03`, `05`, `07`, `08`, `09`; cho phép nhập dấu cách/gạch ngang và chuẩn hóa còn 10 chữ số trước khi lưu. Frontend và backend cùng kiểm tra. | Không còn thiếu quy tắc format/validation. | US-C07/US-S02; PBI-06/PBI-10; TAC-09/TAC-13 |
| ODT-10 | RESOLVED | CUSTOMER chỉ tự hủy đơn của mình ở PENDING và không cần lý do. STAFF/ADMIN hủy PENDING không cần lý do; hủy CONFIRMED/PREPARING/READY bắt buộc lý do. Mọi lần hủy lưu actor/time; COMPLETED/CANCELLED không hủy lại; không xóa vật lý đơn. | Không còn thiếu quy tắc lý do hủy. | US-C10/US-S03/US-A04/US-X04; PBI-09; TAC-12/TAC-13 |
| ODT-11 | RESOLVED | Chỉ hiển thị đơn vị/khẩu phần có thông tin chính thức. Đơn vị món lẩu là “Nồi”. Không tự tạo khẩu phần như số người; AI không suy đoán số người ăn nếu chưa có dữ liệu khẩu phần đã xác minh. Có thể bổ sung khi nhà hàng cung cấp dữ liệu. | Đơn vị chính thức của các món không phải lẩu và khẩu phần cụ thể chưa được cung cấp. | US-C02/US-C13; PBI-01/PBI-17; TAC-03/TAC-17 |
| ODT-12 | RESOLVED | CUSTOMER được sửa họ tên và số điện thoại. Email chỉ được sửa sau xác minh email; đổi mật khẩu qua chức năng riêng. CUSTOMER không được đổi role/trạng thái tài khoản; ADMIN quản lý role/trạng thái. | Không còn thiếu phạm vi trường profile; chi tiết kỹ thuật xác minh email thuộc thiết kế. | US-C05/US-A03/US-A06/US-X01; PBI-02/PBI-12; TAC-06/TAC-15 |

### Dữ liệu đầu vào chưa có (không làm ODT ở trên còn OPEN)

- Danh sách mã bàn thực tế cho database seed.
- Thông tin ngân hàng/QR chính thức.
- Dữ liệu thành phần món do nhà hàng cung cấp và ADMIN xác minh.
- Đơn vị chính thức của các món không phải lẩu; khẩu phần chỉ khi có dữ liệu được xác minh.
- Địa chỉ/điện thoại/giờ hoạt động chỉ cần bổ sung nếu chủ dự án muốn hiển thị trong phạm vi sau này.

### Mâu thuẫn SRS cần xác nhận riêng

SRS v1.0 FR-09 ghi ADMIN có thể thêm/sửa/ẩn danh mục và món. T003 hiện ghi thao tác thêm/sửa danh mục nhưng chưa ghi ẩn/hiện danh mục. ODT đã xác nhận không tự loại bỏ yêu cầu SRS này; cần chủ dự án xác nhận có giữ chức năng ẩn/hiện danh mục trong MVP hay không. Change Proposal ghi nhận nội dung này để duyệt, không tự sửa SRS.

SRS FR-01 yêu cầu trang chủ có tên, tagline, giới thiệu và món nổi bật; ODT-08 ghi “chỉ hiển thị tên và giới thiệu thương hiệu”. T003 hiện giữ FR-01 và chỉ loại thông tin liên hệ chưa xác minh. Cần xác nhận ODT-08 có định loại bỏ tagline/món nổi bật hay chỉ giới hạn thông tin liên hệ.

### Trạng thái sau xác nhận ODT

- ODT-01–ODT-12 đều RESOLVED theo quyết định chủ dự án; bảng trên ghi rõ quy tắc đã xác nhận.
- Dữ liệu thực tế còn thiếu được tách riêng ở “Dữ liệu đầu vào chưa có”; không được tự tạo để lấp chỗ trống.
- OPEN-01–OPEN-06 vẫn là trạng thái trong SRS v1.0 gốc. Chỉ chủ dự án có thể đóng/cập nhật chúng khi duyệt SRS v1.1; T003 không tự sửa nguồn chuẩn.
- Mâu thuẫn SRS FR-01/FR-09 với cách diễn đạt ODT/DEC được liệt kê riêng để chủ dự án xác nhận.

## 3. Nội dung cần cập nhật trong SRS phiên bản kế tiếp

Không chỉnh SRS gốc trong T003. Các đề xuất, Change ID, trạng thái phê duyệt và ảnh hưởng được quản lý tại [SRS_v1.1_CHANGE_PROPOSAL.md](./SRS_v1.1_CHANGE_PROPOSAL.md). Không nội dung nào được coi là SRS v1.1 đã phê duyệt.

## 4. Nguồn và trạng thái nghiệm thu

- SRS chính thức hiện có tên [SRS_HOKHANHLINH.docx](/Users/khanhly/Desktop/huong-xua/SRS_HOKHANHLINH.docx), ghi phiên bản 1.0.
- Kế hoạch 10 tuần được chủ dự án cung cấp trong yêu cầu; không tìm thấy workbook XLSX riêng trong workspace.
- Bản cũ [T003-user-stories-backlog.md](/Users/khanhly/Desktop/huong-xua/docs/T003-user-stories-backlog.md) được giữ lại, không xóa; xem đây là tài liệu legacy cho tới khi chủ dự án nghiệm thu bộ T003 mới.
- Không tài liệu nào trong bộ này tự tuyên bố T003 đã hoàn thành.
