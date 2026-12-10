> **OBSOLETE / LEGACY:** Tài liệu T003 cũ, không phải baseline hiện hành. Đối chiếu sáu tài liệu mới trong [`docs/requirements/`](./requirements/): SMART Goals, User Stories, Product Backlog, Acceptance Criteria, Traceability Matrix và Open Decisions. Giữ lại để tham khảo lịch sử; không dùng nội dung bên dưới làm yêu cầu đã duyệt.

# T003 – SMART Goals, User Stories, Product Backlog và Acceptance Criteria

Phiên bản: 1.0  
Liên kết: SRS Hương Xưa v1.0; thực đơn 38 món, 8 danh mục  
Trạng thái: Nháp để xác nhận

## 1. Mục tiêu SMART

### SM-01 – Hoàn thiện sản phẩm MVP
- **Specific:** Xây dựng website Hương Xưa cho khách hàng đặt món và cho Admin/Staff quản lý danh mục, món ăn, đơn hàng và tài khoản.
- **Measurable:** Hoàn thành đầy đủ luồng xem thực đơn, đăng nhập, giỏ hàng, đặt món, theo dõi đơn hàng và quản trị cốt lõi.
- **Achievable:** Chỉ triển khai phạm vi MVP, sử dụng React, Spring Boot, PostgreSQL và không phát triển các chức năng ngoài MVP.
- **Relevant:** Phù hợp mục tiêu tạo sản phẩm demo, hồ sơ Portfolio và định hướng nghề nghiệp QA Engineer.
- **Time-bound:** Hoàn thành theo trình tự Giai đoạn 1–7 trong kế hoạch dự án.

### SM-02 – Đảm bảo tính đúng đắn dữ liệu và giá
- **Specific:** Backend phải kiểm tra lại món, giá, trạng thái kinh doanh, số lượng và quyền truy cập tại thời điểm đặt đơn.
- **Measurable:** 100% API đặt món kiểm tra qua dữ liệu PostgreSQL; không đơn nào được tạo với giá từ Frontend.
- **Achievable:** Dùng validation, Service xử lý nghiệp vụ và giao dịch cơ sở dữ liệu.
- **Relevant:** Ngăn sai giá, đặt món không còn kinh doanh và truy cập trái quyền.
- **Time-bound:** Hoàn thành trước giai đoạn API Testing.

### SM-03 – Chất lượng kiểm thử
- **Specific:** Xây dựng Test Plan, test case positive/negative/boundary/authorization/exception và Playwright/Postman/JUnit test.
- **Measurable:** Bao phủ các luồng MVP nêu trong §10 SRS và đạt tỷ lệ tối thiểu 95% Test Case quan trọng PASS.
- **Achievable:** Ưu tiên nhóm P0/P1, chạy API trước UI và tự động hóa luồng chính.
- **Relevant:** Chứng minh năng lực QA và phát hiện lỗi trước demo.
- **Time-bound:** Thực hiện sau khi Backend và Frontend MVP ổn định.

### SM-04 – AI tư vấn thực tế
- **Specific:** Tích hợp AI Food Assistant chỉ tư vấn theo thực đơn đang có trong PostgreSQL.
- **Measurable:** 100% mã món và giá trong kết quả đều tồn tại trong database; có fallback rõ ràng khi AI lỗi.
- **Achievable:** Backend truy vấn thực đơn, kiểm tra response AI và không cho AI thực thi đặt món.
- **Relevant:** Tạo chức năng AI có giá trị demo thay vì khung chat trang trí.
- **Time-bound:** Hoàn thành sau luồng đặt món cốt lõi.

### SM-05 – Kinh nghiệm demo
- **Specific:** Chuẩn bị dữ liệu nhất quán với 38 món, 8 danh mục và ba vai trò người dùng.
- **Measurable:** Demo thành công luồng khách hàng, Staff và Admin từ tài khoản mẫu.
- **Achievable:** Tạo migration/seed data và kịch bản Playwright cho luồng chính.
- **Relevant:** Sản phẩm chạy được và tài liệu đủ dùng để trình bày Portfolio.
- **Time-bound:** Hoàn thành trước Giai đoạn 7.

