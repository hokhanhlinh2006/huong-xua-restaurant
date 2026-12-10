# HƯƠNG XƯA – Database Design Audit Report (Phase 2A.1)

**Loại kiểm tra:** Independent Design Audit – chỉ review tài liệu và chuẩn bị quyết định.  
**Kết luận:** **NOT READY FOR IMPLEMENTATION**. Phase 2A vẫn là draft; không thay đổi business decision, CP, SRS, T003, source code, config hoặc PostgreSQL.  
**Lưu ý:** Severity phản ánh mức ảnh hưởng tới khả năng phê duyệt/triển khai DB và tính an toàn dữ liệu; các decision gates không phải lỗi runtime đã quan sát.

## A. Executive Summary

Đã review độc lập đủ 8 tài liệu Database Phase 2A, SRS v1.0, toàn bộ 6 tài liệu T003, các ODT/CP và báo cáo Phase 1/1.5. Seed manifest được so sánh tự động với SRS §9: **8 danh mục, 38 mã món duy nhất, đúng category/name/demo price; số lượng 4/5/4/6/4/5/5/5; không có “Lẩu cá chua cay”; unit lẩu “Nồi”, unit khác để TBD**.

Phân loại audit findings: **3 BLOCKER, 1 CRITICAL, 3 HIGH, 7 MEDIUM, 2 LOW**. Ba BLOCKER là quyết định/phê duyệt còn pending: category visibility, CP-04 payment, và CP-06 menu/category scope. CRITICAL là mô hình verification chưa phân biệt rõ dữ liệu dị ứng thiếu/rỗng với “đã kiểm tra và không có”. Các sai khác kỹ thuật đáng chú ý: API yêu cầu `cart.version` nhưng dictionary không có; order idempotency chưa đủ test; SRS có `spicy_level` nhưng schema bỏ field; ERD diễn đạt cardinality order phải có item như thể DB tự enforce.

**Phạm vi kiểm tra:** không truy cập PostgreSQL, không chạy migration, không chạy build/test ứng dụng; không commit/push. Workspace không phải Git repository; `git status` trả `fatal: not a git repository`.

## B. Tài liệu đã đọc

### 8 Database Phase 2A documents

- [DATABASE_DESIGN.md](./DATABASE_DESIGN.md)
- [ERD.md](./ERD.md)
- [DATABASE_DATA_DICTIONARY.md](./DATABASE_DATA_DICTIONARY.md)
- [DATABASE_CONSTRAINTS_AND_INDEXES.md](./DATABASE_CONSTRAINTS_AND_INDEXES.md)
- [DATABASE_SEED_DATA_DESIGN.md](./DATABASE_SEED_DATA_DESIGN.md)
- [DATABASE_MIGRATION_PLAN.md](./DATABASE_MIGRATION_PLAN.md)
- [DATABASE_TEST_PLAN.md](./DATABASE_TEST_PLAN.md)
- [DATABASE_DESIGN_REVIEW_REPORT.md](./DATABASE_DESIGN_REVIEW_REPORT.md)

### Requirements, decisions, design và backend sources

