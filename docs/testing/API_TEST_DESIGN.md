# HƯƠNG XƯA – API Test Design

**Trạng thái:** Draft; kiểm thử chưa chạy vì chưa có Backend/API/database.  
**Mục tiêu:** Bộ test API trọng yếu cho Postman/JUnit; không tạo hàng trăm test case.  
**Nguồn:** SRS v1.0, T003/TAC, ODT-01–ODT-12. Category visibility và VietQR có test điều kiện theo quyết định owner/CP.

## 1. Scope và strategy

### In scope

- Authentication/session, role/ownership và profile.
- Catalog/menu, dish visibility/availability, ingredient verification.
- Guest cart merge idempotent và account cart.
- Dine-in/Takeaway validation; price quote/re-confirmation; order snapshots.
- State transition/cancellation/history.
- Manual payment confirmation và dữ liệu audit.
- AI grounding, unverified ingredients và provider fallback.

### Out of scope

- Payment gateway, auto reconciliation, refund workflow, delivery, reservation, inventory, supplier, persistent AI conversation.
- Category visibility test chỉ thực thi sau khi owner chọn A/B; hai nhánh dưới đây là test draft, chưa là acceptance baseline.

### Layers

- **JUnit unit:** validators, transition matrix, price quote and idempotency policy, ingredient version policy, AI output filtering.
- **Spring integration/API:** controller + security + service + PostgreSQL transaction/constraints.
- **Postman:** contract, role matrix, validation, negative and regression collection.
- **Playwright:** browser integration for CSRF/session, cart merge UI, checkout re-confirm, STAFF/ADMIN workflows.

Use seeded menu baseline from SRS v1.0 read-only for reference (38 dishes/8 categories). Create isolated synthetic users/orders in a test schema; never mutate production seed. Reset fixtures between cases. Freeze test `Clock` for pickup-time boundary tests. Mask/hard-code no real credentials.

## 2. Test accounts/data

| Fixture | Test role/state | Purpose |
|---|---|---|
| `customer-active-A` | CUSTOMER, ACTIVE | Order owner, cart, profile |
| `customer-active-B` | CUSTOMER, ACTIVE | Cross-account/ownership checks |
| `staff-active` | STAFF, ACTIVE | Order operations/ingredient input/payment confirm |
| `admin-active` | ADMIN, ACTIVE | Admin operations/ingredient verification |
| `staff-locked` | STAFF, LOCKED | Session and API rejection |
| Menu fixture | Exact SRS seed for baseline; synthetic test records only in isolated test DB | Hidden/available/price/version tests |
| Table fixture | Explicit test-only configured table IDs | Dine-in validation; not treated as restaurant data |
| Ingredient fixture | One verified version and one unverified/changed version, labels clearly synthetic | AI safety/filtering |

Never use an invented table list, bank account, QR or ingredient dataset in a production/demo environment. Category fixtures are also isolated and must not imply a chosen owner policy.

## 3. Prioritized API test cases

