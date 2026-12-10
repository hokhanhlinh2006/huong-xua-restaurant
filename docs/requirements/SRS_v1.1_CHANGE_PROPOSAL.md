# Đề xuất thay đổi SRS v1.1 – HƯƠNG XƯA

**Trạng thái:** Dự thảo – chờ chủ dự án phê duyệt  
**Cơ sở đối chiếu:** [SRS_HOKHANHLINH.docx](/Users/khanhly/Desktop/huong-xua/SRS_HOKHANHLINH.docx), phiên bản 1.0; các quyết định ODT-01–ODT-12 đã xác nhận.  
**Phạm vi:** Đề xuất cập nhật yêu cầu để thống nhất đặc tả; tài liệu này không thay thế hoặc sửa SRS v1.0.

## 1. Mục tiêu thay đổi

Làm rõ các quy tắc đã được chủ dự án xác nhận nhưng SRS v1.0 chưa mô tả đầy đủ; giữ nguyên các yêu cầu SRS đang có hiệu lực; giúp Database/API/UI/QA dùng chung một baseline. Các mã `CP-*` dưới đây chỉ là mã theo dõi Change Proposal, không phải Requirement ID của SRS.

## 2. Change Log

Tất cả mục hiện ở trạng thái **Chờ phê duyệt**. Không có mục nào được xem là SRS v1.1 đã duyệt.