- SRS: [SRS_HOKHANHLINH.docx](../../SRS_HOKHANHLINH.docx), phiên bản 1.0, §§4–7, 9–12.
- T003: [SMART Goals](../requirements/T003_SMART_Goals.md), [User Stories](../requirements/T003_User_Stories.md), [Product Backlog](../requirements/T003_Product_Backlog.md), [Acceptance Criteria](../requirements/T003_Acceptance_Criteria.md), [Traceability Matrix](../requirements/T003_Traceability_Matrix.md), [Open Decisions](../requirements/T003_Open_Decisions.md).
- ODT/CP và review: [SRS_v1.1_CHANGE_PROPOSAL.md](../requirements/SRS_v1.1_CHANGE_PROPOSAL.md), [CP_REVIEW_REPORT.md](../requirements/CP_REVIEW_REPORT.md), [FR09_CATEGORY_VISIBILITY_REVIEW.md](../requirements/FR09_CATEGORY_VISIBILITY_REVIEW.md), [ODT08_FR01_REVIEW.md](../requirements/ODT08_FR01_REVIEW.md), [PROJECT_DATA_READINESS.md](../requirements/PROJECT_DATA_READINESS.md), [FINAL_REQUIREMENTS_REVIEW.md](../requirements/FINAL_REQUIREMENTS_REVIEW.md).
- Existing design: [DATABASE_DESIGN.md](../design/DATABASE_DESIGN.md), [API_SPECIFICATION.md](../design/API_SPECIFICATION.md), [BACKEND_ARCHITECTURE.md](../design/BACKEND_ARCHITECTURE.md), [DESIGN_REVIEW_REPORT.md](../design/DESIGN_REVIEW_REPORT.md).
- Backend: [README.md](../../backend/README.md), [POSTGRESQL_SETUP_REPORT.md](../../backend/POSTGRESQL_SETUP_REPORT.md), [BACKEND_PHASE_1_REPORT.md](../development/BACKEND_PHASE_1_REPORT.md).
- Governance: [AGENTS.md](../../AGENTS.md), [PROJECT_KNOWLEDGE_MAP.md](../ai-workflow/PROJECT_KNOWLEDGE_MAP.md).

Tổng cộng 30 tài liệu/nguồn đã đọc. Không tìm thấy file `docs/development/BACKEND_PHASE_1_5_REPORT.md`; Phase 1.5 report hiện có dưới [POSTGRESQL_SETUP_REPORT.md](../../backend/POSTGRESQL_SETUP_REPORT.md). Report này ghi rõ application role vẫn `NOLOGIN`, password chưa được thiết lập, và Spring DataSource/Hibernate/Health API qua dev profile **chưa được xác minh**.

## C. Entity đã review

Đề xuất hiện có **15 bảng lõi + 1 bảng conditional**:

1. Identity: `users`, `email_change_verifications`.
2. Catalog: `categories`, `menu_items`.
3. Ingredient/allergen: `menu_item_ingredient_sets`, `menu_item_ingredients`, `menu_item_allergens`.
4. Dine-in: `dining_tables`.
5. Cart: `carts`, `cart_items`, `cart_merge_operations`.
6. Order: `orders`, `order_items`, `order_status_history`, `order_internal_notes`.
7. Conditional: `payments` chỉ sau CP-04 approval.

### Identity/account

- Một role hiện hành lưu trong `users.role` với CHECK là phù hợp với SRS ba role; không cần bảng `roles`.
- `account_status` `ACTIVE/LOCKED`, password hash, canonical email và role allowlist được nêu. CUSTOMER không được cập nhật role/status; service/API phải enforce.
- Email verification table là một implementation proposal hợp lý cho ODT-12, nhưng provider/TTL/rate-limit/retention chưa chốt và không được hiểu là yêu cầu xác minh email khi đăng ký nếu SRS chưa nói vậy.
- Profile phone format chưa có quy tắc riêng; không áp dụng quy tắc phone Takeaway ngầm định cho profile.

### Menu/category và ingredient/allergen

- Dish code unique; price zero allowed/negative rejected; unit nullable; serving size không được tự tạo.
- `is_visible` tách khỏi `is_available` theo ODT-06; món hidden không public/orderable; không hard-delete món.
- Category visibility bị block bởi FR-09/CP-07. `categories.code` còn chưa có giá trị seed; SRS §11 có field code/status.
- `spicy_level` có trong SRS §5.3/§11 nhưng không có trong schema Phase 2A, nên AI theo mức cay chưa được bảo đảm bằng dữ liệu DB.
- Mô hình ingredient/allergen hiện là các dòng theo từng version/set (1:N), không phải many-to-many qua master catalog. Đây là lựa chọn có thể phù hợp khi chưa có taxonomy, nhưng free-text/alias có thể làm match “nguyên liệu cần tránh” thiếu nhất quán.
- Versioned set có verified actor/time và current version, nhưng chưa biểu đạt rõ “đã review đầy đủ và không có allergen” khác “chưa cung cấp allergen”.

### Cart

