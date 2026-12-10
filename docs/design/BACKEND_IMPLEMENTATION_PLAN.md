# HƯƠNG XƯA – Backend Implementation Plan

**Trạng thái:** Kế hoạch đề xuất; chưa triển khai code.  
**Khung dự án:** 10 tuần/150 giờ theo T003; Backend chính dự kiến W3–W4, tích hợp/AI W7, QA W8–W10.  
**Gate:** Bắt đầu code sau khi chủ dự án duyệt thiết kế. Các phase có quyết định pending không được triển khai vượt qua gate đó.

## Tổng quan dependency

```text
Design approval
  └─ Phase 1 Foundation
      └─ Phase 2 Auth/Profile
          └─ Phase 3 Catalog/Ingredient ─┐
              └─ Phase 4 Cart             ├─ Phase 5 Order
                                          ├─ Phase 6 Payment (CP-04 approval + bank config)
                                          └─ Phase 7 AI (verified menu data)
                                                └─ Phase 8 Regression/QA
```

Test được viết trong mỗi phase, không đợi Phase 8 mới bắt đầu.

## Phase 1 – Spring Boot, PostgreSQL và nền tảng

- **Mục tiêu:** Ứng dụng monolith chạy local, cấu hình môi trường tách secret, kết nối PostgreSQL và có lỗi API thống nhất.
- **Công việc:** Spring Boot + Gradle skeleton; package modular; profile local/test; Flyway migrations; health check; Problem Details global handler; logging/correlation ID; CORS/session/CSRF foundation.
- **Dependencies:** Design baseline được duyệt; PostgreSQL local/test instance được cấp.
- **Deliverables:** Runnable app; migration baseline rỗng/cấu hình; health endpoint; example environment template không có credential.
- **Acceptance:** Health trả đúng; DB connectivity lỗi được báo rõ; secret không nằm trong source/log; CORS allowlist và CSRF có test.
- **Tests:** JUnit context/migration; API health positive/DB unavailable; error response shape; config secret scan.
- **Khung lịch:** W3, sau khi duyệt thiết kế.

## Phase 2 – User, Authentication, Authorization và Profile

- **Mục tiêu:** Ba role, session login và profile allowlist an toàn.
- **Công việc:** User schema/repository/service; password encoder; register/login/logout/current principal; session/CSRF; role guards; ownership helper; CUSTOMER profile; STAFF management; email change verification nếu provider đã được chọn.
- **Dependencies:** Phase 1; owner approval cho email verification delivery/onboarding STAFF nếu cần.
- **Deliverables:** Auth/Profile API; migration users/email verification; Postman auth/role collection; JUnit role tests.
- **Acceptance:** Role mặc định CUSTOMER; CUSTOMER không sửa role/status; ADMIN quản lý STAFF; locked account không dùng protected API; password hash only; CUSTOMER order ownership policy sẵn.
- **Tests:** AUTH-01–05, ROLE-01; duplicate email; session expiry/logout; direct API authorization.
- **Khung lịch:** W3–W4.

## Phase 3 – Category, Dish, Ingredient và seed

- **Mục tiêu:** Menu API dùng PostgreSQL; ingredient editing/verification theo version.
- **Công việc:** Category/menu entities and APIs; public filtering; dish hide/show và availability tách biệt; ingredient/allergen set CRUD; ingredient versioning; ADMIN verification; seed validator từ SRS mục 9.
- **Dependencies:** Phase 2; 38/8 item manifest chính thức; **owner phải chốt category visibility A/B trước khi code status filter/endpoint**. Thống nhất menu add/create scope theo DEC-01.
- **Deliverables:** Catalog APIs; migrations; seed verification evidence; ingredient verification audit; tests.
- **Acceptance:** Đúng 38 món/8 danh mục ban đầu và codes/names/demo prices; không tự thêm/xóa/đổi; món hidden không được public/orderable; ingredients edit làm cũ unverified; chỉ ADMIN xác minh.
- **Tests:** MENU-01–03, ING-01–03; CAT-A hoặc CAT-B cases chỉ sau owner decision.
- **Khung lịch:** W4. Nếu category decision trễ, chỉ triển khai phần menu/ingredient độc lập đã được duyệt; không ngầm chọn phương án.

## Phase 4 – Account Cart và Guest Cart Merge

- **Mục tiêu:** Account cart bền vững và merge guest cart một lần an toàn.
- **Công việc:** Cart/cart item models; `GET/PUT/DELETE /me/cart`; stable guestCartId; request hashing; unique idempotency key; transaction/upsert; current-price/status response; preserve unavailable conflict lines.
- **Dependencies:** Phase 2/3; API contract review.
- **Deliverables:** Cart APIs, schema and Postman cases; frontend integration contract; conflict response.
- **Acceptance:** Same dish quantities sum once; unique items retained; repeated login/retry no duplicate; same key/different body rejected; merge never creates order.
- **Tests:** CART-01–06; concurrent duplicate test with PostgreSQL.
- **Khung lịch:** W4–W5.