## 2. Quy ước User Story

- **Ưu tiên:** P0 = bắt buộc cho demo; P1 = quan trọng cho MVP; P2 = nên có nếu không làm trễ P0/P1.
- **AC:** Acceptance Criteria viết theo mẫu Given / When / Then.
- **Chưa chốt:** Các User Story liên quan thanh toán, bàn, thời gian nhận và hủy đơn chỉ mô tả thông tin đang chờ xác nhận.

## 3. Product Backlog

| Priority | ID | Epic | User Story | Liên kết SRS |
|---|---|---|---|---|
| P0 | US-001 | Tài khoản | Với vai trò Customer, tôi muốn đăng ký tài khoản để có thể đặt món. | §2, §6.1, §9 |
| P0 | US-002 | Tài khoản | Với vai trò Customer/Staff/Admin, tôi muốn đăng nhập để truy cập chức năng phù hợp. | §2, §6.1, §6.2 |
| P0 | US-003 | Tài khoản | Tôi muốn đăng xuất để kết thúc phiên sử dụng an toàn. | §6.1 |
| P0 | US-004 | Thực đơn | Khách truy cập công khai muốn xem danh sách 38 món để chọn món. | §2, §6.1 |
| P0 | US-005 | Thực đơn | Khách muốn tìm món theo tên để tìm nhanh món cần đặt. | §2, §6.1 |
| P0 | US-006 | Thực đơn | Khách muốn lọc món theo 8 danh mục để xem đúng nhóm món. | §2, §5, §6.1 |
| P0 | US-007 | Thực đơn | Khách muốn xem chi tiết món để biết tên, giá và trạng thái kinh doanh. | §2, §6.1 |
| P0 | US-008 | Giỏ hàng | Tôi muốn thêm món vào giỏ để chuẩn bị đặt đơn. | §2, §6.1 |
| P0 | US-009 | Giỏ hàng | Tôi muốn sửa số lượng hoặc xóa món khỏi giỏ để điều chỉnh đơn. | §2, §6.1 |
| P0 | US-010 | Đặt món | Customer muốn chọn Dine-in hoặc Takeaway để nêu hình thức nhận món. | §6.3, §7 |
| P0 | US-011 | Đặt món | Customer muốn xác nhận đặt món để Backend tạo đơn hợp lệ. | §7, §9 |
| P0 | US-012 | Đơn hàng | Customer muốn theo dõi trạng thái đơn của mình. | §2, §6.1 |
| P0 | US-013 | Đơn hàng | Customer muốn xem lịch sử đơn hàng của chính mình. | §2, §6.1 |
| P0 | US-014 | Staff | Staff muốn xem danh sách đơn để xử lý đơn hàng. | §2, §6.2 |
| P0 | US-015 | Staff | Staff muốn xem chi tiết đơn để chuẩn bị món chính xác. | §2, §6.2 |
| P0 | US-016 | Staff | Staff muốn cập nhật trạng thái đơn theo quy trình cho phép. | §2, §7 |
| P0 | US-017 | Admin | Admin muốn quản lý danh mục món ăn. | §2, §6.2 |
| P0 | US-018 | Admin | Admin muốn thêm, sửa, ẩn hoặc phục hồi trạng thái món. | §2, §6.2 |
| P0 | US-019 | Admin | Admin muốn quản lý giá và trạng thái kinh doanh của món. | §2, §9 |
| P0 | US-020 | Admin | Admin muốn xem Dashboard cơ bản. | §6.2 |
| P1 | US-021 | Phân quyền | Admin muốn quản lý tài khoản và phân quyền Admin/Staff/Customer. | §2, §6.2 |
| P1 | US-022 | Phân quyền | Staff/Admin muốn truy cập trang quản trị khi Backend đã xác nhận quyền. | §2, §9 |
| P1 | US-023 | AI | Customer muốn hỏi AI món phù hợp với ngân sách để nhận gợi ý thực tế. | §8 |
| P1 | US-024 | AI | Customer muốn hỏi AI theo khẩu vị hoặc nhóm món để tìm lựa chọn phù hợp. | §8 |
| P1 | US-025 | AI | Người dùng muốn nhận thông báo dự phòng khi AI lỗi. | §8 |
| P1 | US-026 | Hệ thống | Người dùng muốn nhận loading, empty, error và success state nhất quán. | §4, §9 |
| P1 | US-027 | Bảo mật | Customer không được xem đơn hàng của Customer khác. | §2, §9 |
| P1 | US-028 | Đơn hàng | Admin/Staff muốn xem và quản lý đơn hàng trong phạm vi quyền được phép. | §2, §6.2 |

