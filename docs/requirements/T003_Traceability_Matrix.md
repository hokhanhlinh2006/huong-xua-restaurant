# T003 – Traceability Matrix

**Phiên bản:** 0.3 – Đã đồng bộ ODT-01–ODT-12; chờ xác nhận SRS conflict/nghiệm thu
**Nguồn chuẩn:** `SRS_HOKHANHLINH.docx`, phiên bản 1.0. Các mã FR/BR/NFR/AC/OPEN trong ma trận là mã chính thức của SRS và không bị đổi.  
**Mã T003:** `US-*`, `PBI-*`, `TAC-*`.  
**Mã `T003-PROP-*`:** ID đề xuất cho yêu cầu mới/chi tiết mới đã được chủ dự án xác nhận nhưng chưa có ID trong SRS; không phải mã SRS chính thức.

## Trạng thái nguồn

- **SRS:** đã có trong SRS v1.0.
- **Đã xác nhận mới:** quyết định chủ dự án xác nhận trong yêu cầu ngày 09/12/2026; cần tích hợp vào phiên bản SRS tiếp theo, không sửa SRS gốc trong T003.
- **Mở:** chưa có đủ quyết định/dữ liệu để viết thành quy tắc nghiệm thu.

## Yêu cầu SRS ở cấp mục (không có FR/BR/NFR ID riêng)

| SRS section | Yêu cầu/giới hạn | Truy nguyên T003 |
|---|---|---|
| §2 | Stack và công cụ đã chọn | US-X06; PBI-20; TAC-19 |
| §3 | Ba role CUSTOMER/STAFF/ADMIN và quyền chính | US-C05, US-S01, US-A03, US-A04, US-A06, US-A07, US-X01; PBI-02/PBI-07/PBI-10/PBI-12 |
| §4.1 | MVP gồm home/menu/auth/cart/order/dashboard/AI/QA; phân loại MoSCoW xem Backlog | Must: PBI-01–PBI-14, PBI-16, PBI-18; Should: PBI-15; Could: PBI-17; TAC-01–TAC-21 |
| §4.2 | Loại trừ booking, delivery, online payment gateway, kho/nhà cung cấp | US-W01–US-W06; PBI-W01–PBI-W06; TAC-08–TAC-10 |
| §5.1 | Order workflow công khai → cart → login → receive type → validate → save → track | US-C03–US-C09; PBI-03–PBI-08; TAC-04–TAC-11 |
| §5.2 | PENDING → CONFIRMED → PREPARING → READY → COMPLETED; cancel theo rule | US-C10, US-S03, US-A04; PBI-09/PBI-10; TAC-12/TAC-13 |
| §5.3 | AI dùng menu/backend context, kiểm mã/giá và báo thiếu dữ liệu | US-C11–US-C13, US-S05, US-A05; PBI-13/PBI-14/PBI-17; TAC-16/TAC-17 |
| §8 | Mục tiêu phi chức năng | NFR-01–NFR-08 table |
| §9 | Seed menu 38 món/8 danh mục; giá mẫu; đơn vị lẩu là Nồi; chỉ công bố thông tin đơn vị/khẩu phần đã xác minh | US-C02, US-C13, US-A02; PBI-01/PBI-11/PBI-17; TAC-02/TAC-03/TAC-14/TAC-17; ODT-11 |
| §10 | Điều kiện nghiệm thu MVP | SRS AC-01–AC-14 table |
| §12 | Giả định/các điểm cần chốt | OPEN-01–OPEN-06 table |
| §13 | Chiến lược kiểm thử sơ bộ | US-QA01, US-QA02; PBI-18/PBI-19; TAC-20/TAC-21 |

## Ma trận FR – User Story – Backlog – TAC – kiểm thử dự kiến

