# T003 – Product Backlog

**Phiên bản:** 0.3 – Đã đồng bộ ODT-01–ODT-12; chờ xác nhận SRS conflict/nghiệm thu
**Cơ sở:** SRS_HOKHANHLINH.docx (SRS v1.0) và các quyết định được chủ dự án xác nhận trong yêu cầu ngày 09/12/2026.  
**Kế hoạch:** 10 tuần, 150 giờ; Story Point là ước lượng ban đầu, không quy đổi sang giờ.
**Stack:** React + TypeScript + Tailwind CSS; Java 21 + Spring Boot + Spring Security + Spring Data JPA + Gradle; PostgreSQL; Postman, Playwright, JUnit.

## Quy ước

- Ưu tiên dùng MoSCoW thống nhất với [T003_User_Stories.md](./T003_User_Stories.md).
- Story Point dùng thang Fibonacci 1, 2, 3, 5, 8, 13; là tương đối và chưa dựa trên velocity thực tế.
- Phụ thuộc ghi theo PBI ID. `—` nghĩa không có phụ thuộc trực tiếp đã xác định.
- **DoD chung:** Acceptance Criteria TAC đạt; kiểm tra quyền/validation ở Backend khi phù hợp; lỗi được hiển thị đúng, không giả thành công; có test phù hợp và kết quả; không còn lỗi Critical/High chưa xử lý; tài liệu/API liên quan cập nhật.
- Các PBI Must Have ưu tiên trong kế hoạch; Should/Could chỉ thực hiện khi còn năng lực sau Must. Estimate chưa chứng minh toàn bộ backlog vừa 150 giờ; cần theo dõi actual effort từng tuần.

## Must Have

