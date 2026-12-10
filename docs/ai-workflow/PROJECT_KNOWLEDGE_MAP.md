# HƯƠNG XƯA – Bản đồ tri thức dự án

Bản đồ này định tuyến Agent tới nguồn liên quan; không thay thế nội dung nguồn hoặc tự phê duyệt tài liệu.

## 1. Thứ tự nguồn

Áp dụng thứ tự và cách giải quyết xung đột trong [CONTEXT_ENGINEERING.md](./CONTEXT_ENGINEERING.md). SRS v1.0 là nguồn chính thức hiện hành; T003/Change Proposal chưa được chủ dự án nghiệm thu/phê duyệt đầy đủ; architecture design hiện `NOT APPROVED`.

## 2. Bản đồ workspace đã khảo sát

| Chủ đề | Nguồn | Trạng thái / dùng khi |
|---|---|---|
| Hướng dẫn cho mọi Agent | [`AGENTS.md`](../../AGENTS.md) | Quy tắc workspace và giới hạn. |
| SRS | [`SRS_HOKHANHLINH.docx`](../../SRS_HOKHANHLINH.docx) | SRS v1.0 chính thức; không sửa nếu chưa có phê duyệt. |
| SMART Goals | [`T003_SMART_Goals.md`](../requirements/T003_SMART_Goals.md) | T003 v0.3; khung 10 tuần/150 giờ, chưa nghiệm thu. |
| Stories | [`T003_User_Stories.md`](../requirements/T003_User_Stories.md) | Actors, Stories, links; giữ pending gates. |
| Backlog | [`T003_Product_Backlog.md`](../requirements/T003_Product_Backlog.md) | PBI/MoSCoW/Story Points và dependencies. |
| Acceptance Criteria | [`T003_Acceptance_Criteria.md`](../requirements/T003_Acceptance_Criteria.md) | TAC-01–TAC-21; không thay SRS AC-01–AC-14. |
| Traceability | [`T003_Traceability_Matrix.md`](../requirements/T003_Traceability_Matrix.md) | Liên kết SRS/PROP → Story/PBI/TAC. |
| Quyết định T003 | [`T003_Open_Decisions.md`](../requirements/T003_Open_Decisions.md) | DEC/ODT, conflicts và đề xuất SRS. |
| CP | [`SRS_v1.1_CHANGE_PROPOSAL.md`](../requirements/SRS_v1.1_CHANGE_PROPOSAL.md), [`CP_REVIEW_REPORT.md`](../requirements/CP_REVIEW_REPORT.md) | CP-01–CP-12 chưa được duyệt. |
| Requirements review | [`FINAL_REQUIREMENTS_REVIEW.md`](../requirements/FINAL_REQUIREMENTS_REVIEW.md) | T003 chưa đủ điều kiện baseline; có findings/link issues. |
| Business decision review | [`ODT08_FR01_REVIEW.md`](../requirements/ODT08_FR01_REVIEW.md), [`FR09_CATEGORY_VISIBILITY_REVIEW.md`](../requirements/FR09_CATEGORY_VISIBILITY_REVIEW.md), [`PROJECT_DATA_READINESS.md`](../requirements/PROJECT_DATA_READINESS.md) | Home/category/data gates. |
| Database/API/architecture | [`DATABASE_DESIGN.md`](../design/DATABASE_DESIGN.md), [`API_SPECIFICATION.md`](../design/API_SPECIFICATION.md), [`BACKEND_ARCHITECTURE.md`](../design/BACKEND_ARCHITECTURE.md) | Draft design; dùng có điều kiện, không coi approved. |
| Design status/plan | [`DESIGN_REVIEW_REPORT.md`](../design/DESIGN_REVIEW_REPORT.md), [`BACKEND_IMPLEMENTATION_PLAN.md`](../design/BACKEND_IMPLEMENTATION_PLAN.md) | Design hiện NOT APPROVED; plan chưa thực thi. |
| API testing | [`API_TEST_DESIGN.md`](../testing/API_TEST_DESIGN.md) | Draft test design, chưa chạy vì chưa có app/DB. |
| Legacy T003 | [`T003-user-stories-backlog.md`](../T003-user-stories-backlog.md) | OBSOLETE/LEGACY; giữ tham khảo lịch sử, không làm baseline. |

## 3. Quyết định và điểm cần giữ đúng

### Đã ghi nhận xác nhận của chủ dự án

- Stack: React/TypeScript/Tailwind, Java 21/Spring Boot/Spring Security/Spring Data JPA/Gradle, PostgreSQL, LLM API, JUnit 5/Postman/Playwright.
- Modular Monolith, REST API; ba roles CUSTOMER/STAFF/ADMIN.
- Chỉ Dine-in/Takeaway; login bắt buộc để tạo đơn; menu seed chính thức gồm 38 món/8 danh mục.
- ODT-01–ODT-12 được bảng T003 ghi RESOLVED; nhưng SRS chưa được revision, ODT08 record vẫn thiếu tagline mới nhất theo báo cáo review.
- Chủ dự án cung cấp tagline “Hương vị xưa – Trọn vẹn hôm nay.”; không hiển thị contact info giả.

### Không được coi là baseline đã duyệt

- CP-01–CP-12: PENDING APPROVAL; SRS §4.2 và CP-04 về payment cần hòa giải.
- Category visibility A/B; hidden-category order behavior.
- Featured dishes và cách dung hòa FR-01 với ODT-08.
- Phạm vi cho ADMIN thêm món/tạo danh mục; 38/8 là seed hay hard boundary còn có tài liệu xung đột.
- Bàn thật, bank/QR, ingredients verified, unit/portion ngoài đơn vị lẩu “Nồi”, email provider/TTL và onboarding STAFF.
- Design docs, API contract và implementation plan: draft; design report NOT APPROVED.

## 4. Tình trạng môi trường tại lần khảo sát

Workspace có SRS và tài liệu Markdown trong `docs/`; chưa thấy application source, `package.json`, Gradle build/wrapper, CI workflow hoặc MCP server configuration. `git status` báo workspace không phải Git repository. MCP catalog đã cho thấy một số công cụ GitHub, nhưng không có cơ sở khẳng định filesystem/PostgreSQL/Playwright MCP server đã được cấu hình/kết nối.

**Cập nhật:** Khi source code, config, decision log hoặc baseline mới xuất hiện, kiểm tra lại hiện trạng; không dựa mãi vào ghi nhận này.