| SRS ID | Tóm tắt yêu cầu | User Story | PBI | TAC | Kiểm thử dự kiến |
|---|---|---|---|---|---|
| FR-01 | Trang chủ, tên/tagline/giới thiệu/món nổi bật | US-C01 | PBI-01 | TAC-01 | UI desktop/mobile, dữ liệu thiếu |
| FR-02 | Menu theo 8 danh mục; mã/tên/giá/ảnh/trạng thái | US-C02 | PBI-01 | TAC-02, TAC-03 | Seed baseline, availability, API/UI |
| FR-03 | Tìm tên và lọc danh mục | US-C02 | PBI-01 | TAC-02 | Từ khóa rỗng, một phần, không kết quả, kết hợp filter |
| FR-04 | Chi tiết món, giá/đơn vị/nguyên liệu/dị ứng xác minh | US-C02, US-C12 | PBI-01, PBI-13 | TAC-03, TAC-16 | Dữ liệu đủ/thiếu/unverified |
| FR-05 | Đăng ký/đăng nhập/đăng xuất, password hash, role | US-C05, US-S01, US-A06, US-X01 | PBI-02 | TAC-06, TAC-19 | Positive, negative, role, session |
| FR-06 | Giỏ thêm/xóa/cập nhật, tính tiền, giá/availability | US-C03, US-C04, US-X03 | PBI-03, PBI-04 | TAC-04, TAC-05, TAC-07 | Quantity boundary, merge, giá đổi, món ẩn |
| FR-07 | Đơn cần login; Dine-in/Takeaway; order ID/snapshot | US-C06, US-C07, US-C08, US-X03 | PBI-05–PBI-07 | TAC-07–TAC-10 | Chưa auth, loại nhận, fields, giá giả, transaction |
| FR-08 | Customer chỉ xem đơn thuộc tài khoản và trạng thái | US-C09, US-X02 | PBI-08 | TAC-11 | Owner/khác owner, unauthenticated, ID sai |
| FR-09 | SRS quy định ADMIN thêm/sửa/ẩn danh mục và món; T003 hiện chưa thống nhất đầy đủ thao tác ẩn/hiện danh mục với DEC-01 | US-A02 | PBI-11 | TAC-14 | Quyền ADMIN, duplicate, giá/ảnh/trạng thái, ẩn/hiện danh mục, ràng buộc xóa; xác nhận phạm vi danh mục còn chờ |
| FR-10 | STAFF/ADMIN xem đơn, cập nhật trạng thái hợp lệ | US-S02, US-S03, US-A04 | PBI-09, PBI-10 | TAC-12, TAC-13 | Quyền role, valid/invalid transitions |
| FR-11 | ADMIN quản lý STAFF/role; CUSTOMER profile chỉ sửa trường được phép | US-C05, US-A03, US-A06, US-X01 | PBI-02, PBI-12 | TAC-06, TAC-15 | Tạo/sửa/khóa/mở STAFF; CUSTOMER không sửa role/status; email xác minh |
| FR-12 | AI gợi ý menu, ngân sách, khẩu vị; không bịa món/giá | US-C11 | PBI-14 | TAC-17 | Ngân sách, khẩu vị, mã/giá/availability |
| FR-13 | Allergy data chỉ từ nguồn nhà hàng xác minh; ODT giao ADMIN phê duyệt và STAFF nhập/cập nhật | US-C11, US-C12, US-S05, US-A05 | PBI-13, PBI-14 | TAC-03, TAC-16, TAC-17 | Admin verification, changed data invalidation, missing/unverified ingredient |
| FR-14 | Thông báo lỗi dữ liệu/món/phiên/API | US-X05 | PBI-16 | TAC-06, TAC-18, TAC-19 | Validation, expiry, API error, no false success |
| FR-15 | Lưu thời gian/người thực hiện mỗi cập nhật trạng thái | US-S03, US-X04 | PBI-09 | TAC-12, TAC-13 | Audit completeness, missing actor/time |

## Ma trận BR

