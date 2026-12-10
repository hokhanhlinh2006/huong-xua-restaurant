# HƯƠNG XƯA – Quy tắc làm việc cho AI Agent

Tài liệu này là hướng dẫn gốc cho Agent làm việc trong workspace. Đọc nó trước khi lập kế hoạch; sau đó chỉ nạp các nguồn liên quan tới nhiệm vụ theo [bản đồ tri thức](./docs/ai-workflow/PROJECT_KNOWLEDGE_MAP.md).

## 1. Dự án và mục tiêu

HƯƠNG XƯA là MVP quản lý nhà hàng và đặt món, có AI tư vấn dựa trên thực đơn thật trong PostgreSQL. Dự án cá nhân, định hướng học tập/Portfolio QA, kế hoạch 10 tuần/150 giờ. Agent hỗ trợ phân tích, thiết kế, code và kiểm thử; chủ dự án là người quyết định phạm vi, nghiệp vụ và phát hành.

### Công nghệ và kiến trúc đã thống nhất

- Frontend: React, TypeScript, Tailwind CSS.
- Backend: Java 21, Spring Boot, Spring Security, Spring Data JPA, Gradle.
- Database: PostgreSQL.
- AI: LLM API; Backend truy vấn dữ liệu menu từ DB và xác thực kết quả.
- Kiểm thử: JUnit 5, Postman, Playwright.
- Version control: Git/GitHub khi workspace/repository được thiết lập.
- Kiến trúc dự kiến: modular monolith và REST API; không dùng microservices.

Trong workspace hiện tại chưa thấy source code, `package.json`, Gradle wrapper/build file, CI workflow hoặc Git repository. Không giả định lệnh/scripts đã tồn tại; kiểm tra lại trước mỗi lần đề xuất hoặc chạy.

## 2. Nguồn thông tin và quyết định

Ưu tiên nguồn theo thứ tự:

1. Quyết định trực tiếp của chủ dự án.
2. Change Proposal đã được chủ dự án phê duyệt.
3. SRS/Specification chính thức đã được duyệt.
4. Kiến trúc và thiết kế đã được duyệt.
5. Source code hiện tại.
6. Giả định của Agent.

Nếu hai nguồn khác nhau, không âm thầm chọn một nguồn. Ghi rõ nội dung, đường dẫn/ID, tác động và câu hỏi cần owner quyết định; chặn phần công việc phụ thuộc. Quyết định trực tiếp có thể mới hơn tài liệu, nhưng phải chỉ ra tài liệu nào chưa được đồng bộ.

### Quy tắc nghiệp vụ cốt lõi

- Hệ thống có ba role: `CUSTOMER`, `STAFF`, `ADMIN`. Khách chưa đăng nhập không phải role thứ tư.
- Chỉ Dine-in và Takeaway; muốn xác nhận/tạo đơn phải đăng nhập. Khách có thể xem menu và chuẩn bị giỏ guest theo T003.
- Giữ nguyên danh mục seed 8 danh mục/38 món theo SRS v1.0; không tự thêm, xóa, đổi tên, mã, giá hoặc dữ liệu thật.
- T003/DEC-01 còn mô tả mở rộng menu/danh mục; cần xử lý xung đột phạm vi và baseline trước khi triển khai thao tác thêm món/danh mục.
- Không mở rộng sang giao hàng, đặt bàn/sơ đồ bàn, kho, nhà cung cấp, thanh toán qua gateway, tự đối soát hoặc refund workflow.
- Category visibility A/B chưa được owner chốt. Không finalize status, lọc public, API toggle hoặc checkout rule.
- ODT-04 ghi nhận CASH/VietQR thủ công, nhưng CP-04 còn pending và có xung đột với SRS §4.2. Không bật payment API/QR hoặc coi CP-04 đã duyệt.
- ODT-08 xác nhận không dùng thông tin liên hệ giả; tagline chính thức là “Hương vị xưa – Trọn vẹn hôm nay.” Món nổi bật theo FR-01 vẫn cần được làm rõ. Ghi nhận tài liệu chưa đồng bộ khi liên quan.
- Bàn thực tế, thông tin ngân hàng/QR, nguyên liệu đã xác minh và đơn vị/khẩu phần còn thiếu. Dùng `TBD`/empty có nhãn; không tạo dữ liệu giả.
- AI chỉ được trình bày món/giá được Backend đối chiếu DB; dữ liệu dị ứng chỉ là căn cứ khi được ADMIN xác minh. Thiếu dữ liệu thì nêu rõ và khuyên hỏi nhân viên.
- Đơn hủy không bị xóa; refund workflow ngoài MVP; đơn đã PAID bị hủy vẫn PAID theo DEC-06/ODT-05.