| ID | Priority | Scenario / request | Expected result |
|---|---|---|---|
| AUTH-01 | P1 | Public register with valid email/password/name; omit role/status | `201`; role CUSTOMER and ACTIVE assigned by server; response contains no hash. |
| AUTH-02 | P1 | Register duplicate normalized email or malformed email | `409` duplicate / `400` format; no second account. |
| AUTH-03 | P1 | Anonymous or locked STAFF calls protected endpoint | `401` anonymous; locked session invalidated or `403`; no data change. |
| AUTH-04 | P1 | CUSTOMER PATCH profile with `role` or `accountStatus` fields | Reject unknown/forbidden fields; stored role/status unchanged. |
| AUTH-05 | P1 | CUSTOMER requests email change but uses invalid/expired token | Email remains unchanged; token cannot be replayed. |
| ROLE-01 | P1 | CUSTOMER calls ADMIN menu/staff/ingredient verification APIs directly | `403`; server-side check independent of hidden UI. |
| MENU-01 | P1 | Public menu baseline from seed | Exactly 38 seed items in 8 categories; codes/names/demo prices match SRS source. |
| MENU-02 | P1 | Public GET for hidden dish; attempt to order it | Hidden item not exposed as orderable; order rejected; no order rows. |
| MENU-03 | P2 | Item visible but unavailable | Public response indicates unavailable; checkout is rejected. |
| CAT-A-01 | Conditional | **Only if Option A approved:** hide category with items | Public category and member dishes absent; direct lookup/order rejected; internal ADMIN/STAFF view retains data. |
| CAT-A-02 | Conditional | **Only if Option A approved:** re-show category while one dish remains hidden | Category appears; individually hidden dish stays hidden; old order snapshots unchanged. |
| CAT-B-01 | Conditional | **Only if Option B approved:** attempt category visibility endpoint | Endpoint absent/not supported; category CRUD behavior matches approved B; dish hide/show remains active. |
| ING-01 | P1 | STAFF updates ingredient/allergen set with expected current version | Saved as unverified; ingredient version increments; no `verifiedBy` accepted from request. |
| ING-02 | P1 | ADMIN verifies current version | Verification actor/time recorded from session/server; version matches current. |
| ING-03 | P1 | Change ingredient set after verification | Version increments; old verification remains audit-only; AI query excludes it as current evidence. |
| CART-01 | P1 | Merge guest cart containing distinct and duplicate dish IDs | One account-cart row per dish; duplicate quantity summed; unique rows retained; no order created. |
| CART-02 | P1 | Retry merge with same guest cart ID and same payload | No quantity added twice; returns current merged cart/result. |
| CART-03 | P1 | Re-login/retry after successful merge | Same guest cart ID remains idempotent; no repeated increment. |
| CART-04 | P1 | Reuse merge key with different normalized payload | `409 IDEMPOTENCY_KEY_REUSED`; no partial cart mutation. |
| CART-05 | P1 | Concurrent duplicate merge requests | Exactly one merge effect; unique constraint/transaction prevents double increment. |
| CART-06 | P2 | Guest cart contains hidden/unavailable dish | Response identifies conflict; line is not silently discarded; order remains blocked for that item. |
| ORDER-01 | P1 | Anonymous POST `/orders` | `401`; no order/payment/history records. |
| ORDER-02 | P1 | Dine-in with configured test table vs unknown table | Valid table accepted; unknown/missing table rejected; no availability/reservation inference. |
| ORDER-03 | P1 | Takeaway valid name/phone/time | Valid normalized VN phone and future pickup accepted; stored time round-trips correctly in Asia/Ho_Chi_Minh. |
| ORDER-04 | P1 | Takeaway phone boundaries | Accept 10 digits with prefixes 03/05/07/08/09 (including allowed input separators); reject 9/11 digits, other prefix, letters. |
| ORDER-05 | P1 | Pickup at past/equal-to-now versus `now + 1 minute` under frozen Clock | Past/equal rejected; future accepted; opening-hours/lead-time rules are not invented. |
| ORDER-06 | P1 | Price changes after quote issued | `409 PRICE_CHANGED`, new quote/current data returned, no order; after customer review/new quote/new idempotency key, order uses current DB price. |
| ORDER-07 | P1 | Client tampers with totals or sends stale menu price | Client price ignored; server computes from DB or rejects stale quote. |
| ORDER-08 | P1 | Failure while persisting one order item/payment/history | Whole transaction rolls back; no orphan order/item/payment. |
| ORDER-09 | P1 | Retry same order creation key/body, including after the original quote expires | Exactly one order; retry returns same order before quote-expiry validation; no duplicate history or payment if CP-04 is approved. |
| ORDER-10 | P1 | CUSTOMER B reads CUSTOMER A's order ID | No data disclosed (`404` or policy-approved `403`); no note/customer PII leakage. |
| ORDER-11 | P1 | Reuse order idempotency key with a different normalized payload | `409 IDEMPOTENCY_KEY_REUSED`; no second order or partial changes. |
| ORDER-12 | P1 | No configured Dine-in tables are available | `GET /tables` returns an empty list; checkout does not invent a table or create an order without a valid selected table. |
| STATE-01 | P1 | Valid PENDING→CONFIRMED→PREPARING→READY→COMPLETED transitions | Each accepted transition appends history with actor/time. |
| STATE-02 | P1 | Skip/backward transition or update with stale version | `409 STATE_CONFLICT`; status/history unchanged. |
| CANCEL-01 | P1 | Owner CUSTOMER cancels own PENDING without reason | Cancelled; actor/time saved; no reason required. |
| CANCEL-02 | P1 | CUSTOMER cancels another owner’s or later-state order | Rejected; no state change. |
| CANCEL-03 | P1 | STAFF/ADMIN cancel CONFIRMED/PREPARING/READY without reason, then with reason | First rejected; second succeeds; reason and actor/time saved. |
| CANCEL-04 | P1 | Attempt cancel COMPLETED/CANCELLED | Rejected; no duplicate cancellation history. |
| PAY-01 | P1 / gated | CUSTOMER attempts payment confirmation; STAFF/ADMIN confirms after checking | Customer `403`; authorized manual confirmation `UNPAID→PAID`, actor/time recorded. Run only if CP-04 approved. |
| PAY-02 | P1 / gated | Confirm without verification, repeat confirmation, concurrent confirmations | Reject insufficient confirmation; single successful transition; repeat/concurrent conflict; no refund status. |
| PAY-03 | P1 / gated | Cancel order already PAID | Order becomes CANCELLED; payment remains PAID; no refund workflow/status or customer-visible internal note. |
| AI-01 | P1 | LLM returns unknown/hidden dish ID or incorrect price | Backend drops invalid item and constructs name/price only from DB; never presents it as valid. |
| AI-02 | P1 | Ask about allergen when data absent/unverified/stale | No safety guarantee; warning and advise asking staff; unverified data excluded as verified evidence. |
| AI-03 | P1 | LLM timeout/quota/provider error | Controlled fallback/error; menu/cart/order remain usable. |

