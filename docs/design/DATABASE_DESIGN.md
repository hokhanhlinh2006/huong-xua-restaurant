# HƯƠNG XƯA – Database Design

**Trạng thái:** Design draft – chờ chủ dự án duyệt; chưa phải schema/migration đã triển khai.  
**Nguồn:** SRS v1.0; T003/ODT-01–ODT-12; CP còn `PENDING APPROVAL`; [FR09_CATEGORY_VISIBILITY_REVIEW.md](../requirements/FR09_CATEGORY_VISIBILITY_REVIEW.md) và [PROJECT_DATA_READINESS.md](../requirements/PROJECT_DATA_READINESS.md).  
**Công nghệ:** PostgreSQL. Không tạo database hay migration trong nhiệm vụ này.

## 1. Mục tiêu và nguyên tắc

- Mô hình dữ liệu tối giản cho MVP chạy một backend monolith.
- Dùng `UUID` cho khóa nội bộ; mã món, mã bàn, mã đơn là business key riêng.
- Giá VND dùng số nguyên `BIGINT`, không dùng floating point. Giá trong SRS là giá demo, chưa phải giá thương mại.
- Thời gian lưu `TIMESTAMPTZ` (UTC instant); hiển thị và validate thời gian Takeaway theo `Asia/Ho_Chi_Minh`.
- Dữ liệu menu đã dùng trong order được bảo toàn bằng snapshot; không hard-delete món.
- Foreign key dùng `ON DELETE RESTRICT` cho dữ liệu lịch sử và quan hệ nghiệp vụ.
- Role là một giá trị trên user vì mỗi tài khoản có đúng một role hiện hành trong nghiệp vụ này; CUSTOMER không tự sửa role/status.
- Không tạo bảng AI conversation vì MVP không yêu cầu lưu lịch sử chat. Context gửi LLM chỉ gồm dữ liệu cần thiết, lấy từ PostgreSQL.
- Không tạo riêng role table, refresh-token table hoặc payment-verification table khi chưa cần quan hệ phức tạp; các trường audit nằm ở aggregate tương ứng.

## 2. ERD tổng thể

```mermaid
erDiagram
    USERS ||--o{ EMAIL_CHANGE_VERIFICATIONS : requests
    USERS ||--o{ INGREDIENT_VERIFICATIONS : verifies
    USERS ||--o{ CARTS : owns
    CARTS ||--o{ CART_ITEMS : contains
    USERS ||--o{ CART_MERGE_OPERATIONS : merges
    CATEGORIES ||--o{ MENU_ITEMS : classifies
    MENU_ITEMS ||--o{ DISH_INGREDIENTS : has
    MENU_ITEMS ||--o{ DISH_ALLERGENS : has
    MENU_ITEMS ||--o{ INGREDIENT_VERIFICATIONS : versioned_by
    USERS ||--o{ ORDERS : places
    RESTAURANT_TABLES o|--o{ ORDERS : assigned_to
    ORDERS ||--|{ ORDER_ITEMS : snapshots
    MENU_ITEMS ||--o{ ORDER_ITEMS : source_item
    ORDERS ||--o{ ORDER_STATUS_HISTORY : records
    USERS ||--o{ ORDER_STATUS_HISTORY : acts
    ORDERS ||--o| PAYMENTS : paid_by_if_CP04_approved
    USERS o|--o{ PAYMENTS : verifies
    ORDERS ||--o{ ORDER_INTERNAL_NOTES : has
    USERS ||--o{ ORDER_INTERNAL_NOTES : writes

    USERS {
      uuid id PK
      varchar email UK
      varchar password_hash
      varchar full_name
      varchar phone
      varchar role
      varchar account_status
      timestamptz email_verified_at
    }
    CATEGORIES {
      uuid id PK
      varchar code UK
      varchar name
      varchar status
    }
    MENU_ITEMS {
      uuid id PK
      varchar code UK
      uuid category_id FK
      varchar name
      bigint price_vnd
      boolean is_visible
      boolean is_available
      integer ingredient_version
    }
    ORDERS {
      uuid id PK
      varchar order_code UK
      uuid customer_id FK
      varchar idempotency_key
      uuid restaurant_table_id FK
      varchar order_type
      varchar order_status
      bigint total_vnd
      timestamptz pickup_at
      integer version
    }
    ORDER_ITEMS {
      uuid id PK
      uuid order_id FK
      uuid menu_item_id FK
      varchar item_code_snapshot
      varchar item_name_snapshot
      bigint unit_price_vnd_snapshot
      integer quantity
      bigint line_total_vnd
    }
    PAYMENTS {
      uuid id PK
      uuid order_id FK_UK
      varchar method
      varchar status
      uuid verified_by FK
      timestamptz verified_at
    }
```

