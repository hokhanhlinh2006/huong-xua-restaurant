# HƯƠNG XƯA – Báo cáo review Thiết kế Database Phase 2A

**Trạng thái:** Review bản thiết kế draft; **READY WITH CONDITIONS FOR OWNER REVIEW**, chưa sẵn sàng làm schema baseline/migration. Không có PostgreSQL/schema/migration/code nào được thay đổi trong task này.

## 1. Phạm vi và nguồn đã đối chiếu

- SRS v1.0: entity concept §11, order flow/status §5, FR-01–15, BR-01–12, seed menu §9, OPEN-01–06.
- T003: User Stories, Product Backlog, Acceptance Criteria/TAC, Traceability Matrix, Open Decisions/ODT.
- Change Proposal CP-01–12 và CP review; category visibility review/data-readiness report.
- Draft database/API/backend design and implementation/test plans.
- Workspace đã được xác định không phải Git repository; không cần Git diff cho tài liệu mới.
- Theo phạm vi Phase 2A, không đọc/ghi thêm database, không chạy migration, không sửa application code. HealthController được giữ nguyên.

## 2. Điểm nhất quán trong thiết kế

1. Dùng PostgreSQL, UUID nội bộ, khóa business riêng; VND dùng kiểu số exact, không floating point.
2. Seed manifest giữ nguyên 8 category names/38 dish codes, tên và giá của SRS §9; 38/8 là initial seed theo nội dung T003/direct owner context, không làm hard cap. Không có “Lẩu cá chua cay”; đơn vị lẩu “Nồi”; không tự tạo unit/portion khác.
3. Mô hình hóa CUSTOMER/STAFF/ADMIN; role không do customer cập nhật. Guest cart client-side, account cart persistent, merge có unique key/hash và transaction.
4. Order có type DINE_IN/TAKEAWAY, snapshot, trạng thái/histories, owner FK, internal notes và delete restrictions. Chi tiết giá/quantity được bảo vệ ở DB và service.
5. Version hóa ingredient/allergen để giữ audit và làm cho dữ liệu mới mất verified status; AI chỉ được dùng version hiện hành đã verify.
6. Không tạo AI conversation, inventory, supplier, delivery, reservation, bank credentials, refund workflow hoặc schema nghiệp vụ ngoài MVP.
7. Test plan bao phủ positive/negative/boundary, permissions, transaction, history, seed integrity và các gate pending.

## 3. Mâu thuẫn/điểm cần xử lý trước khi đóng schema

| ID | Mức độ | Vấn đề / nguồn | Tác động schema | Xử lý đề xuất / trạng thái |
|---|---|---|---|---|
| R-01 | HIGH | Category visibility: SRS FR-09 và §11 có status; T003/CP-07 và review ghi A/B cùng hành vi category ẩn còn pending | `categories.status`, query public, availability của món con, order acceptance, indexes/tests | Chưa thêm status/filter vào baseline. Owner chọn A/B và chốt cascading behavior; sau đó đồng bộ SRS/CP/API/TAC. |
| R-02 | HIGH | Payment: CP-04 pending; SRS §4.2 loại payment online; ODT/T003 đề xuất CASH/VietQR thủ công | Có/không có `payments`, method/status vocabulary, order API, payment tests | `payments` chỉ conditional. Owner duyệt/không duyệt CP-04 và cách hiểu thanh toán thủ công; không tạo bảng/API trước quyết định. |
| R-03 | HIGH | Menu/category CRUD: T003/DEC-01 nói thêm/sửa, CP-06 pending; nội dung SRS/seed cũ và hướng dẫn ban đầu từng giới hạn 38/8 | Category code/unique policy, seed, delete semantics, APIs | Dùng 38/8 đúng làm seed nhưng không hard cap theo direct owner context. Giữ xung đột được ghi nhận; cần phê duyệt CP-06/SRS update trước triển khai CRUD phạm vi mới. |
| R-04 | MEDIUM | Category codes: SRS §11 liệt kê code, manifest §9 chỉ có dish codes | `categories.code` NOT NULL có thể làm seed blocked | Thiết kế code nullable/unique khi có chỉ là phương án tránh bịa dữ liệu; owner cung cấp mã hoặc xác nhận policy. |
| R-05 | MEDIUM | `spicy_level`: SRS §11 nêu field nhưng không có miền giá trị/seed; AI yêu cầu mức cay | Kiểu/check/default và AI filter | Không đưa vào core baseline; owner/BA định nghĩa scale, source và nullable semantics trước khi thêm. |
| R-06 | MEDIUM | Email verification, order code/idempotency: chi tiết kỹ thuật trong draft chứ chưa được SRS chuẩn hóa | Bảng verification, unique idempotency, code generator, expiry | Mô tả là đề xuất; chốt API contract, TTL/provider, order-code format và conflict behavior trước khi migrate. |
| R-07 | MEDIUM | Payment terms: T003 dùng CASH/VietQR, các bản mô tả có BANK_TRANSFER | Enum/check/analytics/API | Chưa chọn vocabulary. Nếu CP-04 được duyệt, owner chốt “method” so với “channel” trước schema. |

