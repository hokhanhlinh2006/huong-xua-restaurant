# HƯƠNG XƯA – Data Dictionary đề xuất

**Trạng thái:** Draft, chờ phê duyệt. Kiểu và constraint đề xuất; chưa tạo schema/migration. `payments` chỉ conditional theo CP-04.

Quy ước chung: khóa nội bộ `UUID`; thời điểm `TIMESTAMPTZ`; chuỗi Unicode `VARCHAR/TEXT`; tiền VND `NUMERIC(19,0)` chính xác, scale 0. `gen_random_uuid()` là default UUID proposal. Audit timestamps mặc định `CURRENT_TIMESTAMP`, do service cập nhật `updated_at`.

## Bảng lõi

### `users`

| Cột | Kiểu | Null | Ý nghĩa |
|---|---|---:|---|
| `id` | UUID PK | No | Khóa user |
| `email` | VARCHAR(254) UNIQUE | No | Email canonical, trim/lowercase |
| `password_hash` | VARCHAR(255) | No | PasswordEncoder hash; không bao giờ lưu password rõ |
| `full_name` | VARCHAR(160) | No | Tên hiển thị |
| `phone` | VARCHAR(20) | Yes | Phone profile; không áp dụng mặc định quy tắc phone Takeaway |
| `role` | VARCHAR(16) | No | `CUSTOMER`, `STAFF`, `ADMIN` |
| `account_status` | VARCHAR(16) | No | `ACTIVE`, `LOCKED` |
| `email_verified_at` | TIMESTAMPTZ | Yes | Null khi chưa xác minh |
| `created_at`, `updated_at` | TIMESTAMPTZ | No | Audit |

### `email_change_verifications`

`id UUID PK`; `user_id UUID FK users RESTRICT`; `requested_email VARCHAR(254) NOT NULL` canonical; `token_hash CHAR(64) UNIQUE NOT NULL` (chỉ hash token); `status VARCHAR(16) NOT NULL` (`PENDING`, `CONSUMED`, `REVOKED`, `EXPIRED`); `expires_at TIMESTAMPTZ NOT NULL`; `created_at TIMESTAMPTZ NOT NULL`; `consumed_at TIMESTAMPTZ NULL`. TTL, provider, rate-limit và retention TBD. Khi xác minh thành công, cập nhật users.email và record status trong cùng transaction; unique email xử lý race.

### `categories`

`id UUID PK`; `code VARCHAR(24) NULL`; `name VARCHAR(120) NOT NULL`; `description TEXT NULL`; `created_at`, `updated_at TIMESTAMPTZ NOT NULL`. SRS §11 liệt kê category code/status nhưng seed không cung cấp mã và status semantics chưa được chốt. `code` nullable/unique khi có chỉ là phương án để không bịa seed code; owner cần xác nhận có bắt buộc code hay không. Không có category visibility column trong baseline draft.

### `menu_items`

`id UUID PK`; `code VARCHAR(24) UNIQUE NOT NULL`; `category_id UUID FK categories RESTRICT NOT NULL`; `name VARCHAR(160) NOT NULL`; `description TEXT NULL`; `price_vnd NUMERIC(19,0) NOT NULL`; `unit VARCHAR(40) NULL`; `image_url TEXT NULL`; `is_visible BOOLEAN NOT NULL DEFAULT TRUE`; `is_available BOOLEAN NOT NULL DEFAULT TRUE`; `created_at`, `updated_at TIMESTAMPTZ NOT NULL`.

Code/name/price seed giữ nguyên SRS. Unit chỉ lưu khi có nguồn chính thức; lẩu là “Nồi”. `spicy_level` có trong danh sách khái niệm SRS §11 nhưng miền giá trị/nguồn chưa xác định, nên không đưa vào baseline; cần owner/requirement update trước khi thêm.

### Ingredient version tables

| Bảng | Cột |
|---|---|
| `menu_item_ingredient_sets` | `id UUID PK`; `menu_item_id UUID FK menu_items RESTRICT`; `version_no INTEGER`; `verification_status VARCHAR(16)` (`UNVERIFIED`/`VERIFIED`); `is_current BOOLEAN`; `submitted_by UUID FK users`; `submitted_at TIMESTAMPTZ`; `verified_by UUID FK users NULL`; `verified_at TIMESTAMPTZ NULL`; `verification_note TEXT NULL` |
| `menu_item_ingredients` | `ingredient_set_id UUID FK menu_item_ingredient_sets`; `line_no SMALLINT`; `ingredient_name VARCHAR(160)`; `detail TEXT NULL`; composite PK `(ingredient_set_id,line_no)` |
| `menu_item_allergens` | `ingredient_set_id UUID FK menu_item_ingredient_sets`; `line_no SMALLINT`; `allergen_name VARCHAR(120)`; `detail TEXT NULL`; composite PK `(ingredient_set_id,line_no)` |

Set mới phải UNVERIFIED. VERIFIED đòi `verified_by`/`verified_at`; UNVERIFIED không có các trường này. STAFF nhập; ADMIN verify. Allergen/ingredient labels chỉ lấy từ nhà hàng; taxonomy và dữ liệu seed chưa có. Phiên bản cũ giữ nguyên làm audit; không chỉnh trực tiếp child rows sau khi tạo.

### `dining_tables`

