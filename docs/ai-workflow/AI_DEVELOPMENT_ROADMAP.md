# Lộ trình áp dụng AI Development trong 10 tuần

Kế hoạch dựa trên giới hạn khoảng 150 giờ/10 tuần (xấp xỉ 15 giờ/tuần) và stack/sequence chủ dự án cung cấp. Đây là kế hoạch có điều kiện, không phải cam kết năng suất hoặc xác nhận ngày bắt đầu. Ghi actual effort và điều chỉnh cùng owner; ưu tiên Must Have.

| Tuần | Trọng tâm | Đầu ra thực tế cần có | Gate/kiểm soát |
|---|---|---|---|
| **1** | Thiết lập Agent, Context Engineering, rà soát yêu cầu | `AGENTS.md`, vai trò, Knowledge Map, open questions, baseline inventory | Không biến CP pending thành yêu cầu approved. |
| **2** | Hoàn thiện Specification và System Design | Feature specs cho core flows, AC/Test links, ERD/API/design review | Backend chưa bắt đầu nếu owner chưa duyệt design/baseline; hiện design NOT APPROVED. |
| **3** | Harness cơ bản, MCP cần thiết, Backend foundation, TDD | Build/test profile, environment checks, foundation nếu DoR đạt, test đầu tiên | Chỉ dùng scripts/dependencies được xác nhận; MCP không cài nếu chưa được duyệt. |
| **4** | Backend core, code review, refactor, API testing | Auth/menu/cart hoặc các module độc lập đã được duyệt; JUnit/Postman evidence | Category/payment code chờ decision gates; kiểm tra quyền server-side. |
| **5** | Frontend và tích hợp Backend | Luồng menu/auth/cart theo API contract; component/API tests | Không làm UI cho hành vi pending như thể đã chốt. |
| **6** | Frontend hoàn thiện, Playwright, regression sớm | Checkout/order và role workflows theo approved contracts; E2E evidence | Chỉ tích hợp dữ liệu bàn/payment thật khi được cung cấp; không mock giả thành dữ liệu thật. |
| **7** | AI, AI Evaluation, kiểm thử hallucination/an toàn | Grounded recommendation, evaluation set/version, fallback, allergy safety evidence | Ingredients cần verified; provider key an toàn; owner xem xét trước bật/demo. |
| **8** | QA tổng thể và triage | Functional/API/security/AI test results, prioritized bug report | Blocked do owner decision phải tách khỏi Pass. |
| **9** | Fix bug, regression, chất lượng | Defect fixes, regression report, evidence theo TAC | BLOCKER/CRITICAL đóng; HIGH cần fix hoặc owner risk acceptance. |
| **10** | Tài liệu, monitoring/deployment chuẩn bị, demo | Test Plan/Result/Bug/Regression summary, release checklist, demo | Deploy production chỉ sau owner approval; demo không chứa dữ liệu giả được trình bày như thật. |

## Kiểm soát 150 giờ

- Lập nhật ký actual hours, scope, blockers và remaining effort hàng tuần.
- Dùng Story Point như estimate tương đối, không quy đổi thành giờ khi chưa có velocity.
- Must Have trước; Should/Could chỉ khi owner xác nhận còn năng lực.
- Nếu phạm vi vượt 150 giờ, đề xuất đổi scope, lịch hoặc nguồn lực để owner quyết định; không lặng lẽ bỏ AC.
- Gộp harness/process vào công việc thật; tránh tạo nhiều quy trình nặng hơn kiểm thử.
- MCP được dùng xuyên suốt khi thật sự hữu ích và được cấp quyền; không phải cài bằng mọi giá trong tuần 3.

Các mốc tuần là trình tự của đề bài/T003; nếu ngày bắt đầu hoặc phần việc đã hoàn thành khác, lập lại lịch với owner.