Category visibility behavior is deliberately not represented as a finalized filter rule in this ERD. SRS §11 has a conceptual `categories.status`; accepted values and the effect of a hidden category remain `PENDING OWNER DECISION`. See §5.

## 3. Bảng và cột

### 3.1 `users`

| Cột | Kiểu PostgreSQL | Null? | Mục đích / ràng buộc |
|---|---|---:|---|
| `id` | UUID | No | PK |
| `email` | VARCHAR(254) | No | Email đăng nhập, canonical lowercase/trim và duy nhất |
| `password_hash` | VARCHAR(255) | No | Hash bằng Spring Security `PasswordEncoder`; không lưu password rõ |
| `full_name` | VARCHAR(160) | No | Tên hiển thị |
| `phone` | VARCHAR(20) | Yes | Phone profile; chuẩn hóa theo ODT-09 khi nhập |
| `role` | VARCHAR(16) | No | CHECK: `CUSTOMER`, `STAFF`, `ADMIN` |
| `account_status` | VARCHAR(16) | No | CHECK: `ACTIVE`, `LOCKED` |
| `email_verified_at` | TIMESTAMPTZ | Yes | Null khi chưa xác minh |
| `created_at`, `updated_at` | TIMESTAMPTZ | No | Audit |

Email lưu dạng normalized (trim/lowercase theo quy ước API); DB check yêu cầu giá trị đã canonical và unique. Không cho CUSTOMER cập nhật `role` hoặc `account_status`; quản trị tài khoản STAFF chỉ ADMIN.

### 3.2 `email_change_verifications`

| Cột | Kiểu | Null? | Mục đích / ràng buộc |
|---|---|---:|---|
| `id` | UUID | No | PK |
| `user_id` | UUID | No | FK `users.id`, RESTRICT |
| `requested_email` | VARCHAR(254) | No | Email dự kiến; unique nếu đang chờ |
| `token_hash` | VARCHAR(255) | No | Hash token, không lưu token thô |
| `expires_at` | TIMESTAMPTZ | No | Hết hạn |
| `consumed_at` | TIMESTAMPTZ | Yes | Xác minh thành công |
| `created_at` | TIMESTAMPTZ | No | Thời điểm tạo |

Token ngẫu nhiên một lần; xác minh token trước khi thay đổi `users.email`. TTL cụ thể và nhà cung cấp email là cấu hình/thiết kế cần chốt; endpoint không được cập nhật email khi chưa xác minh.

### 3.3 `categories`

| Cột | Kiểu | Null? | Mục đích / ràng buộc |
|---|---|---:|---|
| `id` | UUID | No | PK |
| `code` | VARCHAR(24) | No | Unique |
| `name` | VARCHAR(120) | No | Tên danh mục |
| `description` | TEXT | Yes | Mô tả |
| `status` | VARCHAR(20) | No | Có trong mô hình khái niệm SRS §11; miền giá trị và hành vi public phụ thuộc quyết định A/B |
| `created_at`, `updated_at` | TIMESTAMPTZ | No | Audit |

**Điều kiện:** Không hard-delete danh mục còn menu item tham chiếu; FK `RESTRICT`. DEC-01 ghi chỉ xóa danh mục rỗng, cần giữ nguyên quy tắc này nếu được xác nhận là baseline.

### 3.4 `menu_items`