- Guest cart nằm localStorage đúng ODT-01; DB chỉ lưu account cart và merge operation.
- Quantity `>0`, không lưu giá trong cart, giá revalidation ở backend.
- `cart_merge_operations` unique key/hash/transaction phù hợp cho retry, nhưng phải xử lý race khi hai merge cùng key đồng thời.
- API_SPECIFICATION yêu cầu cart `version` cho quote/expectedCartVersion; Data Dictionary của Phase 2A không có cột `carts.version` (dù bản draft DB cũ có). Đây là sai khác trực tiếp giữa schema proposal và API contract.
- `orders` có order idempotency key/hash, nhưng test plan chưa có order-level duplicate, same key/different payload, expired quote retry hoặc concurrency tests.

### Order, payment, audit

- `order_items` giữ name/code/unit/price/quantity/line total snapshot; đơn cũ không phụ thuộc giá/tên hiện tại.
- `order_status_history` có old/new state, actor/time/reason; cancellation metadata được lưu trong history, không cần xóa order.
- FK `orders.dining_table_id` giữ reference nhưng order không có `table_code_snapshot`; nếu mã bàn có thể đổi, lịch sử không giữ chính xác mã hiển thị tại thời điểm đặt.
- ERD vẽ `ORDERS ||--|{ ORDER_ITEMS` (mỗi order phải có ít nhất 1 item); FK và constraint hiện tại không enforce minimum child count. Đây phải là transaction/service invariant, không phải DB constraint được tuyên bố.
- Payment có `method/status/verified_by/verified_at` và UNIQUE order, đủ tối giản cho một lần UNPAID→PAID nếu CP-04 được duyệt. Không cần payment-history table khi không có nhiều attempts/reversals; nếu phát sinh yêu cầu đó thì review lại. `order_internal_notes` đúng là tách riêng, không phải refund workflow.
- `created_at/updated_at` hiện có; `created_by/updated_by` không có trên catalog/account CRUD. SRS bắt buộc actor/time cho status changes và ingredient verification, không bắt buộc global CRUD audit; không cần thêm audit table toàn cục trong MVP.

## D. Các vấn đề phát hiện theo severity