| SRS ID | Quy tắc | User Story | PBI | TAC | Kiểm thử dự kiến |
|---|---|---|---|---|---|
| BR-01 | Chỉ CUSTOMER đã login được tạo đơn | US-C06, US-C07, US-X03 | PBI-05, PBI-06 | TAC-07–TAC-09 | Gọi API order khi chưa auth |
| BR-02 | Customer chỉ xem đơn mình; Staff/Admin theo quyền | US-C09, US-S02, US-A04, US-X02 | PBI-08, PBI-10 | TAC-11, TAC-13 | IDOR/role matrix |
| BR-03 | Giá >= 0; quantity số nguyên dương | US-C03, US-C04, US-X03 | PBI-03, PBI-04 | TAC-04, TAC-07 | 0 giá hợp lệ; giá âm; quantity 0/âm/thập phân |
| BR-04 | Món tạm hết/ngừng kinh doanh không đặt được | US-C02, US-C03, US-X03 | PBI-01, PBI-03, PBI-04 | TAC-02, TAC-04, TAC-05, TAC-07 | Ẩn/hết sau khi add vào giỏ |
| BR-05 | Backend kiểm tra lại giá/trạng thái, không tin client | US-C04, US-X03 | PBI-04 | TAC-05, TAC-07 | Tamper giá; concurrent menu change |
| BR-06 | Order item lưu snapshot tên/đơn giá | US-C06, US-C07, US-C09 | PBI-05, PBI-06, PBI-08 | TAC-07, TAC-11 | Thay giá sau khi đặt |
| BR-07 | Dine-in chọn mã bàn từ DB; Takeaway cần tên, phone VN và thời gian tương lai theo timezone Việt Nam | US-C06, US-C07 | PBI-05, PBI-06 | TAC-08, TAC-09 | Bàn không trong danh sách, phone/date boundary |
| BR-08 | Chỉ Dine-in/Takeaway, không giao hàng | US-C06, US-C07, US-W02 | PBI-05, PBI-06, PBI-W02 | TAC-08, TAC-09 | Gửi order type ngoài danh sách |
| BR-09 | AI chỉ đề xuất món có trong dữ liệu backend | US-C11 | PBI-14 | TAC-17 | Món/mã giả hoặc không còn kinh doanh |
| BR-10 | Chỉ ADMIN xác minh; AI không suy đoán/khẳng định an toàn khi thiếu dữ liệu đã xác minh | US-C12, US-S05, US-A05 | PBI-13, PBI-14 | TAC-16, TAC-17 | Role verification, changed data, absent/unverified |
| BR-11 | Chuyển trạng thái theo quy trình; lưu lịch sử | US-C10, US-S03, US-X04 | PBI-09 | TAC-12, TAC-13 | State matrix; actor/time/history |
| BR-12 | Quản trị cần xác thực và backend authorization | US-A02, US-A03, US-A04, US-A05, US-X01 | PBI-02, PBI-10–PBI-13, PBI-15 | TAC-06, TAC-13–TAC-16, TAC-19 | Direct API by role |

## Ma trận NFR

| SRS ID | NFR | Story/PBI | TAC | Kiểm thử dự kiến |
|---|---|---|---|---|
| NFR-01 | Bảo mật, xác thực, phân quyền, validation | US-C05, US-X01; PBI-02 | TAC-06, TAC-19 | AuthZ, payload tamper, password/secret |
| NFR-02 | Tạo đơn + order items trong một transaction | US-X03; PBI-05/PBI-06 | TAC-07 | Lỗi giữa transaction, không lưu đơn mồ côi |
| NFR-03 | Menu/API cơ bản khoảng 2 giây, không tính LLM | US-QA02; PBI-19 | TAC-20 | Đo local, ghi điều kiện và kết quả |
| NFR-04 | LLM lỗi không làm ngừng website/đặt món | US-C11; PBI-14 | TAC-17 | Timeout, quota, provider error |
| NFR-05 | UI tiếng Việt, dễ dùng, responsive desktop/mobile | US-C01, US-X05; PBI-01/PBI-16 | TAC-01, TAC-18 | Responsive viewport, usability flow |
| NFR-06 | Frontend/backend tách; secrets dùng environment; Git | US-X01, US-X06; PBI-02, PBI-20 | TAC-19 | Config scan/review; Git process check |
| NFR-07 | Test case, API test và UI automation luồng order | US-QA01; PBI-18 | TAC-21 | JUnit/Postman/Playwright execution evidence |
| NFR-08 | Log phục vụ truy vết trạng thái, thanh toán và xác minh; không ghi password/secret | US-X04, US-QA01; PBI-07/PBI-09/PBI-13/PBI-18 | TAC-10, TAC-12, TAC-13, TAC-16, TAC-19, TAC-21 | Actor/time completeness, internal-note visibility, secret scan |

## Ma trận SRS Acceptance Criteria