| Cột | Kiểu | Null? | Mục đích / ràng buộc |
|---|---|---:|---|
| `id` | UUID | No | PK |
| `code` | VARCHAR(24) | No | Unique, giữ đúng mã seed SRS |
| `category_id` | UUID | No | FK `categories.id`, RESTRICT |
| `name` | VARCHAR(160) | No | Tên món |
| `description` | TEXT | Yes | Mô tả |
| `price_vnd` | BIGINT | No | CHECK `>= 0`; server là nguồn giá chuẩn |
| `unit` | VARCHAR(40) | Yes | Chỉ điền đơn vị có căn cứ; không tự suy diễn |
| `image_url` | TEXT | Yes | Ảnh, không chứa file nhị cảm |
| `is_visible` | BOOLEAN | No | Hide/show món theo ODT-06; mặc định true |
| `is_available` | BOOLEAN | No | Còn có thể đặt; tách khỏi ẩn/hiện để phân biệt hết món |
| `ingredient_version` | INTEGER | No | Bắt đầu 1; tăng trong transaction mỗi lần danh sách thành phần/dị ứng đổi |
| `created_at`, `updated_at` | TIMESTAMPTZ | No | Audit |

Món ẩn không xuất hiện trong menu CUSTOMER và không được đặt. Món không khả dụng có thể còn hiển thị trạng thái hết món theo SRS nhưng không đặt được. Không hard-delete món; order item giữ FK và snapshot.

### 3.5 `dish_ingredients` và `dish_allergens`

| Bảng | Cột chính | Ràng buộc / mục đích |
|---|---|---|
| `dish_ingredients` | `id UUID PK`, `menu_item_id UUID FK`, `ingredient_name VARCHAR(160)`, `note TEXT NULL`, `created_at`, `updated_at` | Unique `(menu_item_id, normalized ingredient_name)`; STAFF nhập/cập nhật. Mỗi thay đổi tăng `menu_items.ingredient_version`. |
| `dish_allergens` | `id UUID PK`, `menu_item_id UUID FK`, `allergen_name VARCHAR(120)`, `created_at`, `updated_at` | Unique `(menu_item_id, normalized allergen_name)`; danh sách do nhà hàng cung cấp/xác minh, không tự suy diễn taxonomy. Mỗi thay đổi tăng cùng version. |

Hai bảng là dữ liệu hiện hành; không dùng nội dung chưa xác minh làm bằng chứng AI. Hành động thay đổi ingredient/allergen set và tăng version phải nằm trong cùng transaction.

### 3.6 `ingredient_verifications`

| Cột | Kiểu | Null? | Mục đích / ràng buộc |
|---|---|---:|---|
| `id` | UUID | No | PK |
| `menu_item_id` | UUID | No | FK `menu_items.id`, RESTRICT |
| `ingredient_version` | INTEGER | No | Phiên bản được duyệt |
| `verified_by` | UUID | No | FK `users.id`; service chỉ cho role ADMIN |
| `verified_at` | TIMESTAMPTZ | No | Thời điểm xác minh |
| `verification_note` | TEXT | Yes | Ghi chú nội bộ, nếu có |

Unique `(menu_item_id, ingredient_version)`. Xác minh cũ được giữ như audit; AI chỉ coi dữ liệu đã xác minh khi bản ghi này khớp với version hiện tại của món. Khi thành phần thay đổi, version tăng nên verification cũ tự mất hiệu lực mà không xóa lịch sử.

### 3.7 `restaurant_tables`

| Cột | Kiểu | Null? | Mục đích / ràng buộc |
|---|---|---:|---|
| `id` | UUID | No | PK |
| `table_code` | VARCHAR(16) | No | Unique, định dạng/mã thực tế do chủ dự án cung cấp |
| `is_active` | BOOLEAN | No | Chỉ để loại mã bàn khỏi lựa chọn; không biểu thị trống/đang dùng |
| `created_at`, `updated_at` | TIMESTAMPTZ | No | Audit |

Không có reservation, sơ đồ bàn, trạng thái trống hoặc UI quản lý bàn. Danh sách thật hiện `TBD`; không seed mã giả.

### 3.8 `carts` và `cart_items`

| Bảng | Cột chính | Ràng buộc / mục đích |
|---|---|---|
| `carts` | `id UUID PK`, `customer_id UUID FK UNIQUE`, `version INTEGER`, `created_at`, `updated_at` | Một account cart đang hoạt động trên mỗi CUSTOMER; FK user RESTRICT. |
| `cart_items` | `id UUID PK`, `cart_id UUID FK`, `menu_item_id UUID FK`, `quantity INTEGER`, `created_at`, `updated_at` | Unique `(cart_id, menu_item_id)`; CHECK `quantity > 0`; FK menu item RESTRICT. |

