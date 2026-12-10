# T003 – User Stories

**Dự án:** HƯƠNG XƯA  
**Phiên bản:** 0.3 – Đã đồng bộ ODT-01–ODT-12; chờ xác nhận SRS conflict/nghiệm thu
**Vai trò hệ thống:** CUSTOMER, STAFF, ADMIN. Khách chưa đăng nhập là khách truy cập công khai, không phải role thứ tư.  
**Ưu tiên:** MoSCoW, dùng thống nhất với [T003_Product_Backlog.md](./T003_Product_Backlog.md).  
**Truy nguyên:** Mã FR/BR/NFR/AC là mã chính thức trong SRS v1.0; T003-PROP-* là mã đề xuất cho nội dung đã được chủ dự án xác nhận nhưng cần bổ sung vào SRS. Xem [T003_Traceability_Matrix.md](./T003_Traceability_Matrix.md).

## CUSTOMER và khách truy cập công khai

| ID | User Story | Ưu tiên | Backlog | Acceptance Criteria |
|---|---|---|---|---|
| US-C01 | Là khách truy cập, tôi muốn xem tên, tagline, giới thiệu và món nổi bật của HƯƠNG XƯA để biết về nhà hàng. | Must | PBI-01 | TAC-01 |
| US-C02 | Là khách truy cập/CUSTOMER, tôi muốn duyệt, tìm kiếm, lọc và xem chi tiết thực đơn để chọn món phù hợp. | Must | PBI-01 | TAC-02, TAC-03 |
| US-C03 | Là khách chưa đăng nhập, tôi muốn thêm món vào giỏ được lưu trên trình duyệt để chuẩn bị đặt trước khi đăng nhập. | Must | PBI-03 | TAC-04 |
| US-C04 | Là CUSTOMER đăng nhập, tôi muốn hợp nhất giỏ local với giỏ tài khoản, cộng số lượng món trùng và xem kết quả để tiếp tục đặt mà không bị cộng trùng khi retry. | Must | PBI-04 | TAC-05 |
| US-C05 | Là CUSTOMER, tôi muốn đăng ký, đăng nhập, đăng xuất và quản lý họ tên/số điện thoại; đổi email sau xác minh và đổi mật khẩu riêng để sử dụng tài khoản an toàn. | Must | PBI-02 | TAC-06 |
| US-C06 | Là CUSTOMER, tôi muốn tạo đơn Dine-in bằng cách chọn bàn từ danh sách bàn đã cấu hình để nhà hàng biết vị trí phục vụ. | Must | PBI-05 | TAC-07, TAC-08 |
| US-C07 | Là CUSTOMER, tôi muốn tạo đơn Takeaway với tên, số điện thoại di động Việt Nam và thời gian nhận hợp lệ trong tương lai để nhà hàng chuẩn bị. | Must | PBI-06 | TAC-07, TAC-09 |
| US-C08 | Là CUSTOMER, tôi muốn chọn CASH hoặc VietQR và xem hướng dẫn/nội dung chuyển khoản có mã đơn cùng trạng thái thanh toán để biết đơn đã được xác nhận nhận tiền hay chưa. | Must | PBI-07 | TAC-10 |
| US-C09 | Là CUSTOMER, tôi muốn xem trạng thái và lịch sử các đơn của mình để theo dõi quá trình xử lý. | Must | PBI-08 | TAC-11, TAC-13 |
| US-C10 | Là CUSTOMER, tôi muốn hủy đơn của mình khi trạng thái cho phép để xử lý thay đổi kế hoạch. | Must | PBI-09 | TAC-12 |
| US-C11 | Là CUSTOMER, tôi muốn nhận gợi ý món theo thực đơn, ngân sách, khẩu vị hoặc nguyên liệu cần tránh để lựa chọn phù hợp hơn. | Must | PBI-14 | TAC-16, TAC-17 |
| US-C12 | Là CUSTOMER, tôi muốn biết rõ khi dữ liệu nguyên liệu/dị ứng chưa được xác minh để hỏi nhân viên thay vì dựa vào khẳng định không có căn cứ. | Must | PBI-13, PBI-14 | TAC-16, TAC-17 |
| US-C13 | Là CUSTOMER, tôi muốn nhận gợi ý theo số người nếu có dữ liệu khẩu phần phù hợp. | Could | PBI-17 | TAC-17 |

## STAFF

| ID | User Story | Ưu tiên | Backlog | Acceptance Criteria |
|---|---|---|---|---|
| US-S01 | Là STAFF, tôi muốn đăng nhập bằng tài khoản do ADMIN cấp để xử lý công việc được phân quyền. | Must | PBI-02 | TAC-06 |
| US-S02 | Là STAFF, tôi muốn xem danh sách/chi tiết đơn, gồm số bàn hoặc thông tin nhận Takeaway, để phục vụ đúng yêu cầu. | Must | PBI-10 | TAC-09, TAC-13 |
| US-S03 | Là STAFF, tôi muốn cập nhật trạng thái/hủy đơn theo quyền và ghi chú nội bộ khi cần để phản ánh tiến độ, hỗ trợ xử lý đơn đã thanh toán. | Must | PBI-09, PBI-10 | TAC-12, TAC-13 |
| US-S04 | Là STAFF, tôi muốn xác nhận thủ công đã nhận đủ CASH hoặc đã kiểm tra VietQR để trạng thái thanh toán chính xác. | Must | PBI-07 | TAC-10 |
| US-S05 | Là STAFF, tôi muốn nhập/cập nhật thành phần món để ADMIN xem xét và xác minh trước khi AI sử dụng. | Must | PBI-13 | TAC-16 |