### Thay đổi so với draft database design trước

- Draft cũ lưu ingredient/allergen rows hiện hành và một record verification theo `ingredient_version`; bản đề xuất mới dùng immutable/versioned ingredient sets để có thể truy ngược nội dung đã được verify. Đây là cải tiến thiết kế cần review, không phải requirement đã duyệt.
- Draft cũ `BIGINT` cho VND; bản này đề xuất `NUMERIC(19,0)` theo yêu cầu phân tích NUMERIC/DECIMAL và đảm bảo exact whole-VND. Cần xác nhận mapping Spring/JPA (`BigDecimal`) và API integer semantics.
- Draft cũ có `categories.status` dù A/B pending; bản này loại status khỏi baseline, chỉ thêm sau quyết định.
- Seed thiết kế mới đánh dấu category codes và non-lẩu units là thiếu thay vì tự tạo.

## 4. Open Decisions/Data gates cần owner xác nhận

1. Category visibility A/B; nếu A: status values, món con của category ẩn, Staff/Admin view và order validation.
2. CP-04 payment: có đưa thanh toán thủ công vào MVP không; CASH/VietQR/BANK_TRANSFER vocabulary; cấu hình QR; không được diễn giải thành gateway.
3. CP-06/DEC-01: 38/8 là seed chứ không hard cap; phạm vi create/edit/delete category; confirm category empty deletion and dish no-hard-delete.
4. Category business code có bắt buộc và cung cấp 8 mã hay không.
5. Spicy level domain và nguồn dữ liệu (cần cho AI).
6. Order code format; API idempotency semantics; email verification provider/TTL/rate-limit.
7. Mã bàn thực tế, non-lẩu units/portion, ingredient/allergen verified data. Các giá trị này không được bịa.

## 5. Danh sách tài liệu Phase 2A

| Tài liệu | Nội dung |
|---|---|
| [DATABASE_DESIGN.md](./DATABASE_DESIGN.md) | Nguyên tắc, bảng, scope, gates và kế hoạch tổng thể |
| [ERD.md](./ERD.md) | Mermaid ERD lõi và payment conditional |
| [DATABASE_DATA_DICTIONARY.md](./DATABASE_DATA_DICTIONARY.md) | Cột/kiểu/nullability/mục đích đề xuất |
| [DATABASE_CONSTRAINTS_AND_INDEXES.md](./DATABASE_CONSTRAINTS_AND_INDEXES.md) | PK/FK/unique/check/index và service-level rules |
| [DATABASE_SEED_DATA_DESIGN.md](./DATABASE_SEED_DATA_DESIGN.md) | Exact 8/38 manifest và integrity strategy |
| [DATABASE_MIGRATION_PLAN.md](./DATABASE_MIGRATION_PLAN.md) | Flyway order, backup, recovery và gates; không có SQL |
| [DATABASE_TEST_PLAN.md](./DATABASE_TEST_PLAN.md) | DB test cases, traceability, blocked tests |
| [DATABASE_DESIGN_REVIEW_REPORT.md](./DATABASE_DESIGN_REVIEW_REPORT.md) | Findings, conflicts, conditions và kết luận |

## 6. Kiểm tra nhất quán nội bộ

- Bảng lõi trong ERD, dictionary và constraints: users, email verification, categories, menu, ingredient sets/rows, dining tables, carts/merge, orders/items/history/internal notes.
- Payment có mặt trong ERD/dictionary/index plan/test plan chỉ với nhãn **conditional**; không phải baseline khi CP-04 pending.
- `category.status` không được biểu diễn thành trạng thái đã chốt; category visibility cases ở test plan là BLOCKED.
- Giá VND dùng thống nhất `NUMERIC(19,0)` trong design/dictionary/constraints; seed biểu diễn số VND nguyên.
- Timestamp dùng `TIMESTAMPTZ`; order fields, snapshot, status history và index names có trong các tài liệu liên quan.
- Seed table count kiểm đếm: 8 category, 38 dish; nhóm 4/5/4/6/4/5/5/5 = 38.
- Không có migration SQL, entity/repository/controller, schema apply, DB test run hoặc thay đổi Health API trong Phase 2A.

## 7. Điều kiện để chuyển sang implementation

- Owner review/phê duyệt thiết kế DB và quyết định R-01–R-07 ảnh hưởng trực tiếp tới baseline.
- Đồng bộ các quyết định đã chọn vào SRS/Change Proposal/API/Acceptance Criteria; không coi draft T003 hoặc CP pending là source đã duyệt.
- Chốt missing business data cần cho seed/integration; giữ giá demo được gắn nhãn.
- Sau phê duyệt mới tạo migration/entity/tests; chạy PostgreSQL tests trên database riêng.
- Kết luận Phase 2A hiện tại: **READY WITH CONDITIONS for owner review; NOT APPROVED for implementation**. Không đánh dấu Phase 2A/T003 hoàn thành và không tự nghiệm thu thay owner.