Guest cart chỉ tồn tại ở localStorage. Account cart không lưu giá; giá và availability được resolve lại từ menu khi đọc/checkout. Món không còn khả dụng không bị xóa âm thầm khỏi giỏ.

Price quote dùng token HMAC có TTL, gắn account/cart version/items/quantity/giá hiện tại; không cần bảng lưu quote. Backend vẫn đọc DB và so sánh token trong lúc tạo order. Nếu giá/status/cart đổi thì từ chối tạo đơn, trả quote mới để CUSTOMER xem và xác nhận lại.

### 3.9 `cart_merge_operations`

| Cột | Kiểu | Null? | Mục đích / ràng buộc |
|---|---|---:|---|
| `id` | UUID | No | PK |
| `customer_id` | UUID | No | FK `users.id` |
| `guest_cart_id` | UUID | No | ID ổn định lưu cùng guest cart localStorage |
| `request_hash` | CHAR(64) | No | Hash payload chuẩn hóa để phát hiện cùng key nhưng khác body |
| `processed_at` | TIMESTAMPTZ | No | Thời điểm merge commit |

Unique `(customer_id, guest_cart_id)`. Merge item updates và insert operation record trong cùng transaction. Retry với cùng key/hash là no-op trả account cart hiện tại; cùng key nhưng payload khác trả `409 IDEMPOTENCY_KEY_REUSED`. Client chỉ xóa/đánh dấu guest cart đã merge sau khi nhận response thành công. Nếu guest bắt đầu một giỏ mới sau đó, tạo `guest_cart_id` mới.

### 3.10 `orders` và `order_items`

| Bảng | Cột chính | Ràng buộc / mục đích |
|---|---|---|
| `orders` | `id UUID PK`, `order_code VARCHAR(32) UNIQUE`, `customer_id UUID FK`, `idempotency_key VARCHAR(100)`, `request_hash CHAR(64)`, `order_type VARCHAR(16)`, `restaurant_table_id UUID NULL FK`, `recipient_name VARCHAR(160) NULL`, `recipient_phone VARCHAR(20) NULL`, `pickup_at TIMESTAMPTZ NULL`, `order_status VARCHAR(20)`, `total_vnd BIGINT`, `version INTEGER`, `created_at`, `updated_at` | Customer RESTRICT; unique `(customer_id, idempotency_key)`; CHECK `total_vnd >= 0`; order type/status CHECK; conditional fields enforce DINE_IN has table/no takeaway fields and TAKEAWAY has recipient name/normalized phone/no table. Future pickup and phone-prefix validation are application rules. |
| `order_items` | `id UUID PK`, `order_id UUID FK`, `menu_item_id UUID FK`, `item_code_snapshot VARCHAR(24)`, `item_name_snapshot VARCHAR(160)`, `unit_price_snapshot_vnd BIGINT`, `quantity INTEGER`, `line_total_vnd BIGINT`, `created_at` | CHECK unit/line amounts `>=0`, quantity `>0`; FK to menu item RESTRICT; snapshot preserves display/history after menu edits. |

`total_vnd`/`line_total_vnd` tính ở backend trong transaction từ giá DB; tổng dòng cần bằng tổng đơn do service kiểm tra. Không dùng trigger phức tạp trong MVP.

Pickup time “ở tương lai” không thể được bảo đảm bằng CHECK tĩnh với `CURRENT_TIMESTAMP`; validate ở application service bằng `Clock` theo thời điểm xử lý, cả API và integration tests.

### 3.11 `order_status_history`

`id UUID PK`, `order_id UUID FK`, `from_status VARCHAR(20) NULL`, `to_status VARCHAR(20)`, `actor_id UUID FK users`, `changed_at TIMESTAMPTZ`, `reason TEXT NULL`.

- Mỗi order tạo kèm bản ghi trạng thái đầu tiên PENDING; `from_status` null, actor là CUSTOMER tạo đơn.
- Các thay đổi là append-only; không xóa lịch sử.
- CHECK status values; cancellation từ trạng thái khác PENDING yêu cầu reason không rỗng.
- Quyền chuyển trạng thái phụ thuộc role/state ở service layer; lock/version tránh hai cập nhật đồng thời ghi đè nhau.