## 4. User Stories chi tiết

### US-001 – Đăng ký tài khoản
**Là** Customer, **tôi muốn** đăng ký tài khoản, **để** đăng nhập và đặt món.

**Tiền điều kiện:** Chưa đăng nhập; thông tin đăng ký hợp lệ.

**AC:**
1. Given Customer nhập email và mật khẩu hợp lệ, When đăng ký thành công, Then tài khoản được tạo và không trả mật khẩu ở response.
2. Given email đã tồn tại, When đăng ký, Then hệ thống từ chối và hiển thị thông báo email đã được sử dụng.
3. Given email sai định dạng hoặc mật khẩu không đạt quy tắc, When đăng ký, Then hệ thống hiển thị validation tương ứng.
4. Given dữ liệu hợp lệ, When email đăng ký trùng bản ghi nhưng sai hoa/thường, Then hệ thống xử lý email như một định danh duy nhất nếu quy tắc đã được xác nhận.

### US-002 – Đăng nhập
**Là** người dùng, **tôi muốn** đăng nhập, **để** truy cập chức năng theo vai trò.

**AC:**
1. Given tài khoản hợp lệ, When đăng nhập, Then hệ thống cấp phiên đăng nhập và điều hướng theo role.
2. Given sai email/mật khẩu, When đăng nhập, Then hiển thị thông báo chung và không tiết lộ tài khoản tồn tại hay không.
3. Given tài khoản đã đăng nhập, When truy cập trang không thuộc quyền, Then Backend trả 403.
4. Given session hết hạn, When gọi API bảo vệ, Then hệ thống yêu cầu đăng nhập lại.

### US-004–US-007 – Xem thực đơn
**Là** khách truy cập công khai, **tôi muốn** xem danh sách, tìm kiếm, lọc và xem chi tiết 38 món, **để** lựa chọn món.

**AC:**
1. Given truy cập thực đơn công khai, When tải dữ liệu, Then hiển thị đúng 38 món thuộc 8 danh mục.
2. Given nhập tên món, When tìm kiếm, Then chỉ trả món có tên khớp hoặc chứa chuỗi tìm kiếm; tìm kiếm không phân biệt hoa/thường.
3. Given chọn một danh mục, When lọc, Then danh sách chỉ chứa món thuộc danh mục đó.
4. Given từ khóa hoặc bộ lọc không có kết quả, When tìm kiếm, Then hiển thị empty state và không hiển thị dữ liệu giả.
5. Given mở chi tiết món, When tải thành công, Then hiển thị mã món, tên, giá và trạng thái kinh doanh theo dữ liệu API.
6. Given API thực đơn lỗi, When tải trang, Then hiển thị error state và nút thử lại.

### US-008–US-009 – Giỏ hàng
**Là** Customer, **tôi muốn** thêm/sửa/xóa giỏ hàng, **để** chuẩn bị đơn đặt món.

**AC:**
1. Given món còn kinh doanh, When thêm lần đầu, Then giỏ có số lượng 1.
2. Given món đã có trong giỏ, When thêm lại, Then số lượng tăng đúng.
3. Given số lượng hợp lệ từ 1 trở lên, When cập nhật, Then tổng tiền được tính lại.
4. Given số lượng 0, âm hoặc không phải số nguyên, When cập nhật, Then hệ thống không cho lưu.
5. Given món hết kinh doanh trong giỏ, When mở giỏ, Then hiển thị cảnh báo rõ ràng.
6. Given xóa món, When xác nhận, Then món bị loại khỏi giỏ và tổng tiền cập nhật.