| ID | Severity | Finding | Tác động / xử lý đề xuất |
|---|---|---|---|
| BLK-01 | BLOCKER | Category visibility A/B và hidden-category checkout chưa được owner chốt; FR-09 hiện hành có ẩn danh mục. | Không freeze status/filter/order policy. Owner chọn A/B, cập nhật CP/SRS/T003 trước implementation. |
| BLK-02 | BLOCKER | CP-04 vẫn PENDING APPROVAL dù ODT-04 được ghi RESOLVED; SRS §4.2 loại payment online. | Không đưa payments vào baseline hoặc bật API/QR cho đến khi CP được duyệt và §4.2 được hòa giải. |
| BLK-03 | BLOCKER | CP-06 chưa approved; CP_REVIEW_REPORT đánh giá NEEDS REVISION, trong khi phạm vi tạo món/category và 38/8 seed có xung đột nguồn. | Sửa CP và xác nhận menu scope; không coi DEC/TAC là phê duyệt CP. |
| CRIT-01 | CRITICAL | Ingredient/allergen set có thể thành VERIFIED dù danh sách rỗng/không chứng minh completeness; absence of allergen rows có thể bị hiểu nhầm là “không có allergen”. | Chốt ý nghĩa verification. Không cho AI suy ra an toàn từ tập rỗng/thiếu; thêm explicit completeness/known-none semantics hoặc tách trạng thái ingredient/allergen. |
| HIGH-01 | HIGH | API quote/optimistic concurrency phụ thuộc `carts.version`, nhưng Data Dictionary/ERD/constraints không định nghĩa cột này. | Thêm version/counter vào các tài liệu schema hoặc sửa API contract; phải thống nhất trước migration. |
| HIGH-02 | HIGH | Order idempotency có key/hash nhưng hành vi retry/query và test coverage chưa tương xứng API spec. | Bổ sung tests same key/same body, same key/different body, retry sau quote expiry, concurrent requests và transaction rollback. |
| HIGH-03 | HIGH | SRS §5.3/§11 yêu cầu mức cay; schema bỏ `spicy_level` vì domain chưa rõ. | Requirement gap cho AI filter. Owner định nghĩa domain/source hoặc chính thức hoãn tính năng và đồng bộ yêu cầu; không tự tạo values. |
| MED-01 | MEDIUM | SRS §11 có category code nhưng Data Dictionary cho nullable; ERD ghi UK mà không thể hiện nullable/partial unique. | Chốt code policy, blank validation và seed values; harmonize ERD/dictionary/constraints. |
| MED-02 | MEDIUM | Order tham chiếu table ID nhưng không snapshot `table_code`; code có thể thay đổi. | Snapshot code hoặc quy định bất biến code sau khi có order; tránh ảnh hưởng lịch sử. |
| MED-03 | MEDIUM | ERD thể hiện order bắt buộc có ít nhất 1 item nhưng DB không enforce cardinality tối thiểu. | Diễn giải là app invariant và test transaction; sửa cardinality/comment trong lần cập nhật được phép. |
| MED-04 | MEDIUM | Seed idempotency nói không ghi đè nhưng chưa chốt stable category IDs/lookup semantics; DB-06 chủ yếu test validator, chưa chứng minh loader chạy hai lần. | Dùng immutable Flyway seed, stable IDs hoặc canonical category lookup, conflict compare và test re-run. |
| MED-05 | MEDIUM | Migration plan nói Phase 1.5 “chỉ thiết lập PostgreSQL kết nối”, dễ hiểu là kết nối Spring đã verified; POSTGRESQL_SETUP_REPORT nói app DB connection NOT RUN. | Sửa câu ở bản cập nhật tài liệu tương lai thành DB/role/bootstrap được cấu hình nhưng application connection chưa xác minh. Không tự sửa tài liệu nguồn trong task này. |
| MED-06 | MEDIUM | Ingredient/allergen names là text per set; không có canonical catalog/alias. | Có thể giữ để đơn giản, nhưng cần chuẩn hóa/controlled labels; nếu cần synonym matching, thiết kế master/junction sau khi taxonomy có căn cứ. |
| MED-07 | MEDIUM | History dựa `changed_at`; không có per-order sequence và không ràng buộc DB rằng current status bằng history cuối. | Service transaction/locking phải đồng bộ; cân nhắc sequence nếu cần thứ tự xác định khi timestamp trùng. |
| LOW-01 | LOW | Một số proposed indexes có thể dư (child FK prefix, current verified lookup, table code partial, merge query) và chưa có workload evidence. | Giữ PK/unique; thêm indexes khác sau EXPLAIN trên test data, không tạo sẵn toàn bộ proposal. |
| LOW-02 | LOW | Không có `created_by/updated_by` cho catalog CRUD. | Không bắt buộc theo SRS hiện tại; không thêm global audit framework. Nếu owner cần truy ai đổi giá/ẩn món, thêm actor có scope rõ. |

## E. Mâu thuẫn giữa nguồn/tài liệu