| SRS AC | Nội dung | Story/PBI | TAC T003 | Test dự kiến |
|---|---|---|---|---|
| AC-01 | Đủ menu seed 38 món/8 danh mục | US-C02; PBI-01 | TAC-02 | Seed count/category/data comparison |
| AC-02 | Tìm kiếm/lọc chính xác | US-C02; PBI-01 | TAC-02 | Search/filter positive/empty/boundary |
| AC-03 | Chi tiết món và còn/hết | US-C02/US-C12; PBI-01/PBI-13 | TAC-03, TAC-16 | Detail/status/verified data |
| AC-04 | Chưa đăng nhập không tạo đơn | US-C06/US-C07; PBI-05/PBI-06 | TAC-07–TAC-09 | API/UI authorization |
| AC-05 | Giỏ tính đúng dòng/tổng | US-C03/US-C04; PBI-03/PBI-04 | TAC-04, TAC-05 | Arithmetic, changed price |
| AC-06 | Món hết/ngừng không thể đặt | US-C03/US-X03; PBI-03/PBI-04/PBI-05/PBI-06 | TAC-04, TAC-05, TAC-07 | Hidden/unavailable cart item |
| AC-07 | Dine-in/Takeaway hợp lệ | US-C06/US-C07; PBI-05/PBI-06 | TAC-08, TAC-09 | Required field/type validation |
| AC-08 | Customer chỉ xem đơn mình | US-C09/US-X02; PBI-08 | TAC-11 | Owner/other owner |
| AC-09 | Staff chỉ chuyển trạng thái hợp lệ | US-S03/US-A04; PBI-09/PBI-10 | TAC-12, TAC-13 | Valid/invalid state transitions |
| AC-10 | Admin thêm/sửa/ẩn món, cập nhật giá, unique ID | US-A02; PBI-11 | TAC-14 | Admin CRUD/authorization |
| AC-11 | AI món thật, giá đúng, ngân sách/khẩu vị | US-C11; PBI-14 | TAC-17 | Grounding/price/budget/palate |
| AC-12 | AI không tuyên bố an toàn dị ứng khi thiếu dữ liệu | US-C12; PBI-13/PBI-14 | TAC-16, TAC-17 | Unverified/absent data |
| AC-13 | LLM lỗi nhưng menu/đặt món còn hoạt động | US-C11; PBI-14 | TAC-17 | Provider failure/fallback |
| AC-14 | Test plan, case, result, bug report, regression summary | US-QA01; PBI-18 | TAC-21 | Tài liệu/test execution audit |

## Ma trận OPEN của SRS

| SRS OPEN | Trạng thái theo quyết định mới | Truy nguyên | Việc tiếp theo |
|---|---|---|---|
| OPEN-01 Thanh toán | ODT-04 xác nhận CASH/VietQR thủ công, STAFF/ADMIN xác nhận, không biên lai/API/auto-verify; §4.2 mâu thuẫn vẫn cần duyệt sửa. | US-C08/US-S04/US-A07; PBI-07; TAC-10; T003-PROP-05 | SRS v1.1 proposal cập nhật phạm vi và thông tin payment; bank details là dữ liệu đầu vào. |
| OPEN-02 Dine-in | ODT-02 chọn bàn từ danh sách cấu hình trong DB, mã B01...; không UI quản lý/availability. | US-C06/US-S02; PBI-05/PBI-10; TAC-08/TAC-13; T003-PROP-03 | Chủ dự án cung cấp danh sách bàn thật; cập nhật BR-07/§11. |
| OPEN-03 Takeaway | ODT-03/09 chốt ngày giờ tương lai Asia/Ho_Chi_Minh và định dạng/phone VN. | US-C07/US-S02; PBI-06/PBI-10; TAC-09/TAC-13; T003-PROP-04 | Cập nhật BR-07/§11; không validate opening hours/lead-time. |
| OPEN-04 Hủy đơn | ODT-05/10 chốt role, trạng thái, lý do; refund workflow ngoài MVP; PAID giữ nguyên khi hủy. | US-C10/US-S03/US-A04; PBI-09; TAC-12/TAC-13; T003-PROP-06 | Cập nhật §5.2/BR-11/FR-15; ghi chú refund chỉ nội bộ. |
| OPEN-05 Dị ứng/nguyên liệu | ODT-07 giao STAFF nhập, ADMIN xác minh; thay đổi làm mất verification; dữ liệu thực tế còn thiếu. | US-S05/US-A05/US-C12; PBI-13/PBI-14; TAC-16/TAC-17; T003-PROP-08 | Chủ dự án/nhà hàng cung cấp dataset; cập nhật workflow và audit. |
| OPEN-06 Liên hệ nhà hàng | ODT-08 loại thông tin liên hệ chưa có dữ liệu chính thức và placeholder; câu “chỉ hiển thị tên và giới thiệu” có thể mâu thuẫn với FR-01 về tagline/món nổi bật. T003 giữ FR-01 cho đến khi chủ dự án xác nhận cách hiểu. | US-C01; PBI-01; TAC-01; CP-12 | Chủ dự án xác nhận ODT-08 có loại tagline/món nổi bật hay chỉ giới hạn thông tin liên hệ; dữ liệu địa chỉ/điện thoại/giờ hoạt động chỉ cần nếu được đưa vào phạm vi. |

