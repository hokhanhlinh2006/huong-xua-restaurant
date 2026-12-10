# HƯƠNG XƯA – Database Test Plan đề xuất

**Trạng thái:** Kế hoạch cho phase triển khai sau; không chạy test hoặc thay đổi DB trong Phase 2A. Tests tích hợp phải dùng PostgreSQL test database riêng, disposable và tách khỏi `huong_xua` dev.

**Cơ sở:** SRS v1.0, T003 Acceptance Criteria TAC-02–TAC-16 (draft), [ERD](./ERD.md), [constraints](./DATABASE_CONSTRAINTS_AND_INDEXES.md). CP-dependent criteria không được báo PASS trước approval.

## 1. Môi trường và phương pháp

- Unit tests: JUnit 5 cho validators, state policy, price/quantity calculations, data normalization và repository-independent rules.
- DB integration tests: PostgreSQL 17 qua cấu hình test cô lập (dedicated disposable instance/database). `@DataJpaTest`/`@SpringBootTest` khi phù hợp; schema setup/migrations phải chính là migration đang review.
- Không dùng dữ liệu customer thật, không kết nối production. Không chạy test destructive trên database dev.
- Seed test đọc manifest SRS; test fixture ngoài manifest phải được ghi nhãn TEST, không được lẫn seed demo.
- Dùng `Clock` cố định cho pickup future/timezone tests; kiểm tra instant round-trip với `TIMESTAMPTZ`.

## 2. Cases

| ID | Phạm vi / setup | Hành động | Kết quả mong đợi | Truy nguyên |
|---|---|---|---|---|
| DB-01 | DB trống, migrate từ đầu | Apply migration sequence | Tất cả migration thành công, constraints/FKs đúng, không có business data giả | NFR-02; migration plan |
| DB-02 | users | Insert email hợp lệ; insert duplicate email với case/space khác | Canonicalization/unique policy ngăn duplicate; invalid role/status bị CHECK reject | FR-05, BR-12 |
| DB-03 | user email verification | Token pending/expired/consumed; token hash trùng | Token thô không lưu; token lặp bị unique reject; chưa verify không đổi email; email conflict transaction rollback | TAC-06.6–8 |
| DB-04 | menu item | Giá 0, giá âm, code trùng, category không tồn tại | Giá 0 chấp nhận; giá âm/code trùng/FK sai bị từ chối | BR-03; TAC-14.9–10 |
| DB-05 | Seed manifest | Nạp seed đã duyệt và đối chiếu từng record | Đúng 8 category names/38 dish codes, đúng category/name/price; không có món thêm/đổi hoặc “Lẩu cá chua cay”; unit lẩu = Nồi, các unit khác null nếu chưa có nguồn | SRS §9, AC-01; TAC-02.1 |
| DB-06 | Seed rerun/conflict | Re-run validator với seed sẵn có; tạo conflict cùng code nhưng sai name/price | Exact seed không ghi đè; sai record fail rõ, không báo thành công-shaped | Seed design |
| DB-07 | Category deletion | Xóa category đang có món; xóa category rỗng | Có món thì FK RESTRICT; category rỗng chỉ cho xóa nếu DEC-01 được duyệt | TAC-14.8; CP-06 gate |
| DB-08 | Dish visibility/availability | Hide dish; unavailable dish; thử tạo order từ mỗi trạng thái | Hidden không public/orderable; unavailable không orderable. Category-hidden cases BLOCKED đến khi A/B được duyệt | ODT-06; TAC-02.7/TAC-07.4 |
| DB-09 | Ingredient version | STAFF tạo set; ADMIN verify; tạo version mới sau khi verified | New version UNVERIFIED/current; prior verified version preserved but not current; chỉ current+verified đủ điều kiện AI | FR-13/BR-10; TAC-16 |
| DB-10 | Ingredient authorization | CUSTOMER/STAFF thử verify; ADMIN verify | Chỉ ADMIN được verify; actor/time required. App-level authorization test bổ sung ngoài constraint | TAC-16.2/6 |
| DB-11 | Account cart | Tạo hai cart cho customer; quantity 0/âm; duplicate item row | Unique customer ngăn cart thứ hai; quantity <=0 bị CHECK reject; cùng dish một row/cart | FR-06; TAC-04 |
| DB-12 | Merge idempotency | Cùng customer/guest ID, cùng payload retry; cùng key payload khác | Retry không cộng quantity lần hai; khác payload trả conflict; merge + operation atomic | ODT-01; TAC-05.1–3 |
| DB-13 | Order field shape | DINE_IN thiếu/đủ table; TAKEAWAY thiếu/có recipient fields; sai phone format | CHECK reject shape sai; valid shape lưu; phone/time rules test thêm ở service | BR-07; TAC-08/09 |
| DB-14 | Order atomicity | Inject lỗi sau khi insert order nhưng trước order items/history | Transaction rollback toàn bộ; không có order thiếu item/history | NFR-02; TAC-07.8 |
| DB-15 | Price and snapshots | Tạo order rồi đổi menu name/price/unit | `order_items` snapshot vẫn giữ tên/mã/unit/price/quantity/line total ban đầu; order total bằng tổng line | BR-05/06; TAC-07.3/TAC-11.5 |
| DB-16 | Order constraints | Quantity 0/negative/fraction, price <0, line total sai, order total âm | Invalid rows bị reject; zero VND allowed; aggregate order total consistency validated transactionally | BR-03; TAC-07.5 |
| DB-17 | Status history | Tạo order; ghi transition hợp lệ; hủy theo từng trạng thái/role | Initial PENDING row có actor/time; history append-only; reason yêu cầu theo ODT; illegal transition/role bị service reject | FR-15; TAC-12 |
| DB-18 | Retention/delete | Delete menu item/user/table/order sau khi references tồn tại | FK RESTRICT; history/snapshot không bị cascade mất | BR-06/11; ODT-06 |
| DB-19 | Dine-in availability | Table active/inactive và table code thực | Chỉ mã cấu hình hợp lệ/active dùng tạo đơn; không test seat availability/reservation | ODT-02; TAC-08 |
| DB-20 | Timezone | Lưu pickup instant, đọc với session timezone khác; validate tương lai với Asia/Ho_Chi_Minh | Instant không đổi; API hiển thị đúng 24h local time; quá khứ bị service reject | ODT-03/09; TAC-09 |
| DB-21 | Payment | Chỉ sau CP-04 approval: tạo UNPAID, staff/admin xác nhận, customer không xác nhận | Một payment/order; actor/time required khi PAID; hủy order không đổi PAID; không có refund state | CP-04/ODT-04/05; TAC-10 (BLOCKED until approved) |
| DB-22 | Category visibility | A/B behavior theo quyết định owner | Chỉ chạy sau khi quyết định semantics và sửa SRS/CP; trước đó test BLOCKED, không chọn phương án thay owner | FR-09; CP-07 |
| DB-23 | Password persistence | Đăng ký user bằng password test; đọc bản ghi DB và application logs | Chỉ password hash được lưu; raw password không xuất hiện trong DB/log; test dùng secret giả lập, không in giá trị | NFR-01/08; FR-05 |

## 3. Exit criteria

- Tất cả DB constraints/migrations được test trên PostgreSQL 17 riêng.
- DB-05/06 exact manifest pass; no fictitious data.
- Không có test được đổi expected để làm xanh; mọi failure có log/repro và triage.
- DB-21/22 ghi `BLOCKED` cho tới khi owner approval chính thức và tài liệu nguồn được đồng bộ.
- Báo PASS/FAIL/BLOCKED/NOT RUN tách biệt; không tuyên bố test Phase 2A đã chạy.