| PBI | Tên chức năng | Mô tả | User Story liên quan | TAC | Ưu tiên | SP | Phụ thuộc | Definition of Done riêng |
|---|---|---|---|---|---|---:|---|---|
| PBI-01 | Trang chủ và thực đơn | Hiển thị tên/tagline/giới thiệu/món nổi bật; seed 38 món/8 danh mục; tìm kiếm, lọc, chi tiết theo dữ liệu thật. | US-C01, US-C02 | TAC-01–TAC-03 | Must | 5 | — | Seed đúng mã/tên/giá; chỉ hiển thị đơn vị/nguyên liệu chính thức đã có; tìm kiếm/lọc, empty/error được test; không tạo dữ liệu nhà hàng giả. |
| PBI-02 | Tài khoản và role | CUSTOMER đăng ký/đăng nhập/đăng xuất/profile; STAFF/ADMIN đăng nhập; Backend kiểm tra role. | US-C05, US-S01, US-A06, US-X01 | TAC-06, TAC-19 | Must | 8 | — | Password hash; role mặc định an toàn; CUSTOMER chỉ sửa họ tên/điện thoại, email sau xác minh, mật khẩu qua chức năng riêng; CUSTOMER không sửa role/trạng thái; test ba role. |
| PBI-03 | Giỏ khách vãng lai | Guest thêm/sửa/xóa giỏ, lưu localStorage; validation số lượng và món. | US-C03 | TAC-04 | Must | 3 | PBI-01 | Không cần login để thêm; giỏ rỗng/error được xử lý; chỉ quantity nguyên dương; không gửi giá client làm giá chuẩn. |
| PBI-04 | Hợp nhất và kiểm tra giỏ | Hợp nhất giỏ localStorage với giỏ tài khoản sau login; cộng quantity món trùng, hiển thị kết quả; cảnh báo giá đổi/món ẩn. | US-C04, US-X03 | TAC-05, TAC-07 | Must | 5 | PBI-02, PBI-03 | Giữ món chỉ có ở một giỏ; cộng quantity cùng mã đúng một lần; retry/login lại không cộng trùng; merge không tạo đơn; yêu cầu xác nhận lại khi giá đổi; món ngừng kinh doanh không đặt được. |
| PBI-05 | Đặt Dine-in | Tạo đơn Dine-in sau đăng nhập, chọn mã bàn từ danh sách cấu hình sẵn trong database và lưu mã bàn. | US-C06, US-X03 | TAC-07, TAC-08 | Must | 5 | PBI-01, PBI-02, PBI-04 | CUSTOMER chỉ chọn mã có trong danh sách do chủ dự án cung cấp, không nhập tự do; lưu mã cho STAFF; không có UI quản lý bàn/availability; backend kiểm tra giá/trạng thái; transaction nguyên tử. |
| PBI-06 | Đặt Takeaway | Tạo đơn Takeaway với tên, điện thoại di động Việt Nam và thời gian nhận dự kiến. | US-C07, US-X03 | TAC-07, TAC-09 | Must | 5 | PBI-01, PBI-02, PBI-04 | Ngày giờ hợp lệ trong tương lai, timezone Asia/Ho_Chi_Minh; không kiểm tra opening hours/lead-time; phone đúng quy tắc ODT-09 và được chuẩn hóa; STAFF xem được; không triển khai giao hàng. |
| PBI-07 | Phương thức và xác nhận thanh toán | CASH/VietQR; UNPAID ban đầu; STAFF/ADMIN xác nhận PAID thủ công, lưu actor/time; reference chứa mã đơn. | US-C08, US-S04, US-A07, US-X04 | TAC-10 | Must | 8 | PBI-02, PBI-05, PBI-06 | Chỉ STAFF/ADMIN được xác nhận sau khi kiểm tra; CUSTOMER không set PAID; không upload biên lai/API ngân hàng/auto-verify; không hiển thị thông tin ngân hàng giả; audit có người/thời gian. |
| PBI-08 | Theo dõi và lịch sử đơn | CUSTOMER xem trạng thái/lịch sử đơn của mình; Staff/Admin xem theo quyền. | US-C09, US-A04, US-X02 | TAC-11, TAC-13 | Must | 5 | PBI-02, PBI-05, PBI-06 | Owner check ở Backend; không lộ đơn chéo; nội dung dùng snapshot; test ID tồn tại/không tồn tại. |
| PBI-09 | Trạng thái, hủy và lịch sử trạng thái | Áp dụng transition matrix; hủy theo role/trạng thái; lý do theo ODT-10; ghi chú nội bộ khi cần. | US-C10, US-S03, US-A04, US-X04 | TAC-12, TAC-13 | Must | 8 | PBI-02, PBI-05, PBI-08 | PENDING hủy không cần lý do; sau PENDING, STAFF/ADMIN hủy phải nhập lý do; ghi actor/time; không xóa đơn; đơn PAID hủy vẫn PAID; không có refund workflow/status; ghi chú refund là nội bộ, không hiển thị CUSTOMER. |
| PBI-10 | Nhân viên xử lý đơn | STAFF xem danh sách/chi tiết, bao gồm bàn hoặc thông tin Takeaway; ADMIN xem và xử lý theo quyền. | US-S02, US-A04 | TAC-12, TAC-13 | Must | 5 | PBI-02, PBI-05, PBI-06 | Dữ liệu chi tiết đúng snapshot; Staff/Admin được phép; CUSTOMER bị chặn; loading/empty/error. |
| PBI-11 | Quản lý menu và danh mục | ADMIN thêm/sửa/ẩn/hiện món; quản lý danh mục theo FR-09; không xóa vật lý món trong MVP. | US-A02 | TAC-14 | Must | 8 | PBI-02, PBI-01 | 38 món/8 danh mục là seed; không hard-delete món; ẩn món chặn xem/đặt công khai; quyền và dữ liệu được validate; giữ snapshot đơn; phạm vi ẩn danh mục cần chủ dự án xác nhận do khác biệt giữa SRS FR-09 và DEC-01. |
| PBI-12 | Quản lý tài khoản STAFF | ADMIN tạo/sửa/khóa/mở khóa STAFF; CUSTOMER tự sửa họ tên/số điện thoại, đổi email sau xác minh và đổi password riêng. | US-A03, US-C05 | TAC-06, TAC-15 | Must | 5 | PBI-02 | Chỉ Admin quản lý role/status STAFF; CUSTOMER không sửa role/status; email cần xác minh, đổi mật khẩu qua chức năng riêng; không lộ password; quyền CUSTOMER profile đúng allowlist. |
| PBI-13 | Nguyên liệu và xác minh | STAFF nhập/cập nhật thành phần; ADMIN xác minh/phê duyệt và lưu người/thời điểm; thay đổi thành phần làm mất hiệu lực xác minh cũ. | US-S05, US-A05, US-C12 | TAC-16 | Must | 5 | PBI-02, PBI-11 | STAFF không tự xác minh; chỉ verified data được dùng cho allergen advice; cập nhật thành phần yêu cầu xác minh lại; lưu audit; thao tác trái quyền bị chặn. |
| PBI-14 | AI Food Assistant | Gợi ý theo menu, ngân sách, khẩu vị, nguyên liệu cần tránh; kiểm tra output và fallback. | US-C11, US-C12 | TAC-17 | Must | 8 | PBI-01, PBI-13 | Mã món/giá/availability đối chiếu DB; nguyên liệu chỉ dùng khi ADMIN đã xác minh và dữ liệu chưa bị thay đổi; output không bịa; thiếu/unverified data phải cảnh báo và khuyên hỏi Staff; không suy đoán khẩu phần; lỗi LLM không chặn đặt món. |
| PBI-16 | Trạng thái UI và thông báo | Loading/empty/error/success, validation và ngăn gửi lặp đơn. | US-X05 | TAC-18 | Must | 3 | PBI-01–PBI-14 | Các màn MVP có state phù hợp; lỗi không giả thành công; responsive tiếng Việt; test UI. |
| PBI-18 | Bộ tài liệu và kiểm thử QA | Test Plan, Test Case, Test Result, Bug Report, Regression Summary; Postman, Playwright, JUnit. | US-QA01 | TAC-21 | Must | 5 | PBI-01–PBI-14, PBI-16, PBI-20 | Liên kết test tới Story/TAC; lưu actual result/status; gồm positive, negative, boundary, authorization và exception. |
| PBI-20 | Cấu trúc và cấu hình an toàn | Frontend/backend tách biệt; cấu hình nhạy cảm qua environment; source được quản lý bằng Git. | US-X06 | TAC-19 | Must | 3 | — | Không hard-code secret; cấu hình mẫu không chứa credential; ranh giới FE/BE rõ; thay đổi được quản lý theo quy trình Git, không commit secret. |