### 3.12 `payments` và `order_internal_notes`

| Bảng | Cột chính | Ràng buộc / mục đích |
|---|---|---|
| `payments` | `id UUID PK`, `order_id UUID UNIQUE FK`, `method VARCHAR(20)`, `status VARCHAR(16)`, `verified_by UUID NULL FK users`, `verified_at TIMESTAMPTZ NULL`, `created_at`, `updated_at` | **Conditional proposal – chỉ đưa vào baseline nếu CP-04 được duyệt.** Một payment/order; CHECK method `CASH`/`BANK_TRANSFER`, status `UNPAID`/`PAID`; khi PAID thì actor/time bắt buộc; chỉ service STAFF/ADMIN xác nhận UNPAID→PAID. |
| `order_internal_notes` | `id UUID PK`, `order_id UUID FK`, `author_id UUID FK users`, `note TEXT`, `created_at TIMESTAMPTZ` | Ghi chú nội bộ tùy chọn, kể cả ghi nhận xử lý refund ngoài hệ thống; không phải refund workflow/status và không trả cho CUSTOMER. |

Không cần bảng payment verification riêng cho MVP nếu CP-04 được duyệt, vì chỉ có một chuyển trạng thái thành công được phép; actor/time được giữ trên payment. Nếu CP-04 chưa được duyệt, không mặc định tạo Payment record hay chốt schema/payment API. Nếu sau này cần lưu nhiều attempt/đối soát thì phải có yêu cầu mới.

## 4. Quan hệ và cardinality

- `users 1—0..1 carts`; `carts 1—N cart_items`; `menu_items 1—N cart_items`.
- `categories 1—N menu_items`; mỗi món thuộc một danh mục.
- `menu_items 1—N dish_ingredients`, `1—N dish_allergens`, `1—N ingredient_verifications`.
- `users 1—N orders`; `orders 1—N order_items`; mỗi order item tham chiếu món và lưu snapshot.
- `restaurant_tables 1—N orders` qua thời gian; một order Dine-in có một bàn, không lưu trạng thái trống.
- `orders 1—0..1 payments` nếu CP-04 được duyệt; `users 1—N` payment verifications (qua `payments.verified_by`).
- `orders 1—N order_status_history`, `1—N order_internal_notes`.
- `users 1—N email_change_verifications`, ingredient verifications và audit events.
- Không có quan hệ n-n không được chuẩn hóa; ingredient/allergen labels được tách theo món để ghi nhận chính xác dữ liệu do nhà hàng cung cấp.

## 5. Category visibility – quyết định chưa xác nhận

Trạng thái: **PENDING OWNER DECISION** theo [FR09_CATEGORY_VISIBILITY_REVIEW.md](../requirements/FR09_CATEGORY_VISIBILITY_REVIEW.md). Không mặc định A hoặc B.

- SRS §11 đã có `categories.status`, nhưng miền giá trị và hiệu lực trên menu/order chưa chốt.
- **Nếu chọn A:** status đại diện visible/hidden; public category/menu query loại danh mục ẩn cùng món thuộc danh mục đó; order service từ chối các món đó; ADMIN/STAFF vẫn xem nội bộ. Món có `is_visible=false` riêng vẫn ẩn sau khi category được hiện lại.
- **Nếu chọn B:** không có thao tác ẩn/hiện category trong MVP; không thêm endpoint toggle. Cách giữ trường status ở mức DB phải được cập nhật theo quyết định owner và CP.
- Không xóa category có món tham chiếu trong cả hai phương án.
- Chưa chốt schema migration cuối cùng, CHECK domain hoặc endpoint cho status cho tới khi owner xác nhận và CP liên quan được duyệt.

## 6. Constraints và indexes

### Primary/unique/check constraints

- PK UUID trên mọi bảng.
- Unique: normalized `users.email`, `categories.code`, `menu_items.code`, `restaurant_tables.table_code`, `orders.order_code`, `(orders.customer_id, orders.idempotency_key)`, `carts.customer_id`, `(cart_id, menu_item_id)`, `(customer_id, guest_cart_id)`, `payments.order_id`, `(menu_item_id, ingredient_version)`.
- CHECK: role/status/order type/order status/payment method/payment status thuộc tập cho phép; price/amount `>= 0`; quantity `> 0`; version `>= 1`.
- CHECK có điều kiện order Dine-in/Takeaway và audit consistency `payment PAID => verified_by/verified_at NOT NULL`.
- Status transition, quyền, phone regex, idempotency payload hash, ingredient version increment và pickup-future là validation ở service; không nhồi vào CHECK không phù hợp.