## 4. Boundary, authorization and integrity matrix

- **Quantity:** 0, negative, fractional, missing, maximum accepted business limit (TBD if no limit is set); reject invalid without overflow.
- **Price:** 0 accepted per BR-03; negative rejected; large amount checked against `BIGINT`/API range.
- **Phone:** 10 digits with accepted prefixes; whitespace/hyphens; wrong length/prefix; Unicode/letters; normalization.
- **Time:** just past, equal to frozen now, future, DST/offset round-trip (Vietnam has no seasonal DST rule assumed by this workflow), malformed offset.
- **Roles:** PUBLIC/CUSTOMER/STAFF/ADMIN on each admin/staff/customer endpoint; ownership checked separately from role.
- **History:** after item price/name edits or hiding, previous `order_items` snapshot and order history remain unchanged.
- **Transactions:** inject persistence failure between order/item/payment/history writes; assert full rollback.
- **Idempotency:** same key/same body, same key/different body, new key after explicit price confirmation, concurrent duplicate requests.
- **Secrets/PII:** response/log checks for password hash, session cookie, verification token, bank config, internal note and unverified allergens.

## 5. Exit criteria

- P1 cases have implementation-linked test IDs and are executed at least once before MVP demo.
- No Critical/High authorization, price, order integrity, payment audit or allergy-safety failures remain unresolved.
- Conditional category/payment tests are marked `Blocked` until owner approvals; blocked is not PASS.
- Test result records environment, seed version, request/response evidence with PII/secrets masked.
- Postman collection and JUnit results trace to US/PBI/TAC; Playwright covers end-to-end UI flows separately.