## Should Have

| PBI | Tên chức năng | Mô tả | User Story liên quan | TAC | Ưu tiên | SP | Phụ thuộc | Definition of Done riêng |
|---|---|---|---|---|---|---:|---|---|
| PBI-15 | Dashboard Admin | Dashboard tổng quan cơ bản, chỉ hiển thị dữ liệu thực. | US-A01 | TAC-18 | Should | 3 | PBI-08, PBI-10 | Admin-only; không dùng số giả; loading/empty/error. |
| PBI-19 | Mục tiêu hiệu năng local | Đo API/menu cơ bản theo NFR-03, loại trừ thời gian chờ LLM. | US-QA02 | TAC-20 | Should | 3 | PBI-01, PBI-05, PBI-08 | Đo trên môi trường local và bộ dữ liệu demo; ghi cách đo/điều kiện và so sánh với mục tiêu khoảng 2 giây. |

## Could Have

| PBI | Tên chức năng | Mô tả | User Story liên quan | TAC | Ưu tiên | SP | Phụ thuộc | Definition of Done riêng |
|---|---|---|---|---|---|---:|---|---|
| PBI-17 | Gợi ý khẩu phần theo số người | Chỉ gợi ý nếu có dữ liệu khẩu phần phù hợp; không suy diễn số suất. | US-C13 | TAC-17 | Could | 3 | PBI-13, PBI-14 | Nếu dữ liệu không có/không xác minh, AI nói rõ không đủ thông tin. |

## Won't Have trong MVP

| PBI | Nội dung loại trừ | User Story | TAC | Ưu tiên | SP | Phụ thuộc | DoD / ranh giới |
|---|---|---|---|---|---|---|---|
| PBI-W01 | Không tích hợp API ngân hàng hoặc tự đối soát/xác nhận VietQR. | US-W01 | N/A | Won't | N/A | — | Không có API/luồng tự động; STAFF xác nhận thủ công theo PBI-07. |
| PBI-W02 | Không triển khai giao hàng tận nơi/shipper. | US-W02 | N/A | Won't | N/A | — | Chỉ Dine-in/Takeaway. |
| PBI-W03 | Không đặt bàn, sơ đồ bàn, trạng thái trống hoặc quản lý bàn phức tạp. | US-W03 | N/A | Won't | N/A | — | Chỉ chọn mã bàn từ danh sách cấu hình ở PBI-05. |
| PBI-W04 | Không quản lý kho, nhà cung cấp, ca làm hoặc chấm công. | US-W04 | N/A | Won't | N/A | — | Không tạo màn hình/API/data model cho các chức năng này. |
| PBI-W05 | Không xây workflow hoàn tiền, trạng thái refund hoặc tích hợp hoàn tiền trong MVP. | US-W05 | N/A | Won't | N/A | — | Đơn PAID bị hủy vẫn giữ payment status PAID; STAFF/ADMIN có thể ghi chú nội bộ; không tự đổi trạng thái thanh toán. |
| PBI-W06 | Không phân tích/dự báo kinh doanh AI nâng cao. | US-W06 | N/A | Won't | N/A | — | AI MVP chỉ tư vấn món theo PBI-14. |

## Phụ thuộc chính

```text
PBI-01 → PBI-03 → PBI-04 → PBI-05/PBI-06 → PBI-07/PBI-08 → PBI-09
PBI-02 là điều kiện cho PBI-04 đến PBI-16 (các chức năng cần tài khoản/role).
PBI-11 + PBI-13 → PBI-14 (AI chỉ dùng menu và dữ liệu nguyên liệu đã xác minh).
PBI-01–PBI-14, PBI-16, PBI-20 → PBI-18 (kiểm thử theo từng giai đoạn, tổng hợp báo cáo cuối; PBI-15/PBI-19 là Should và PBI-17 là tùy chọn).
```

Tổng Story Point chỉ là phép cộng estimate sơ bộ, không phải cam kết vừa 150 giờ. Theo dõi actual effort hàng tuần; nếu Must Have vượt năng lực 15 giờ/tuần thì cần chủ dự án điều chỉnh scope/lịch, không âm thầm bỏ tiêu chí.