| Change ID | Requirement ID liên quan trong SRS | Nội dung hiện tại SRS v1.0 | Nội dung đề xuất | Lý do | Story/PBI/TAC ảnh hưởng | Trạng thái |
|---|---|---|---|---|---|---|
| CP-01 | FR-06, FR-07, BR-01, BR-04, BR-05; §5.1 | Mô tả giỏ hàng và đăng nhập trước khi tạo đơn; chưa quy định guest cart localStorage, merge và idempotency. | Cho phép khách chưa đăng nhập thêm món; lưu guest cart trên localStorage. Sau đăng nhập, gộp với giỏ tài khoản, cộng số lượng món trùng, giữ món chỉ có ở một giỏ và hiển thị kết quả. Merge một lần, retry/đăng nhập lại không cộng trùng, không tạo đơn. Backend kiểm tra giá/trạng thái; giá đổi cần khách xác nhận lại. | Ghi nhận ODT-01 và phạm vi guest cart đã xác nhận. | US-C03/C04/US-X03; PBI-03/04; TAC-04/05/07 | Chờ phê duyệt |
| CP-02 | BR-07, OPEN-02; §5.1, §11 | Chưa chốt cách xác định bàn; không có quản lý bàn. | Dine-in chọn mã bàn từ danh sách cấu hình sẵn trong database; mã theo dạng `B01`, `B02`…; CUSTOMER không nhập tự do; lưu mã bàn và hiển thị STAFF. Không có UI quản lý bàn, đặt bàn hoặc trạng thái bàn. Danh sách thực tế do chủ dự án cung cấp. | Cụ thể hóa ODT-02 mà không mở rộng sang quản lý bàn. | US-C06/US-S02; PBI-05/10; TAC-08/13 | Chờ phê duyệt |
| CP-03 | BR-07, OPEN-03; §5.1, §11 | Takeaway yêu cầu tên và điện thoại; chưa có ngày giờ nhận và quy tắc format. | Bổ sung thời gian nhận dự kiến; yêu cầu ngày giờ hợp lệ trong tương lai theo `Asia/Ho_Chi_Minh`; hiển thị `dd/MM/yyyy HH:mm`, 24 giờ. Điện thoại chỉ nhận số di động Việt Nam 10 chữ số, đầu `0`, đầu số `03/05/07/08/09`; cho phép dấu cách/gạch ngang khi nhập, chuẩn hóa trước khi lưu; Frontend và Backend cùng kiểm tra. Không kiểm tra giờ mở cửa/lead-time. | Ghi nhận ODT-03 và ODT-09. | US-C07/US-S02; PBI-06/10; TAC-09/13 | Chờ phê duyệt |
| CP-04 | OPEN-01, FR-07; §4.2, §5.1, §7, §11 | §4.2 loại trừ thanh toán trực tuyến qua ngân hàng/ví; chưa mô tả thanh toán và xác nhận thủ công. | Làm rõ MVP cho phép CASH và VietQR thủ công. QR chỉ dùng thông tin ngân hàng chính thức; nội dung chuyển khoản chứa mã đơn; không yêu cầu tải biên lai. STAFF hoặc ADMIN kiểm tra giao dịch và xác nhận `UNPAID → PAID`, lưu người/thời điểm. Không tích hợp API ngân hàng, không tự đối soát/xác nhận. Không hiển thị thông tin ngân hàng chưa được cung cấp. | Hòa giải ODT-04 với nội dung loại trừ thanh toán ở SRS v1.0. | US-C08/US-S04/US-A07/US-X04; PBI-07; TAC-10 | Chờ phê duyệt |
| CP-05 | OPEN-04, FR-10, FR-15, BR-11; §5.2, §11 | Quyền hủy và xử lý đơn đã thanh toán còn mở; chưa có quy tắc refund. | CUSTOMER chỉ hủy đơn của mình ở `PENDING`; STAFF/ADMIN được hủy theo ma trận trạng thái. Lý do không bắt buộc ở `PENDING`; STAFF/ADMIN phải nhập lý do khi hủy `CONFIRMED/PREPARING/READY`. Lưu actor/time. Không xóa đơn. Không xây refund workflow hoặc trạng thái refund trong MVP; đơn PAID bị hủy vẫn có payment status PAID. STAFF/ADMIN có thể ghi chú refund nội bộ, không hiển thị CUSTOMER. | Ghi nhận ODT-05 và ODT-10; không tạo `REFUND_PENDING`/`REFUNDED`. | US-C10/US-S03/US-A04/US-X04/US-W05; PBI-09/W05; TAC-12/13 | Chờ phê duyệt |
| CP-06 | FR-02, FR-09, BR-04, AC-01, AC-10; §9 | Nêu thực đơn 38 món/8 danh mục và quản trị menu; chưa xác định rõ seed so với giới hạn, chính sách xóa món. | Nêu 38 món/8 danh mục là seed ban đầu, không phải giới hạn. ADMIN quản lý món theo quyền SRS; không xóa vật lý món trong MVP, chỉ ẩn/hiện; món ẩn không xuất hiện công khai và không đặt được; giữ lịch sử/snapshot. Không tự thay đổi seed/tên món. | Ghi nhận ODT-06 và quyết định seed/menu đã xác nhận. | US-C02/US-A02/US-X03; PBI-01/11; TAC-02/07/14 | Chờ phê duyệt |
| CP-07 | FR-09; AC-10 | FR-09 nêu ADMIN có thể thêm/sửa/ẩn danh mục và món; AC-10 nêu cụ thể thao tác với món. | Giữ nguyên khả năng ẩn danh mục đang có trong FR-09 cho đến khi chủ dự án phê duyệt khác đi. Cần xác nhận trạng thái món thuộc danh mục ẩn sẽ được xử lý thế nào; không tự suy diễn quy tắc đó. | T003 hiện chưa thống nhất đầy đủ thao tác ẩn danh mục với nội dung FR-09/DEC-01. | US-A02; PBI-11; TAC-14 | Chờ chủ dự án xác nhận |
| CP-08 | FR-13, BR-10, OPEN-05; §5.3, §11 | Yêu cầu dữ liệu nguyên liệu được xác minh nhưng chưa chỉ rõ quyền xác minh, vô hiệu hóa khi dữ liệu đổi và audit. | STAFF được nhập/cập nhật thành phần; chỉ ADMIN xác minh/phê duyệt. Lưu người/thời điểm xác minh. Khi thành phần thay đổi, xác minh cũ mất hiệu lực; phải xác minh lại trước khi AI dùng dữ liệu mới. Dữ liệu thực tế phải do nhà hàng cung cấp/xác minh. | Ghi nhận ODT-07. | US-S05/US-A05/US-C12; PBI-13; TAC-16 | Chờ phê duyệt |
| CP-09 | FR-12, FR-13, BR-09, BR-10; §5.3, AC-11, AC-12 | Yêu cầu AI dùng menu/backend và không khẳng định an toàn khi thiếu dữ liệu; cần làm rõ dữ liệu verified theo ODT-07. | AI chỉ dựa trên món đang có trong database và thành phần đã được ADMIN xác minh; không bịa món/giá/thành phần. Khi dữ liệu thiếu, cũ hoặc chưa xác minh, thông báo chưa đủ thông tin, khuyên hỏi nhân viên và không khẳng định an toàn. | Đồng bộ yêu cầu an toàn dị ứng và quy trình xác minh. | US-C11/C12/US-S05/US-A05; PBI-13/14; TAC-16/17 | Chờ phê duyệt |
| CP-10 | FR-05, FR-11, BR-12; §3, §11 | Mô tả tài khoản/role và Admin quản lý tài khoản nhân viên; chưa liệt kê đủ giới hạn CUSTOMER profile. | CUSTOMER được sửa họ tên/số điện thoại; email chỉ sau xác minh; đổi mật khẩu qua chức năng riêng; CUSTOMER không sửa role/trạng thái. ADMIN quản lý role/trạng thái và tài khoản STAFF theo phạm vi đã xác nhận. | Ghi nhận ODT-12 và quyết định phân quyền tài khoản. | US-C05/US-A03/A06/US-X01; PBI-02/12; TAC-06/15 | Chờ phê duyệt |
| CP-11 | FR-04; §9, AC-03 | FR-04 yêu cầu đơn vị/nguyên liệu; §9 nói đơn vị cần cấu hình, giá lẩu là một nồi và khẩu phần cần xác nhận. | Chỉ hiển thị đơn vị/khẩu phần khi có thông tin chính thức; đơn vị món lẩu là “Nồi”; không tự tạo khẩu phần/số người. AI không suy đoán số người khi chưa có dữ liệu khẩu phần được xác minh. Đơn vị các món còn lại và dữ liệu khẩu phần do nhà hàng cung cấp. | Ghi nhận ODT-11 mà không tự bịa dữ liệu menu. | US-C02/C13; PBI-01/17; TAC-03/17 | Chờ phê duyệt |
| CP-12 | FR-01; §4.1, §12 | SRS yêu cầu tên, tagline, giới thiệu và món nổi bật; thông tin liên hệ thực tế chưa có. | Theo ODT-08, không hiển thị địa chỉ, điện thoại, giờ hoạt động hoặc placeholder khi chưa có dữ liệu chính thức. ODT-08 có thể được hiểu là chỉ hiển thị tên/giới thiệu, trong khi T003 giữ tagline/món nổi bật theo FR-01; cần xác nhận cách hiểu. | Tránh thông tin giả và không tự loại bỏ yêu cầu hiện hành của FR-01. | US-C01; PBI-01; TAC-01 | Chờ chủ dự án xác nhận |