## Phase 5 – Order, snapshots, status history, Dine-in và Takeaway

- **Mục tiêu:** Đặt món end-to-end có transaction, đúng giá, loại nhận và transition rules.
- **Công việc:** Order/order item/history schema; quote token service; idempotent order create; snapshot name/code/price; Dine-in table lookup; Takeaway name/phone/time normalization; customer/staff order views; cancel/status state machine; internal notes. Không tạo Payment record/method trong phase này trừ khi CP-04 đã được duyệt và contract tương ứng được chốt.
- **Dependencies:** Phase 2–4; danh sách bàn thật trước integration; category rule trước order filtering nếu category A.
- **Deliverables:** Order APIs; transaction tests; state matrix tests; no orphan-data evidence.
- **Acceptance:** Login bắt buộc; Dine-in code hợp lệ; Takeaway fields valid/future; price re-confirmation required; total from DB; order snapshot stable; cancellation rules and audit; transaction all-or-nothing.
- **Tests:** ORDER-01–10, STATE-01/02, CANCEL-01–04.
- **Khung lịch:** W5–W6.

## Phase 6 – Payment và manual verification

- **Mục tiêu:** CASH/VietQR manual state transition, không tích hợp gateway.
- **Công việc:** Nếu CP-04 được duyệt: Payment record với method/status/verified actor/time; STAFF/ADMIN confirmation endpoint; race-safe UNPAID→PAID; payment instructions config; notes internal; no refund operation. Nếu chưa duyệt, phase giữ Blocked và không đưa Payment vào order flow.
- **Dependencies:** Phase 2/5; **CP-04 owner approval to reconcile SRS §4.2**; bank/QR official config trước VietQR integration.
- **Deliverables:** Payment API/DB; confirmation audit; payment role tests; config docs.
- **Acceptance:** Initial UNPAID; only authorized staff/admin confirm after manual check; customer cannot set PAID; paid cancellation keeps PAID; no gateway/auto-confirm/refund workflow; no fake QR.
- **Tests:** PAY-01–03; endpoint remains gated/Blocked until CP-04 approved.
- **Khung lịch:** W6–W7.

## Phase 7 – AI Food Assistant integration

- **Mục tiêu:** Recommendation grounded to current PostgreSQL menu and verified ingredient version.
- **Công việc:** LLM provider adapter; bounded prompt/context; query visible/available menu; query only current verified ingredients; response schema validation; DB re-resolve dish ID/name/price; timeout/quota fallback; PII-safe logs.
- **Dependencies:** Phase 3/5; provider/key config; verified ingredients dataset before real allergy integration; category visibility for public filtering if A.
- **Deliverables:** Recommendation API; mock/provider tests; safety evaluation cases; fallback.
- **Acceptance:** No invented dishes/prices; no unverified allergen guarantee; response never executes transaction; AI failure does not block menu/cart/order.
- **Tests:** AI-01–03; verify unknown IDs, stale/unverified ingredients, budgets and provider errors.
- **Khung lịch:** W7.

## Phase 8 – Unit, integration, API regression và release evidence

- **Mục tiêu:** Chứng minh core Must Have flows trước demo; theo dõi defects.
- **Công việc:** JUnit unit/integration suite; Postman collection; transaction/concurrency tests; API auth matrix; regression; defect triage; result/bug/regression artifacts.
- **Dependencies:** Incremental code from Phases 1–7; unresolved owner decisions reflected as Blocked, not Pass.
- **Deliverables:** Test Plan/Test Cases/Test Result/Bug Report/Regression Summary; release checklist.
- **Acceptance:** P1 API cases executed; no unresolved Critical/High security/data-integrity/allergy-safety defect; blocked CP-dependent tests identified; no fake data in demo.
- **Tests:** `API_TEST_DESIGN.md` full selected cases; regression after fixes.
- **Khung lịch:** W8–W10; Must Have first, Should/Could only if capacity remains.

## 10-week control

- Phase weeks are planning windows, not effort commitments; total effort cap 150 hours and velocity unknown.
- Log actual hours/risks weekly. If Must Have estimate exceeds capacity, owner changes scope/date; do not silently drop acceptance criteria.
- Do not begin gated functionality before the corresponding decision; continue only independent work (foundation, auth, generic menu model) after design approval.
- Category visibility, CP-04 payment interpretation, featured-menu interpretation under FR-01/CP-12, data readiness and email provider are tracked as explicit dependencies; ODT-08 tagline itself is confirmed.
- No source code, database, migrations or API are created by this plan document.