| Vấn đề | Tài liệu A | Tài liệu B | Mức độ | Đề xuất |
|---|---|---|---|---|
| Visibility danh mục | SRS FR-09 và §11 có ẩn/status | T003/DEC-01, CP-07 và FR09 review nói semantics món con chưa chốt | BLOCKER | Chọn A/B; đồng bộ requirement trước schema. |
| Payment | T003 `ODT-04`/DEC-05 ghi CASH/VietQR thủ công đã xác nhận | SRS §4.2 loại payment online; CP-04 còn pending | BLOCKER | Không đồng nhất ODT resolution với CP approval. Chờ owner duyệt và sửa SRS. |
| Menu scope | T003 DEC-01/TAC-02 nói 38/8 là seed và có thể mở rộng | CP-06 pending/NEEDS REVISION và các hướng dẫn phạm vi trước đây xung đột | BLOCKER | Xác nhận source decision có hiệu lực; sửa CP-06. |
| Cart concurrency | API spec trả `cart.version`, yêu cầu `expectedCartVersion` và signed quote | Phase2A dictionary không khai báo `carts.version` | HIGH | Thêm field vào schema docs hoặc đổi API contract có chủ đích. |
| Allergy verification | TAC-16 yêu cầu dữ liệu thiếu/unverified không được dùng | DB model một verified status, không mô tả completeness/verified-empty | CRITICAL | Xác định “verified complete” vs unknown; fail safe. |
| Spicy level | SRS §5.3/§11 có mức cay | Phase2A dictionary nói không đưa `spicy_level` vào baseline | HIGH | Owner chốt domain/data hoặc hoãn requirement chính thức. |
| Phase 1.5 DB evidence | `DATABASE_MIGRATION_PLAN.md` nói đã thiết lập PostgreSQL kết nối | [POSTGRESQL_SETUP_REPORT.md] ghi `DataSource/Hibernate/Health API NOT RUN`, role NOLOGIN | MEDIUM | Sửa wording khi được phép; không tuyên bố app connection pass. |
| Category code | SRS §11 liệt kê code, seed không có category codes | ERD đánh dấu UK; dictionary cho NULL/partial unique | MEDIUM | Owner xác nhận có code; cập nhật ba tài liệu schema thống nhất. |
| Entity relationship | ERD nói mỗi order có ít nhất một item | Data constraints chỉ FK; không kiểm tra minimum child count | MEDIUM | Ghi rõ service invariant, không mô tả như DB-enforced. |
| Home/other CP cross-reference | CP-12, CP-08/11 còn cần chỉnh theo CP review | T003/DB report ghi CP pending tổng quát | MEDIUM | Owner pack tách CP status; đồng bộ sau duyệt, không ảnh hưởng SQL trực tiếp. |

## F. Kiểm tra ERD

- Entity chính và FK phần lớn khớp phạm vi.
- `ORDERS ||--|{ ORDER_ITEMS` gây hiểu nhầm DB bảo đảm tối thiểu một child; cần đổi cardinality diagram hoặc chú thích application invariant.
- ERD quan hệ `USERS → MENU_ITEM_INGREDIENT_SETS` gộp submitter/verifier thành một edge; dictionary có `submitted_by` và `verified_by` là hai FK riêng. Nên vẽ hai quan hệ có tên riêng.
- `CATEGORIES.code UK` không thể hiện nullable/partial unique như dictionary/constraints.
- Một số cột được lược trong ERD là acceptable nếu ghi rõ ERD summary; `line_no` đã được thêm vào order items, nhưng cần giữ các composite key thể hiện chính xác.
- `PAYMENTS` được tách diagram và conditional rõ; không được nhập vào baseline trước CP-04 approval.

## G. Kiểm tra Data Dictionary

- Entity/cột cốt lõi có giải thích và nullability phần lớn rõ; snapshot fields phù hợp FR-07/BR-06.
- Bổ sung `carts.version` hoặc bỏ version trong API draft.
- `spicy_level` thiếu so với SRS; serving size không có do dữ liệu chưa được xác nhận, điều này đúng.
- Category code nullability cần quyết định; code null không tương thích nếu coi SRS §11 là trường bắt buộc.
- Verification status cần completeness semantics; set rỗng phải không thể biểu thị “an toàn” mặc định.
- Chốt default/no-default cho `account_status`, `email verification status`, UUID và timestamps; service hay DB chịu trách nhiệm phải nhất quán.
- Data dictionary hiện khai báo `email` UNIQUE canonical; constraints cần chỉ rõ duy nhất một phương án: canonical + CHECK + UNIQUE, tránh index trùng hoặc chỉ functional unique không khớp ERD.

## H. Kiểm tra Constraints và Indexes