### US-010–US-013 – Đặt món và theo dõi
**Là** Customer, **tôi muốn** đặt Dine-in hoặc Takeaway và theo dõi đơn, **để** biết đơn được xử lý.

**AC:**
1. Given chưa đăng nhập, When thêm giỏ hàng/đặt món, Then bắt buộc chuyển đến đăng nhập.
2. Given khách đã đăng nhập và giỏ hợp lệ, When chọn Dine-in hoặc Takeaway và xác nhận, Then tạo đơn thành công.
3. Given món không còn kinh doanh hoặc không tồn tại, When đặt món, Then Backend từ chối toàn bộ đơn.
4. Given Frontend gửi giá sai, When đặt món, Then Backend tính lại giá từ database và ghi snapshot.
5. Given số lượng 0, âm hoặc vượt giới hạn quy định, When đặt món, Then trả validation lỗi.
6. Given Customer vừa đặt, When xem chi tiết đơn, Then chỉ thấy đơn của chính mình.
7. Given đơn thuộc Customer khác, When truy cập bằng ID, Then Backend trả 403/404 theo quy tắc bảo mật đã xác nhận.
8. Given đơn đang ở trạng thái hợp lệ, When theo dõi, Then hiển thị đúng một trong sáu trạng thái: PENDING, CONFIRMED, PREPARING, READY, COMPLETED, CANCELLED.

**Chưa chốt:** Số bàn Dine-in, thanh toán, thông tin và thời gian Takeaway, điều kiện hủy đơn.

### US-014–US-016 – Quy trình Staff xử lý đơn
**Là** Staff, **tôi muốn** xem và cập nhật đơn theo quy trình, **để** xử lý đơn an toàn.

**AC:**
1. Given quyền Staff/Admin, When xem danh sách đơn, Then chỉ hiển thị dữ liệu Staff được phép.
2. Given Staff chọn đơn, When xem chi tiết, Then hiển thị món, số lượng, giá snapshot, hình thức nhận món và trạng thái.
3. Given chuyển PENDING → CONFIRMED hoặc CANCELLED, When cập nhật, Then hệ thống lưu trạng thái hợp lệ.
4. Given chuyển CONFIRMED → PREPARING, PREPARING → READY, READY → COMPLETED, When cập nhật, Then lưu lịch sử trạng thái.
5. Given chuyển trạng thái trái quy trình, When gửi API, Then Backend từ chối và không thay đổi trạng thái.
6. Given Customer gọi API Staff, When cập nhật đơn, Then từ chối do thiếu quyền.

**Quy trình đề xuất để xác nhận:**
- PENDING → CONFIRMED → PREPARING → READY → COMPLETED
- PENDING → CANCELLED
- CONFIRMED → CANCELLED
- Các trạng thái sau khi chuyển sang COMPLETED/CANCELLED không được chuyển tiếp.

Quyết định cuối cùng về người có quyền hủy và thời điểm hủy đang chờ xác nhận.

### US-017–US-021 – Quản trị danh mục, món và tài khoản
**Là** Admin, **tôi muốn** quản lý danh mục, món, tài khoản và phân quyền, **để** vận hành website.

**AC – danh mục:**
1. Given tên danh mục hợp lệ, When tạo, Then danh mục được lưu và xuất hiện trong thực đơn.
2. Given trùng danh mục hoặc dữ liệu rỗng, When tạo/cập nhật, Then hệ thống hiển thị validation.
3. Given danh mục còn món, When xóa, Then không xóa đột ngột hoặc trả lỗi rõ ràng theo quy tắc đã chốt.

**AC – món:**
1. Given dữ liệu món hợp lệ, When thêm, Then món thuộc một trong danh mục và giữ đúng quy tắc dữ liệu.
2. Given chỉnh giá hoặc trạng thái kinh doanh, When lưu, Then giá mới chỉ áp dụng cho đơn mới; đơn cũ vẫn giữ snapshot.
3. Given giá âm, bằng 0 hoặc sai định dạng, When lưu, Then từ chối.
4. Given ẩn món, When khách xem thực đơn, Then món không hiển thị nếu quy tắc ẩn là ngừng kinh doanh.
5. Given payload cố gắng thêm món/mã mới ngoài danh sách 38 món, Then Admin API có thể tiếp nhận vì quản trị cho phép thay đổi menu; còn khách kết thúc demo phải lấy đúng danh mục thực đơn.