`id UUID PK`; `table_code VARCHAR(16) UNIQUE NOT NULL`; `is_active BOOLEAN NOT NULL DEFAULT TRUE`; `created_at`, `updated_at TIMESTAMPTZ NOT NULL`. Mã ví dụ B01 là dạng đã nêu, nhưng danh sách/mẫu code thực tế chưa được owner cung cấp; không seed mã giả. `is_active` không có nghĩa bàn trống. Không hard-delete bàn đã được order tham chiếu.

### `carts`, `cart_items`, `cart_merge_operations`

| Bảng | Cột |
|---|---|
| `carts` | `id UUID PK`; `customer_id UUID FK users RESTRICT UNIQUE`; `created_at`, `updated_at TIMESTAMPTZ` |
| `cart_items` | `cart_id UUID FK carts`; `menu_item_id UUID FK menu_items RESTRICT`; `quantity INTEGER`; `updated_at TIMESTAMPTZ`; composite PK `(cart_id,menu_item_id)` |
| `cart_merge_operations` | `id UUID PK`; `customer_id UUID FK users RESTRICT`; `guest_cart_id UUID`; `request_hash CHAR(64)`; `processed_at TIMESTAMPTZ`; unique `(customer_id,guest_cart_id)` |

Cart items không lưu giá; quantity phải nguyên dương. `guest_cart_id` do client tạo và giữ cùng guest cart localStorage. Hash chuẩn hóa payload giúp cùng key/khác body bị phát hiện; merge và operation record cùng transaction. Không lưu server-side guest cart.

### `orders`

`id UUID PK`; `order_code VARCHAR(32) UNIQUE NOT NULL`; `customer_id UUID FK users RESTRICT NOT NULL`; `order_type VARCHAR(16) NOT NULL` (`DINE_IN`/`TAKEAWAY`); `order_status VARCHAR(20) NOT NULL`; `dining_table_id UUID FK dining_tables RESTRICT NULL`; `recipient_name VARCHAR(160) NULL`; `recipient_phone VARCHAR(20) NULL`; `pickup_at TIMESTAMPTZ NULL`; `total_vnd NUMERIC(19,0) NOT NULL`; `idempotency_key VARCHAR(100) NULL`; `request_hash CHAR(64) NULL`; `version INTEGER NOT NULL DEFAULT 0`; `created_at`, `updated_at TIMESTAMPTZ NOT NULL`.

`order_code` format chưa được SRS quy định; sinh ở service. Idempotency là đề xuất từ API/test design draft, cần chốt contract. Các cột nhận món phải thỏa CHECK theo type: DINE_IN có table/không takeaway fields; TAKEAWAY không table/có recipient name, normalized phone, pickup time. `total_vnd` không âm. Future pickup, table active và owner role là validation service-layer.

### `order_items`

`id UUID PK`; `order_id UUID FK orders RESTRICT NOT NULL`; `line_no SMALLINT NOT NULL`; `menu_item_id UUID FK menu_items RESTRICT NOT NULL`; `item_code_snapshot VARCHAR(24) NOT NULL`; `item_name_snapshot VARCHAR(160) NOT NULL`; `unit_snapshot VARCHAR(40) NULL`; `unit_price_vnd NUMERIC(19,0) NOT NULL`; `quantity INTEGER NOT NULL`; `line_total_vnd NUMERIC(19,0) NOT NULL`; `created_at TIMESTAMPTZ NOT NULL`. Unique `(order_id,line_no)`. Snapshot là nội dung lịch sử; giá và tổng dòng tính bởi service. Không hard-delete source dish.

### `order_status_history`, `order_internal_notes`

| Bảng | Cột |
|---|---|
| `order_status_history` | `id UUID PK`; `order_id UUID FK orders RESTRICT`; `from_status VARCHAR(20) NULL`; `to_status VARCHAR(20) NOT NULL`; `actor_id UUID FK users RESTRICT`; `changed_at TIMESTAMPTZ NOT NULL`; `reason TEXT NULL` |
| `order_internal_notes` | `id UUID PK`; `order_id UUID FK orders RESTRICT`; `author_id UUID FK users RESTRICT`; `note TEXT NOT NULL`; `created_at TIMESTAMPTZ NOT NULL` |

History append-only. Initial row là NULL → PENDING. Actor/time bắt buộc. Hủy từ CONFIRMED/PREPARING/READY cần lý do theo T003/ODT-10; owner approval của CP vẫn chưa đồng nghĩa SRS v1.0 đã đổi. Internal notes chỉ STAFF/ADMIN; không serialize cho CUSTOMER. Không tạo refund workflow.

## `payments` – conditional, không phải baseline

Nếu CP-04 được duyệt: `id UUID PK`; `order_id UUID FK orders RESTRICT UNIQUE`; `method VARCHAR(24)`; `status VARCHAR(16)`; `verified_by UUID FK users NULL`; `verified_at TIMESTAMPTZ NULL`; `created_at`, `updated_at TIMESTAMPTZ`. Chỉ trạng thái UNPAID/PAID và một lần xác nhận thủ công là phương án draft. CASH/VietQR/BANK_TRANSFER vocabulary, QR config và migration chỉ chốt sau owner decision. Không có gateway, auto-confirm, refund state hay bank credentials trong bảng.