## 3. Vấn đề cần chủ dự án cung cấp hoặc xác nhận

Các dữ liệu dưới đây không được tự tạo và không làm thay đổi trạng thái RESOLVED của chính sách ODT:

- Danh sách mã bàn thực tế để cấu hình trong database.
- Thông tin ngân hàng/QR chính thức.
- Dữ liệu thành phần món để STAFF nhập và ADMIN xác minh.
- Đơn vị chính thức các món không phải lẩu; khẩu phần nếu muốn cung cấp về sau.
- Địa chỉ, điện thoại và giờ hoạt động nếu chủ dự án thay đổi quyết định chỉ hiển thị tên/giới thiệu.
- Xác nhận về khả năng ẩn danh mục trong FR-09 và cách xử lý món thuộc danh mục ẩn.
- Xác nhận ODT-08 có loại bỏ tagline/món nổi bật của FR-01 hay chỉ cấm thông tin liên hệ chưa xác minh (CP-12).

## 4. NFR giữ nguyên

Các thay đổi trong proposal không tự sửa hoặc hạ mức yêu cầu NFR-01–NFR-08 của SRS v1.0. Đặc biệt, NFR-03 vẫn là mục tiêu khoảng 2 giây trên dữ liệu demo/môi trường local không tính LLM; NFR-06 vẫn yêu cầu tách Frontend/Backend, secrets qua environment và quản lý Git; NFR-08 vẫn yêu cầu thông tin truy vết nhưng không ghi password/secret. Mọi tiêu chí chi tiết hơn cần được duyệt trước khi trở thành yêu cầu SRS.

## 5. Phê duyệt

| Vai trò | Người xác nhận | Ngày | Kết quả |
|---|---|---|---|
| Chủ dự án | Chưa xác nhận | Chưa xác nhận | Chờ phê duyệt |

SRS v1.0 vẫn là tài liệu chính thức cho đến khi chủ dự án phê duyệt và ban hành phiên bản tiếp theo. Tài liệu này không tự phê duyệt SRS v1.1.