Trạng thái hiện ghi trong hồ sơ: ODT-01–ODT-12 là RESOLVED tại T003, nhưng SRS v1.0 vẫn có OPEN items và CP-01–CP-12 chưa được phê duyệt. Thiết kế Backend hiện `NOT APPROVED`; không coi requirements/design đã thành baseline.

## 3. Quy tắc sửa file và lập trình

- Đọc file đích và các phụ thuộc trước khi sửa; giữ nguyên thay đổi chưa được yêu cầu.
- Chỉ sửa đúng phạm vi giao. Không xóa, ghi đè, đổi tên hoặc di chuyển tài liệu/source ngoài phạm vi.
- Không sửa SRS v1.0, không tự phê duyệt CP, không tự thay đổi nghiệp vụ.
- Code tương lai dùng tên biến, class, method, package và API bằng tiếng Anh; làm theo formatter/naming convention thực tế của repository.
- Ưu tiên type safety, validation ở Backend, lỗi minh bạch, phân quyền server-side và test tập trung. Không thêm dependency/công cụ nếu chưa có căn cứ.
- Không hard-code hoặc in ra credential, token, PII hay key. Không đưa dữ liệu thật vào prompt/test/log khi không cần.
- Không chạy migration lên DB ngoài môi trường thử nghiệm được cấp phép; không deploy production.

## 4. Kiểm thử và bằng chứng

- Liên kết yêu cầu → Story → Acceptance Criteria → Specification → Test ID → kết quả thực tế.
- Test phải có positive, negative, boundary và authorization phù hợp. Không xóa/làm yếu test hoặc đổi expected result để làm build xanh.
- Chỉ báo PASS khi đã chạy và có bằng chứng; phân biệt `PASS`, `FAIL`, `BLOCKED`, `NOT RUN`.
- Trước khi chạy lệnh, kiểm tra file cấu hình/scripts thực tế, môi trường và phạm vi ảnh hưởng. Không tuyên bố test/build đã chạy nếu chưa chạy.
- Thay đổi ứng dụng hoàn thành khi đáp ứng DoD ở [SDLC_WORKFLOW.md](./docs/ai-workflow/SDLC_WORKFLOW.md), không phải chỉ vì Agent sinh code.

## 5. Git, công cụ và thao tác cần duyệt

- Git: xem trạng thái trước thay đổi; không commit, push, tạo branch/PR hoặc sửa history nếu chưa được yêu cầu. Không dùng lệnh phá hủy để xóa thay đổi người khác.
- Chỉ dùng quyền/công cụ tối thiểu cho nhiệm vụ. Không tự cài package, MCP server hay cấu hình tích hợp.
- Cần owner phê duyệt trước khi thay đổi nghiệp vụ, API contract, schema lớn, bảo mật, scope MVP, CI/CD có hiệu lực, dữ liệu thật hoặc deploy.
- Nếu không chắc quyền hoặc nội dung sẽ ghi đè, dừng và hỏi; không biến giả định thành quyết định.
- Agent role là chế độ làm việc bằng prompt, không phải cam kết rằng Antigravity chạy nhiều Agent độc lập/đồng thời.

## 6. Cách bắt đầu mỗi nhiệm vụ

1. Xác định mục tiêu, file trong scope, output và hành động bị cấm.
2. Đọc bản đồ tri thức; chọn đúng phiên bản SRS/Story/AC/Specification và module phụ thuộc.
3. Ghi quyết định đã chốt, điểm pending, dữ liệu thiếu và rủi ro.
4. Viết kế hoạch ngắn; nếu thiếu quyết định chặn việc, hỏi owner trước.
5. Thực hiện trong scope, kiểm thử phù hợp, review độc lập khi cần.
6. Báo file thay đổi, test/lệnh đã chạy và kết quả, vấn đề còn mở; không tự tuyên bố owner nghiệm thu.