**AC – tài khoản:**
1. Given Admin tạo/cập nhật tài khoản, When gán role, Then chỉ chọn CUSTOMER, STAFF hoặc ADMIN.
2. Given người dùng thường cố gắng gán ADMIN/STAFF, When gửi API, Then từ chối.
3. Given xóa/khóa tài khoản, When có đơn liên quan, Then hệ thống không xóa dữ liệu quan trọng; áp dụng trạng thái tài khoản.

### US-023–US-025 – AI Food Assistant
**Là** Customer, **tôi muốn** nhận gợi ý món, **để** chọn món phù hợp ngân sách hoặc khẩu vị.

**AC:**
1. Given 200.000đ và thực đơn đang có, When hỏi gợi ý, Then kết quả gồm món tồn tại, mã tồn tại và giá lấy từ database.
2. Given yêu cầu gợi ý bữa cho 3 người, When AI trả kết quả, Then Backend kiểm tra từng món trước khi hiển thị.
3. Given yêu cầu chứa sở thích không thể xác định từ dữ liệu, When AI trả lời, Then không khẳng định thành phần, ít dầu mỡ hay an toàn dị ứng nếu chưa có dữ liệu xác minh.
4. Given AI trả mã hoặc giá không có trong database, When Backend kiểm tra, Then loại bỏ kết quả sai và hiển thị fallback.
5. Given AI API timeout/lỗi/quota hết, When gọi tư vấn, Then website vẫn hoạt động và hiển thị thông báo dự phòng.
6. Given AI có ý định gọi đặt món/thay đổi dữ liệu, When xử lý response, Then Backend chặn và không thực thi hành động.

## 5. Acceptance Criteria theo nhóm chức năng

### A. Authentication và Authorization
- Mật khẩu được mã hóa và không xuất hiện trong response/log.
- CUSTOMER không truy cập API quản trị.
- STAFF không truy cập API chỉ dành cho ADMIN.
- Customer chỉ truy cập đơn của chính mình ở cả API và UI.
- Token/session hết hạn được xử lý.

### B. Thực đơn
- Chính xác 38 món và 8 danh mục trong dữ liệu demo.
- Tên và giá đúng dữ liệu SRS.
- Không hiển thị dữ liệu giả khi API có dữ liệu thật.
- Món ẩn không xuất hiện trong thực đơn công khai.
- Tìm kiếm và lọc hoạt động riêng và kết hợp.

### C. Giỏ hàng và đặt món
- Giỏ hàng không tin giá Frontend.
- Số lượng là số nguyên dương.
- Đơn tính giá bằng dữ liệu database.
- Đơn lưu tên món snapshot và đơn giá snapshot.
- Trạng thái đơn tạo mặc định PENDING.
- Giao dịch đặt món chặn cập nhật dữ liệu không nhất quán.

### D. Trạng thái đơn
- Chỉ các trạng thái PENDING, CONFIRMED, PREPARING, READY, COMPLETED, CANCELLED được phép.
- Chuyển trạng thái không hợp lệ bị Backend từ chối.
- Lịch sử trạng thái lưu thời gian và người thực hiện.

### E. Quản trị
- Mã món không trùng.
- Giá không âm.
- Danh mục hợp lệ.
- Hành động Staff/Admin bị kiểm tra quyền tại Backend.
- Không cho người thường tự nâng role.

### F. AI
- Chỉ dữ liệu database được đưa cho AI.
- Prompt giới hạn phạm vi thực đơn.
- Response được kiểm tra mã, tên, giá và trạng thái kinh doanh.
- Không cho AI đặt món hay đổi dữ liệu.
- Thiếu dữ liệu dị ứng phải được trả lời trung thực, không khẳng định an toàn.

### G. UI/UX
- Giao diện tiếng Việt, responsive desktop/tablet/mobile.
- Có loading, empty, error, success.
- Form có validation ở Frontend và Backend.
- Thông báo thành công/thất bại rõ ràng.
- Nút và điều hướng hoạt động.