### Index đề xuất

- `users (email)` unique with canonical-lowercase check.
- `menu_items (category_id)`; partial index cho `is_visible = true` nếu truy vấn menu public cần thiết.
- `dish_ingredients (menu_item_id)` và `(menu_item_id, lower(ingredient_name))` unique; tương tự allergens.
- `carts (customer_id)` unique; `cart_items (cart_id, menu_item_id)` unique.
- `cart_merge_operations (customer_id, guest_cart_id)` unique.
- `orders (customer_id, created_at DESC)`, `(order_status, created_at)`, `(order_code)` unique.
- `order_items (order_id)`; `order_status_history (order_id, changed_at)`.
- `payments (order_id)` unique; `order_internal_notes (order_id, created_at)`.
- Chỉ thêm index khác khi `EXPLAIN ANALYZE`/khối lượng dữ liệu thực chứng minh cần; MVP 38 món không cần search engine.

## 7. Xóa, ẩn và bảo toàn lịch sử

- Không hard-delete `menu_items`; ẩn/hiện dùng `is_visible`, còn hết hàng dùng `is_available`.
- Không hard-delete món/danh mục có liên quan order/cart/ingredients; FK RESTRICT.
- Category rỗng có thể xóa theo DEC-01 nếu owner duy trì quyết định đó; danh mục có món thì bị chặn.
- Order/order item/status history/payment là dữ liệu lịch sử; không xóa khi customer bị khóa hay menu đổi.
- Ghi chú refund nội bộ không đổi `payment.status`; refund thực tế nằm ngoài ứng dụng MVP.

## 8. Seed data

- Nạp đúng 8 danh mục/38 món theo SRS v1.0 mục 9; không thêm/xóa/đổi tên/đổi mã/đổi giá và không khôi phục “Lẩu cá chua cay”.
- Giá SRS là giá demo, không phải giá bán thương mại đã xác nhận.
- Không tự điền đơn vị món ngoài dữ liệu chính thức; đơn vị lẩu là “Nồi” theo ODT-11/SRS §9.
- Bàn thật, bank/QR, ingredients verified và units/portion còn thiếu phải giữ TBD/empty, không tạo dữ liệu giả.
- Seed validation: đếm 38 món/8 category; so khớp `code/name/price` với nguồn; xác nhận không có mã trùng và không có món bị loại.

## 9. Giả định, TBD và điều kiện chốt

| Hạng mục | Trạng thái | Tác động |
|---|---|---|
| Category hidden semantics | PENDING OWNER DECISION | Chặn chốt category schema/API/public query và checkout rule |
| Payment/VietQR và xung đột SRS §4.2 (CP-04) | PENDING APPROVAL | Chặn chốt payment design; không hiển thị QR khi chưa có bank config |
| Featured dishes trên trang chủ (FR-01/CP-12) | PENDING OWNER CONFIRMATION | Tagline ODT-08 đã xác nhận; chỉ việc featured dishes còn mở |
| Mã bàn thực tế | TBD | Cấu trúc có thể thiết kế; seed/integration Dine-in chờ |
| Bank/QR chính thức | TBD | Manual payment model có thể thiết kế; QR thật/integration demo chờ |
| Ingredients và allergens | TBD | Có thể thiết kế version/verification workflow; AI safety dataset chờ |
| Đơn vị/khẩu phần còn lại | TBD | Dùng nullable; không hiển thị hoặc suy diễn |
| Email verification provider/TTL | TBD | API flow proposed; cần cấu hình gửi token trước kiểm thử email end-to-end |
| Category/table/menu creation scope | Đối chiếu DEC-01 và phạm vi MVP | Không tự đổi dữ liệu seed; chức năng thêm menu theo backlog chỉ triển khai khi baseline được duyệt |

**Readiness:** Có thể review logical model; chưa sẵn sàng migration/freeze cho category visibility, payment conflict và menu-management scope.
