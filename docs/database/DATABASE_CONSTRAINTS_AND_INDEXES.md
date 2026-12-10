# HƯƠNG XƯA – Constraints và Indexes đề xuất

**Trạng thái:** Draft; chưa triển khai SQL. Dùng tên constraint/index thống nhất khi thiết kế migration sau khi duyệt. `payments` và category visibility còn conditional/pending.

## 1. Primary/unique keys

| Bảng | Constraint / index đề xuất | Lý do |
|---|---|---|
| `users` | PK `id`; UNIQUE `email` | Email canonical, không trùng |
| `email_change_verifications` | PK `id`; UNIQUE `token_hash` | Token hash không tái sử dụng |
| `categories` | PK `id`; UNIQUE partial `code` WHERE code IS NOT NULL; UNIQUE index `lower(btrim(name))` | Code tùy chọn tới khi mã seed được cung cấp; tên normalized không trùng |
| `menu_items` | PK `id`; UNIQUE `code` | Mã món duy nhất theo SRS |
| `menu_item_ingredient_sets` | PK `id`; UNIQUE `(menu_item_id, version_no)`; UNIQUE partial `(menu_item_id) WHERE is_current` | Version tăng đơn điệu; tối đa một set hiện hành/món |
| `menu_item_ingredients` | PK `(ingredient_set_id,line_no)`; unique `(ingredient_set_id, lower(btrim(ingredient_name)))` | Không lặp ingredient trong cùng version |
| `menu_item_allergens` | PK `(ingredient_set_id,line_no)`; unique `(ingredient_set_id, lower(btrim(allergen_name)))` | Không lặp allergen trong cùng version |
| `dining_tables` | PK `id`; UNIQUE `table_code` | Mã bàn duy nhất |
| `carts` | PK `id`; UNIQUE `customer_id` | Tối đa một account cart/customer |
| `cart_items` | PK `(cart_id,menu_item_id)` | Một dòng/món/cart |
| `cart_merge_operations` | PK `id`; UNIQUE `(customer_id,guest_cart_id)` | Chống merge trùng |
| `orders` | PK `id`; UNIQUE `order_code`; UNIQUE partial `(customer_id,idempotency_key)` WHERE key IS NOT NULL | Mã đơn và đề xuất chống tạo đơn trùng |
| `order_items` | PK `id`; UNIQUE `(order_id,line_no)` | Dòng snapshot ổn định trong đơn |
| `order_status_history` | PK `id` | Nhiều lần transition; không unique status |
| `order_internal_notes` | PK `id` | Nhiều ghi chú nội bộ/đơn |
| `payments` | PK `id`; UNIQUE `order_id` | Chỉ conditional; 0..1 payment/order |

Email normalization và lower-case index là hai cách bảo vệ trùng lặp; nếu chọn lưu canonical lowercase, nên dùng UNIQUE trực tiếp sau khi có CHECK `email = lower(btrim(email))`. Tránh tạo cả hai index trùng nhau. `categories.code` còn phụ thuộc quyết định có mã seed hay không.

## 2. CHECK constraints

| Bảng | Constraint logic |
|---|---|
| `users` | `role IN ('CUSTOMER','STAFF','ADMIN')`; `account_status IN ('ACTIVE','LOCKED')`; email đã trim/lowercase |
| `email_change_verifications` | status thuộc PENDING/CONSUMED/REVOKED/EXPIRED; consumed timestamp chỉ có khi CONSUMED; expires_at > created_at |
| `menu_items` | `price_vnd >= 0`; code/name không blank; visibility/availability booleans NOT NULL |
| `menu_item_ingredient_sets` | `version_no > 0`; status VERIFIED iff verified_by và verified_at đều NOT NULL; UNVERIFIED thì cả hai NULL |
| Ingredient/allergen rows | line_no > 0; label trim không rỗng |
| `cart_items` | `quantity > 0` |
| `orders` | order type DINE_IN/TAKEAWAY; status PENDING/CONFIRMED/PREPARING/READY/COMPLETED/CANCELLED; total >= 0; key/hash cùng null hoặc cùng có |
| `orders` – type fields | DINE_IN: dining_table_id NOT NULL, takeaway fields NULL. TAKEAWAY: dining_table_id NULL, recipient name/phone/pickup_at NOT NULL; phone normalized 10 chữ số, match `^0(3|5|7|8|9)[0-9]{8}$` |
| `order_items` | quantity > 0; unit price/line total >= 0; line total = unit price × quantity |
| `order_status_history` | `from_status IS NULL` chỉ với initial PENDING; hủy ngoài PENDING cần `reason` không rỗng; actor/time luôn NOT NULL |
| `order_internal_notes` | note sau trim không rỗng |
| `payments` | Chỉ conditional: method/status nằm trong tập được owner duyệt; PAID iff verifier/time đều có; không cho trạng thái refund |

