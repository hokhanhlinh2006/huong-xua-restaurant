# HƯƠNG XƯA – Kế hoạch Database Migration

**Trạng thái:** Chỉ là kế hoạch; chưa tạo hoặc chạy migration. Migrations chỉ bắt đầu sau design approval. Không kết nối/ghi PostgreSQL trong Phase 2A.

## 1. Công cụ và quy tắc phát hành

- Đề xuất Flyway trong Backend Gradle sau khi được duyệt; dependency/configuration chưa được thêm ở phase này.
- Mỗi migration là versioned, immutable sau khi áp dụng ở môi trường dùng chung. Sửa sai bằng migration mới, không sửa file đã chạy.
- PostgreSQL transaction dùng mặc định khi migration hỗ trợ; mỗi migration nhỏ, schema và seed tách riêng.
- Không chạy migration lên production hoặc database có dữ liệu chưa backup. Development reset chỉ khi database đích được xác nhận disposable và owner cho phép.
- Không tạo user/role/password DB trong SQL migration. Credential và DB bootstrap thuộc vận hành môi trường, ngoài migration nghiệp vụ.
- Không `DROP`, `TRUNCATE`, cascade-delete transactional data trong rollout/rollback tự động.

## 2. Thứ tự migration dự kiến

| Thứ tự đề xuất | Phạm vi | Dependency / gate |
|---|---|---|
| V1 | `users`, email change verification, constraints/indexes | Cần chốt account/email verification contract; không tạo default admin |
| V2 | `categories`, `menu_items`, các business keys và catalog indexes | Chờ category code policy; category visibility A/B chưa được áp dụng |
| V3 | `menu_item_ingredient_sets`, ingredient/allergen rows, `dining_tables` | Chưa nạp bàn/ingredient thật; set versioned và verification audit |
| V4 | `carts`, `cart_items`, `cart_merge_operations` | Guest cart remains client-side; API idempotency contract được duyệt |
| V5 | `orders`, `order_items`, status history, internal notes | Chốt order code/idempotency; Dine-in/Takeaway field checks; transactional flow |
| V6 | Seed category + dish manifest | Chỉ sau khi schema được duyệt; category codes chưa có; không ghi đè admin data |
| V7 (conditional) | `payments` và indexes | Chỉ sau CP-04 owner approval, giải quyết mâu thuẫn SRS §4.2 và thống nhất method/status |

Version thực tế, file name, schema name và migration ownership cần theo repository/Gradle convention sau khi được duyệt. Bảng trên không phải lịch chạy được.

## 3. Backfill/compatibility

Hiện Phase 1.5 chỉ thiết lập PostgreSQL kết nối, chưa có schema nghiệp vụ theo hồ sơ dự án. Trước khi migrations được phép tạo, cần kiểm tra database đích và `flyway_schema_history` (nếu tồn tại) để tránh trùng/ghi đè. Không giả định schema rỗng chỉ vì Phase 1 không tạo bảng nghiệp vụ.

Nếu có schema/dữ liệu từ thử nghiệm:

1. Export backup và kiểm tra restore trên database tách biệt.
2. So sánh object/constraints/data với migration dự kiến.
3. Viết migration backfill/rename rõ ràng, có precondition và postcondition; không áp dụng baseline giả.
4. Chạy trên bản sao disposable, kiểm tra row counts, FK, seed manifest, query và rollback/recovery.
5. Chỉ chuyển môi trường sau phê duyệt và có backup/maintenance plan.

## 4. Rollback và recovery

- Không thiết kế rollback destructive tự động. Với schema đã dùng có dữ liệu, ưu tiên forward-fix migration.
- Nếu migration thất bại trong transaction, kiểm tra Flyway state/DB object trước retry; không xóa `flyway_schema_history` tùy tiện.
- Với migration có data change: backup trước, ghi pre/post-check và giữ đủ thông tin để đối chiếu. Restore chỉ vào instance đúng môi trường sau xác nhận.
- Migration seed bất biến; không dùng rerun để áp giá/name mới lên menu đã được ADMIN chỉnh. Giá/menu thay đổi về sau phải qua nghiệp vụ hoặc migration được duyệt có chủ đích.
- Có thể dùng `CREATE INDEX CONCURRENTLY` ở production khi cần giảm lock, nhưng PostgreSQL không cho chạy trong transaction block; dataset MVP nhỏ nên quyết định từng index, không thêm sẵn.

## 5. Migration quality gates

- Review SQL và thứ tự dependency; PK/FK/unique/check đúng [constraints plan](./DATABASE_CONSTRAINTS_AND_INDEXES.md).
- Test migration từ database rỗng và từ trạng thái liền trước; schema validate sau apply.
- Seed validator khớp đúng 8 category names/38 dish codes và toàn bộ tên/giá SRS; không category code/unit giả.
- Test thực tế PostgreSQL 17 trên DB test riêng; không dùng H2 thay cho kiểm thử constraint/locking đặc thù PostgreSQL.
- Có backup/restore evidence trước rollout môi trường có dữ liệu; không chạy trên production trong Phase 2A.