- Giá `NUMERIC(19,0)`/quantity positive/FK RESTRICT/order field-shape và status enums phù hợp; logic role/state/future time phải enforce ở service.
- Bổ sung category `name/code` nonblank; xác định policy canonical email một cách duy nhất.
- Không thể CHECK aggregate order total bằng tổng children nếu không trigger; service transaction/integration test phù hợp MVP.
- `order_status_history` actor/time/required reason tốt; cần sequence/locking và kiểm tra record mới nhất khớp `orders.order_status`.
- Đánh giá indexes theo query thực tế. Các unique index do constraint tạo không cần lặp lại; index theo FK child hoặc `is_current + verified` có thể thừa do composite/partial unique index đã hỗ trợ.
- Không chạy `EXPLAIN` trong audit vì không kết nối DB; đây là đề xuất cho phase implementation.

## I. Kiểm tra Seed Data

**PASS đối chiếu nội dung:** đọc SRS docx §9 và so sánh manifest từng row bằng script read-only:

- 8 category names, 38 dish codes duy nhất.
- Mọi tên và giá demo khớp SRS; category counts 4/5/4/6/4/5/5/5.
- Không có “Lẩu cá chua cay”.
- 5 món lẩu dùng “Nồi”; các unit khác là TBD, không điền vào seed.
- Giá là giá mẫu demo, không coi là giá thương mại; không suy ra serving size/số người.

**Idempotency:** tài liệu có hướng không overwrite Admin changes và fail khi code collision mismatch, nhưng cần chốt cách tạo/lookup ID category ổn định và thực thi migration hai lần trong test. Không dùng `COUNT(*)=38` sau khi Admin được phép thêm item. Cần phân biệt `seed baseline validator` với toàn bộ menu vận hành.

## J. Kiểm tra Migration Plan

- Thứ tự identity → catalog/ingredient/table → cart → order → seed → payment conditional hợp lý ở mức khái niệm.
- Không có SQL/migration thật; V-numbers là placeholder, đúng với phase.
- Backfill/backup/forward-fix safeguards đầy đủ ở mức planning.
- **Tài liệu sai factual wording:** migration plan ghi Phase 1.5 chỉ thiết lập PostgreSQL connection. [POSTGRESQL_SETUP_REPORT.md](../../backend/POSTGRESQL_SETUP_REPORT.md) ghi database/role đã tạo và cấu hình, nhưng application role vẫn NOLOGIN; Spring DataSource/Hibernate/Health qua dev profile chưa chạy. Đề nghị sửa ở lần cập nhật được phép; audit không sửa tài liệu Phase 2A cũ.
- Category visibility conditional chưa có dòng migration riêng; khi owner chọn A, migration cần được lập rõ trước freeze.
- Không triển khai Flyway/dependency hoặc kiểm tra `flyway_schema_history` trong audit.

## K. Kiểm tra Database Test Plan

- Có positive/negative/boundary, role, transaction, snapshot, delete, timezone, seed, payment/category blocked cases.
- Thiếu order idempotency replay/different payload/concurrency tests dù database/API draft thiết kế key/hash.
- DB-06 phải chạy loader/migration thực tế hai lần trên DB disposable, không chỉ gọi validator.
- Thiếu test verified-empty/partial allergen list không bị xử lý như “known safe”.
- Thiếu cross-check `cart.version`/stale quote và duplicate concurrent cart merge.
- Payment test đúng trạng thái BLOCKED cho tới CP-04 approval; category tests đúng BLOCKED tới owner A/B.
- Không chạy database tests/build; test plan là draft, không phải evidence PASS.

## L. Owner Decisions

Các lựa chọn nghiệp vụ được trình bày trong [OWNER_DECISION_PACK.md](./OWNER_DECISION_PACK.md):

- OD-01 category visibility A/B và tác động món con.
- OD-02 category code có bắt buộc, format và người tạo.
- OD-03 spicy-level domain/source hoặc chính thức hoãn.
- OD-04 nội dung mà ADMIN xác nhận khi verify ingredients/allergens, nhất là unknown vs explicitly none.

Các ví dụ category code trong decision pack chỉ minh họa, không phải dữ liệu seed chính thức.

## M. Approval Required