Không đặt CHECK dựa trên `CURRENT_TIMESTAMP` cho pickup future; kết quả không ổn định và không thể biểu đạt validation đúng thời điểm request. Kiểm tra tương lai bằng Backend `Clock`. Không dùng CHECK liên bảng để chứng minh user role, bàn active, trạng thái món/category hoặc quyền actor; đó là domain/service authorization trong transaction. Order total bằng tổng các order item cũng cần service/integration assertion vì CHECK thông thường không thể aggregate child rows.

**Trạng thái order:** SRS §5.2 nêu luồng PENDING → CONFIRMED → PREPARING → READY → COMPLETED và CANCELLED; ODT/T003 đề xuất quy tắc hủy chi tiết. CHECK chỉ giới hạn tập giá trị; transition graph/role/reason phải enforce trong service với optimistic locking hoặc row lock. Bất kỳ chỉnh sửa status trực tiếp qua SQL ngoài migration/admin có kiểm soát đều không được phép.

## 3. Foreign keys và delete policy

- Mọi FK nghiệp vụ đặt `ON DELETE RESTRICT` (hoặc `NO ACTION`) để bảo toàn order/history/verified data; không `CASCADE` xóa order, menu item, user hoặc table.
- Khi xóa cart, có thể xóa cart items bằng cascade chỉ khi chính sách account cart được duyệt và không ảnh hưởng order (order items không tham chiếu cart). Khuyến nghị giữ FK restrict và xóa cart items chủ động trong service để đơn giản audit.
- Category delete chỉ cho phép khi không có menu item tham chiếu (RESTRICT), theo đề xuất DEC-01; CP-06 pending.
- Soft lock user, deactivate table, hide dish thay cho delete khi có dữ liệu lịch sử.
- Không có FK role-aware; chỉ service layer đảm bảo submitter là STAFF/ADMIN theo thao tác và verifier/confirming actor là ADMIN hoặc STAFF theo quyết định.

## 4. Indexes phục vụ truy vấn

| Index đề xuất | Query/ghi chú |
|---|---|
| `ix_email_change_user_created` on `(user_id, created_at DESC)` | Tra cứu verification gần nhất của user; có thể bổ sung partial status PENDING khi TTL/cleanup được chốt |
| `ix_menu_items_public_category_name` on `(category_id, name)` WHERE `is_visible` | Danh sách món public theo category; không loại món unavailable nếu UI cần hiển thị hết món |
| `ix_ingredient_sets_current_verified` on `(menu_item_id)` WHERE `is_current AND verification_status='VERIFIED'` | AI/chi tiết chỉ truy vấn set hiện hành đã verify |
| `ix_ingredient_rows_set` và `ix_allergen_rows_set` on `(ingredient_set_id)` | Đọc child rows theo version (PK đã bắt đầu bằng set_id; thêm riêng chỉ khi planner chứng minh cần) |
| `ix_dining_tables_active_code` on `(table_code)` WHERE `is_active` | Danh sách mã bàn còn dùng; số lượng dự kiến nhỏ nên đo trước khi thêm nếu unique index đã đủ |
| `ix_cart_items_menu_item` on `(menu_item_id)` | Kiểm tra FK/dependency khi menu item bị quản lý |
| `ix_merge_customer_processed` on `(customer_id, processed_at DESC)` | Lịch sử/tra cứu merge; unique key đã hỗ trợ lookup theo customer+guest id |
| `ix_orders_customer_created` on `(customer_id, created_at DESC)` | Customer order list |
| `ix_orders_staff_status_created` on `(order_status, created_at)` | Staff queue; kiểm tra query plan với dữ liệu demo |
| `ix_orders_table_created` on `(dining_table_id, created_at DESC)` | Tra cứu order theo bàn khi vận hành cần |
| `ix_order_items_menu_item` on `(menu_item_id)` | FK/dependency audit; order load theo PK `order_id` |
| `ix_order_history_order_changed` on `(order_id, changed_at)` | Timeline status |
| `ix_internal_notes_order_created` on `(order_id, created_at)` | Ghi chú nội bộ theo order |
| Conditional `ix_payments_status_created` | Chỉ khi payment được duyệt và có query workload phù hợp |

Không thêm index trùng với PK/UNIQUE (PostgreSQL tự tạo unique index). Với chỉ 38 seed items, không bật `pg_trgm`, full-text hoặc extension search trước khi đo NFR-03 và có yêu cầu. Xác nhận từng index bằng `EXPLAIN (ANALYZE, BUFFERS)` trên test data; không tối ưu dựa trên suy đoán.

## 5. Ràng buộc chưa được phép chốt

- `categories.status` và cách category ẩn ảnh hưởng đến public menu/checkout: chờ owner chọn A/B.
- Giá trị `spicy_level`, mã category, mã bàn thực tế, `order_code` format, payment vocabulary, email token TTL.
- Business validation có liên quan actor role, ownership, active table/menu item và tổng đơn phải kiểm tra tại service/database transaction; không thể thay bằng constraint đơn lẻ.