## Yêu cầu mới được xác nhận – mã đề xuất, không phải SRS chính thức

| ID đề xuất | Quyết định | Story/PBI/TAC | Trạng thái |
|---|---|---|---|
| T003-PROP-01 | 38 món/8 danh mục là seed; menu mở rộng; ADMIN quản lý món và danh mục theo FR-09; không xóa vật lý món. | US-A02; PBI-11; TAC-02/TAC-14 | ODT-06 đã xác nhận; thao tác ẩn danh mục cần đối chiếu FR-09/DEC-01 |
| T003-PROP-02 | Guest cart localStorage; merge cộng số lượng đúng một lần, hiển thị kết quả; re-confirm khi giá đổi; món ẩn/ngừng không đặt được. | US-C03/US-C04/US-X03; PBI-03/PBI-04; TAC-04/TAC-05/TAC-07 | ODT-01 đã xác nhận |
| T003-PROP-03 | Dine-in chọn mã bàn cấu hình sẵn trong DB; không nhập tự do, không UI quản lý/availability. | US-C06/US-S02; PBI-05/PBI-10; TAC-08/TAC-13 | ODT-02 đã xác nhận; danh sách bàn thực tế chưa cung cấp |
| T003-PROP-04 | Takeaway bắt buộc tên, phone Việt Nam hợp lệ, thời gian tương lai; lưu và hiển thị STAFF theo Asia/Ho_Chi_Minh. | US-C07/US-S02; PBI-06/PBI-10; TAC-09/TAC-13 | ODT-03/09 đã xác nhận |
| T003-PROP-05 | CASH/VIETQR; UNPAID mặc định; STAFF/ADMIN xác nhận PAID thủ công, lưu actor/time; nội dung QR có mã đơn; không receipt/API/auto-confirm. | US-C08/US-S04/US-A07/US-X04; PBI-07; TAC-10 | ODT-04 đã xác nhận; thông tin ngân hàng thật chưa cung cấp |
| T003-PROP-06 | Hủy theo role/trạng thái; lý do theo ODT-10; ghi actor/time; không xóa đơn; không refund workflow/status; PAID vẫn PAID. | US-C10/US-S03/US-A04/US-X04; PBI-09; TAC-12/TAC-13 | ODT-05/10 đã xác nhận |
| T003-PROP-07 | CUSTOMER sửa họ tên/phone, email sau xác minh, mật khẩu riêng; không sửa role/status; ADMIN quản lý trạng thái/role. | US-C05/US-A03/US-A06/US-X01; PBI-02/PBI-12; TAC-06/TAC-15 | ODT-12 đã xác nhận |
| T003-PROP-08 | STAFF nhập thành phần; ADMIN xác minh; thay đổi làm mất verified; AI chỉ dùng dữ liệu verified, báo thiếu và khuyên hỏi STAFF. | US-C11/C12/S05/A05; PBI-13/PBI-14; TAC-16/TAC-17 | ODT-07 đã xác nhận; dataset thực tế chưa cung cấp |

## Kiểm soát phiên bản và bản cũ

- Ma trận này thay truy nguyên MP §n bằng mã SRS chính thức và T003-PROP-XX.
- [T003-user-stories-backlog.md](/Users/khanhly/Desktop/huong-xua/docs/T003-user-stories-backlog.md) là bản cũ; không dùng làm nguồn yêu cầu sau khi T003 mới được nghiệm thu.
- T003 không sửa trực tiếp SRS v1.0. Các sửa đổi cần thiết được ghi ở [T003_Open_Decisions.md](./T003_Open_Decisions.md).

## Kiểm tra nhất quán MoSCoW

| Mức ưu tiên | User Story |
|---|---|
| Must Have | US-C01–US-C12; US-S01–US-S05; US-A02–US-A07; US-X01–US-X06; US-QA01 |
| Should Have | US-A01, US-QA02 |
| Could Have | US-C13 |
| Won't Have | US-W01–US-W06 |