- **CP-04:** PENDING APPROVAL; CP_REVIEW phân loại NEEDS OWNER DECISION. ODT-04 RESOLVED không làm CP-04 approved.
- **CP-06:** CP proposal “Chờ phê duyệt”; CP_REVIEW mới nhất NEEDS REVISION. Cần làm rõ seed vs hard cap, admin create scope và ranh giới CP-07.
- **CP-07:** Chờ owner confirmation về category visibility.
- CP-08/11/12 được CP_REVIEW đánh giá NEEDS REVISION; CP-01/02/03/05/10/09 được đề xuất/recommended nhưng vẫn PENDING trong proposal. Không có CP nào được audit đánh dấu approved.

## N. Risks

1. **Allergy safety:** verified-empty/partial data có thể dẫn tới ngầm định sai rằng món không có allergen. Đây là rủi ro CRITICAL; fail-safe semantics là điều kiện trước AI allergy implementation.
2. **Scope drift:** category/payment/menu scope chưa được duyệt; schema có thể phải thay nếu quyết định đổi.
3. **Order history:** mutable table code và thiếu sequence rõ có thể làm giảm tính chính xác của audit/historical display.
4. **Idempotency:** thiếu tests concurrency/order retry có nguy cơ tạo duplicate hoặc trả conflict sai.
5. **Seed:** sai category mapping hoặc rerun logic có thể làm seed duplicate/overwrite. Exact manifest pass nhưng loader chưa được thực thi.
6. **Data readiness:** bàn, bank/QR, ingredients/allergens, unit/portion chưa có; không thay bằng dữ liệu giả.
7. **Approval governance:** T003/CP chưa thành baseline; Phase 1.5 report cho biết app DB connection chưa verified. Không dựa vào migration plan’s inaccurate shorthand để kết luận runtime readiness.

## O. Acceptance Checklist

| Tiêu chí audit | Trạng thái | Bằng chứng/điều kiện |
|---|---|---|
| Đã đọc đủ 8 Database Phase 2A docs | PASS | Đã review toàn bộ file trong docs/database |
| Đã đọc SRS v1.0, 6 tài liệu T003, ODT/CP/review và Backend reports | PASS | Danh sách ở §B; Phase 1.5 report nằm ở backend path |
| Đã kiểm tra 15 core + 1 conditional entities | PASS | §C |
| CUSTOMER không tự sửa role/account status | PASS at design level | Role stored on user; authorization must be implemented/tested server-side |
| Món hidden không đặt; không hard-delete dish history | PASS at design level | `is_visible`, `is_available`, FK RESTRICT; implementation NOT RUN |
| OrderItem snapshot có name/code/unit/price/qty/line total | PASS at design level | Data Dictionary; code test NOT RUN |
| Cancellation actor/time/reason and paid-cancel behavior represented | PASS with CP gate | History/internal note; payment only conditional |
| Category A/B decision resolved | BLOCKED | Owner decision pending |
| CP-04 approved | BLOCKED | Still pending; no payment baseline |
| CP-06 scope approved | BLOCKED | Needs revision; pending |
| Allergy verified completeness unambiguous | FAIL | CRIT-01 unresolved |
| Seed compared with SRS §9 | PASS | 38 exact records and 8 categories validated read-only |
| Seed loader idempotency executed | NOT RUN | No SQL/migration by phase restriction |
| ERD/dictionary/constraints fully consistent | FAIL | Cart version, category code nullability, cardinality/dual FK clarity |
| Database/build/tests executed | NOT RUN | Documentation-only audit; no DB access or code tests |

## P. Kết luận

**NOT READY FOR IMPLEMENTATION.**

Không có code, SQL, entity, config, PostgreSQL access, migration hoặc test execution trong Phase 2A.1. Thiết kế có nền tảng tốt (UUID, single role check, exact VND, order snapshots/history, guest cart client-side, conditional payments), nhưng không thể kết luận READY khi còn ba blocker scope/approval và một CRITICAL allergy completeness issue. Cần xử lý các câu hỏi trong [OWNER_DECISION_PACK.md](./OWNER_DECISION_PACK.md), đồng bộ quyết định vào SRS/CP/T003/API/DB docs, rồi mới review lại design approval.

**Không đánh dấu Phase 2A.1 hoặc T003 hoàn thành; không nghiệm thu thay chủ dự án.**