### H. Dữ liệu chính thức

| Nhóm | Số món |
|---|---:|
| Khai vị | 4 |
| Món thịt | 5 |
| Cá và hải sản | 4 |
| Rau và món phụ | 6 |
| Canh và món nước | 4 |
| Cơm và món ăn no | 5 |
| Lẩu | 5 |
| Đồ uống và tráng miệng | 5 |
| **Tổng** | **38** |

## 6. Ma trận truy nguyên

| Nhóm yêu cầu | User Story | Kiểm thử chính |
|---|---|---|
| Đăng ký/đăng nhập/phân quyền | US-001, US-002, US-003, US-021, US-022 | Positive, negative, authorization |
| Hiển thị/tìm kiếm/lọc thực đơn | US-004, US-005, US-006, US-007 | UI/API, boundary, error |
| Giỏ hàng | US-008, US-009 | Validation, boundary, integration |
| Dine-in/Takeaway | US-010, US-011 | Positive, negative, exception |
| Theo dõi/lịch sử đơn | US-012, US-013 | Authorization, UI/API |
| Quy trình Staff | US-014, US-015, US-016 | Authorization, state transition |
| Quản trị Admin | US-017, US-018, US-019, US-020, US-021 | CRUD, validation, authorization |
| AI tư vấn | US-023, US-024, US-025 | API mock, data grounding, exception |
| Bảo mật và xử lý lỗi | US-022, US-027, US-026 | Security, API, UI |

## 7. Tiêu chí nghiệm thu MVP

T003 được coi là hoàn thành khi:
- SMART Goals bao phủ MVP, giá, QA, AI và demo.
- Có ít nhất một User Story cho mỗi epic MVP.
- Backlog đã được ưu tiên P0/P1/P2.
- Acceptance Criteria có Given/When/Then và bao phủ positive, negative, boundary, authorization và exception.
- Dữ liệu menu đúng 38 món và 8 danh mục.
- Các yêu cầu chưa chốt được ghi rõ thay vì tự động trở thành quyết định.
- Nội dung có thể dùng làm cơ sở cho Test Plan, Test Case và API/UI Test.

## 8. Quyết định đã chốt

- Tên dự án và phạm vi MVP.
- Công nghệ: React, TypeScript, Tailwind CSS; Java 21, Spring Boot, Spring Data JPA, Gradle; PostgreSQL.
- Ba vai trò: CUSTOMER, STAFF, ADMIN.
- Hai hình thức nhận: Dine-in và Takeaway.
- Bắt buộc đăng nhập trước khi đặt món.
- Thực đơn demo: 38 món, 8 danh mục.
- AI chỉ tư vấn dựa trên dữ liệu thực tế và không được đặt món.
- Backend bắt buộc kiểm tra giá, trạng thái và quyền.

## 9. Quyết định chưa chốt

1. Bảng Dine-in: dùng ghi chú số bàn do khách nhập, chọn bàn có sẵn hay chỉ ghi thông tin phục vụ tại quầy.
2. Thanh toán: tiền mặt tại quầy hay thanh toán khi nhận món.
3. Takeaway: tên/người nhận, số điện thoại, giờ lấy món có bắt buộc không.
4. Hủy đơn: Customer/Staff/Admin được hủy ở trạng thái nào.
5. Dữ liệu thành phần và dị ứng đã được nhà hàng xác minh hay chưa.
6. Địa chỉ, giờ hoạt động và thông tin liên hệ nhà hàng.

Không đưa các nội dung này vào đặc tả bắt buộc cho đến khi người dùng xác nhận.

## 10. Phân công test theo backlog

- P0: bắt buộc chạy API/UI regression và ghi Actual Result/Status.
- P1: kiểm thử đầy đủ sau khi P0 đạt.
- P2: chỉ thực hiện khi không ảnh hưởng deadline MVP.
- Mỗi defect phải gắn User Story ID, màn hình/API và bước tái hiện.
- Bug nghiêm trọng liên quan giá, quyền, snapshot đơn hoặc thay đổi trạng thái hợp lệ có mức ưu tiên cao nhất.