## ADMIN

| ID | User Story | Ưu tiên | Backlog | Acceptance Criteria |
|---|---|---|---|---|
| US-A01 | Là ADMIN, tôi muốn xem dashboard cơ bản để theo dõi dữ liệu vận hành MVP. | Should | PBI-15 | TAC-18 |
| US-A02 | Là ADMIN, tôi muốn thêm/sửa/ẩn/hiện món và thêm/sửa/ẩn/hiện danh mục theo FR-09 để duy trì thực đơn. | Must | PBI-11 | TAC-14 |
| US-A03 | Là ADMIN, tôi muốn quản lý tài khoản STAFF gồm tạo, sửa, khóa và mở khóa để quản lý quyền nhân viên. | Must | PBI-12 | TAC-15 |
| US-A04 | Là ADMIN, tôi muốn xem và xử lý mọi đơn, gồm ghi chú nội bộ khi cần, theo quyền quản trị để hỗ trợ vận hành. | Must | PBI-09, PBI-10 | TAC-12, TAC-13 |
| US-A05 | Là ADMIN, tôi muốn xác minh/phê duyệt thành phần món, lưu người và thời điểm xác minh để bảo đảm AI chỉ dùng dữ liệu được xác nhận. | Must | PBI-13 | TAC-16 |
| US-A06 | Là ADMIN, tôi muốn đăng nhập bằng tài khoản có quyền quản trị để sử dụng các chức năng được phân quyền. | Must | PBI-02 | TAC-06 |
| US-A07 | Là ADMIN, tôi muốn xác nhận thủ công giao dịch CASH/VietQR đã kiểm tra để cập nhật chính xác trạng thái thanh toán. | Must | PBI-07 | TAC-10 |

## User Stories hệ thống và QA

| ID | User Story | Ưu tiên | Backlog | Acceptance Criteria |
|---|---|---|---|---|
| US-X01 | Là người dùng, tôi muốn Backend kiểm tra xác thực/role để không thể vượt quyền bằng cách gọi API trực tiếp. | Must | PBI-02 | TAC-06, TAC-15 |
| US-X02 | Là CUSTOMER, tôi muốn chỉ xem đơn của mình để bảo vệ dữ liệu cá nhân. | Must | PBI-08 | TAC-11 |
| US-X03 | Là người đặt món, tôi muốn Backend kiểm tra giá, trạng thái món và số lượng tại thời điểm đặt để đơn chính xác. | Must | PBI-04, PBI-05, PBI-06 | TAC-05, TAC-07 |
| US-X04 | Là người dùng, tôi muốn hệ thống ghi lịch sử người thực hiện và thời gian cho thay đổi trạng thái/thanh toán để có thể truy vết. | Must | PBI-09, PBI-07 | TAC-10, TAC-12, TAC-13 |
| US-X05 | Là người dùng, tôi muốn giao diện có loading, empty, error, success và validation rõ ràng để biết kết quả thao tác. | Must | PBI-16 | TAC-18 |
| US-X06 | Là nhóm phát triển, tôi muốn frontend/backend tách biệt, cấu hình nhạy cảm đặt trong environment và mã nguồn được quản lý bằng Git để hệ thống có thể bảo trì an toàn. | Must | PBI-20 | TAC-19 |
| US-QA01 | Là người phụ trách QA của dự án, tôi muốn có Test Plan, Test Case, Test Result, Bug Report và Regression Summary để chứng minh chất lượng MVP. | Must | PBI-18 | TAC-21 |
| US-QA02 | Là người dùng, tôi muốn các API/menu cơ bản phản hồi trong mục tiêu hiệu năng để thao tác thuận tiện trong demo local. | Should | PBI-19 | TAC-20 |

## Won't Have trong MVP

| ID | Nhu cầu ngoài MVP |
|---|---|
| US-W01 | Tích hợp API ngân hàng hoặc tự động đối soát/xác nhận VietQR. |
| US-W02 | Giao hàng tận nơi, định vị tài xế hoặc tích hợp đơn vị vận chuyển. |
| US-W03 | Đặt bàn trước, sơ đồ bàn, trạng thái bàn hoặc kiểm tra bàn trống tự động. |
| US-W04 | Quản lý kho nguyên liệu, nhà cung cấp, ca làm hoặc chấm công. |
| US-W05 | Xây dựng refund workflow hoặc trạng thái hoàn tiền trong ứng dụng MVP. |
| US-W06 | Dự báo doanh thu hoặc phân tích kinh doanh AI nâng cao. |

## Quy tắc dùng Story

- Tên món seed chính thức gồm 38 món/8 danh mục; đây là dữ liệu khởi tạo, không phải giới hạn cứng cho menu sau này.
- Dine-in chỉ chọn mã bàn từ danh sách cấu hình sẵn trong database; khách không tự nhập mã và MVP không có UI quản lý bàn, đặt bàn, sơ đồ hay trạng thái trống.
- VietQR được STAFF hoặc ADMIN xác nhận thủ công sau khi kiểm tra giao dịch; không tích hợp API ngân hàng, không tự đối soát, không tải biên lai.
- ODT-01–ODT-12 đã được xác nhận; dữ liệu thực tế còn thiếu và các khác biệt SRS FR-01/FR-09 được ghi tại [T003_Open_Decisions.md](./T003_Open_Decisions.md).
