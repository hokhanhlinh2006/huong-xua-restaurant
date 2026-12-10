# HƯƠNG XƯA – Thiết kế cơ sở dữ liệu (Phase 2A)

**Trạng thái:** Bản thiết kế đề xuất – chờ review/phê duyệt; chưa phải schema baseline.  
**Phạm vi:** PostgreSQL cho MVP modular monolith. Chỉ tài liệu; không tạo schema, migration, seed SQL hoặc thay đổi database/application.  
**Nguồn chuẩn:** SRS v1.0; T003/ODT-01–ODT-12; Change Proposal; thiết kế API/Backend hiện có. T003/CP và system design chưa được phê duyệt thay cho SRS. Xem [báo cáo review](./DATABASE_DESIGN_REVIEW_REPORT.md).

## 1. Nguyên tắc thiết kế

- Dùng `UUID` cho khóa nội bộ; mã món, mã danh mục, mã bàn và mã đơn là business key riêng. UUID có thể sinh bằng `gen_random_uuid()` trên PostgreSQL 17; không cần extension.
- Tiền VND dùng `NUMERIC(19,0)`: số thập phân chính xác, không lưu phần lẻ và không dùng floating point. Giá mẫu SRS là dữ liệu demo, không phải giá thương mại.
- Thời điểm dùng `TIMESTAMPTZ` để giữ instant; API/UI diễn giải thời gian Takeaway theo `Asia/Ho_Chi_Minh`. Không dựa vào timezone session để thay đổi instant.
- Snapshot món và trạng thái đơn là dữ liệu lịch sử. FK lịch sử dùng `ON DELETE RESTRICT`; không hard-delete món, người dùng có đơn hoặc order.
- Một tài khoản có đúng một role hiện hành; dùng `CHECK` trên `users.role`, không cần bảng `roles`.
- Mỗi order và order items phải được ghi trong cùng transaction. Tổng tiền và giá luôn do Backend tính từ PostgreSQL, không tin client.
- Mỗi lần thay đổi ingredient/allergen tạo một phiên bản mới chưa xác minh; phiên bản cũ và bằng chứng xác minh được giữ lại. AI chỉ được truy vấn phiên bản hiện hành đã được ADMIN xác minh.
- Guest cart chỉ ở localStorage; database lưu account cart và khóa chống merge lặp. Không lưu hội thoại AI.
- Không tạo bảng thông tin nhà hàng/liên hệ, payment, category visibility hoặc các workflow chưa được duyệt như baseline. Nội dung conditional được tách riêng bên dưới.

## 2. Phạm vi bảng đề xuất

| Nhóm | Bảng | Mục đích |
|---|---|---|
| Identity | `users`, `email_change_verifications` | Tài khoản, role, profile và xác minh email đổi |
| Catalog | `categories`, `menu_items` | Danh mục và món; 38 món/8 danh mục là seed, không phải giới hạn tổng |
| Verified data | `menu_item_ingredient_sets`, `menu_item_ingredients`, `menu_item_allergens` | Lưu snapshot thành phần/dị ứng theo version và trạng thái xác minh |
| Dine-in | `dining_tables` | Danh sách mã bàn được cấu hình; không quản lý chỗ trống/đặt bàn |
| Cart | `carts`, `cart_items`, `cart_merge_operations` | Giỏ tài khoản và merge idempotent guest cart |
| Order | `orders`, `order_items`, `order_status_history`, `order_internal_notes` | Đơn, snapshot, audit chuyển trạng thái và ghi chú nội bộ |
| Conditional | `payments` | Chỉ xem xét sau khi CP-04 được chủ dự án phê duyệt và mâu thuẫn SRS §4.2 được xử lý |

ERD: [ERD.md](./ERD.md). Chi tiết từng cột: [DATABASE_DATA_DICTIONARY.md](./DATABASE_DATA_DICTIONARY.md). Constraint/index: [DATABASE_CONSTRAINTS_AND_INDEXES.md](./DATABASE_CONSTRAINTS_AND_INDEXES.md).

## 3. Quy tắc mô hình quan trọng

### Menu và category

- `menu_items.code` duy nhất; tên/mã/giá seed phải khớp SRS mục 9. Không tự tạo hoặc sửa dữ liệu seed.
- `menu_items.is_visible` biểu diễn hide/show món; `is_available` biểu diễn khả năng đặt. Món ẩn không public/orderable; món hiển thị nhưng unavailable có thể được biểu diễn là hết món và không được đặt.
- Món không bị xóa vật lý. Category chỉ xóa được khi không còn món tham chiếu, theo T003/DEC-01; CP-06 còn pending nên việc thêm/xóa danh mục vẫn cần đồng bộ baseline.
- SRS §11 liệt kê category code/status và menu `spicy_level`, nhưng mã category seed, trạng thái category, miền giá trị spicy level chưa được xác định. `categories.code` được đề xuất nullable/unique khi có để không bịa dữ liệu; cần owner chốt cách đáp ứng SRS trước khi khóa schema. `spicy_level` chưa đưa vào baseline.
- Không thêm trường category visibility vào baseline cho đến khi owner chọn A/B. Nếu chọn A, cần chốt giá trị status và cách xử lý món thuộc category ẩn; nếu chọn B, cập nhật thiết kế theo CP đã duyệt.

### Ingredients và allergens

`menu_item_ingredient_sets` là snapshot versioned. STAFF tạo phiên bản mới; phiên bản mới có trạng thái `UNVERIFIED`; chỉ ADMIN có thể xác minh. Thay đổi sau xác minh tạo version mới, không sửa/xóa version cũ. Version hiện hành có `is_current=true` duy nhất cho mỗi món; AI chỉ dùng set hiện hành có `verification_status='VERIFIED'`. Không có dữ liệu hoặc chưa verified thì ứng dụng phải thể hiện thiếu dữ liệu, không được suy ra “không có allergen”.

### Cart và Order

- `carts.customer_id` unique; guest cart không có record server-side. `cart_items` không lưu giá.
- `cart_merge_operations` unique theo `(customer_id, guest_cart_id)`. Cùng key/cùng payload retry là no-op; cùng key/khác payload phải trả conflict. Merge items và operation record cùng transaction.
- `orders` lưu order type và snapshot thông tin nhận món. Dine-in cần bàn có trong DB; danh sách thực tế chưa có. Takeaway bắt buộc recipient name/phone/pickup time theo ODT, nhưng các quy tắc thời gian tương lai/phone cần validate ở service layer.
- `order_items` giữ mã/tên/đơn vị/đơn giá/số lượng/thành tiền tại thời điểm đặt. `menu_item_id` là liên kết truy nguyên; snapshot là nguồn hiển thị lịch sử.
- State machine dự kiến theo SRS: `PENDING → CONFIRMED → PREPARING → READY → COMPLETED`, có `CANCELLED` theo ODT. Lưu status hiện tại trên `orders`, mỗi transition append một dòng history trong transaction. Quyền chuyển trạng thái, lý do hủy và transition graph phải được kiểm tra ở service.
- `idempotency_key` trên orders là đề xuất kỹ thuật theo API/test design draft; không phải yêu cầu SRS đã được duyệt. Chốt API contract trước khi đóng schema.

## 4. Quyết định mở và phần conditional

1. **Category visibility:** chưa chọn A/B. Không finalize status/filter/check-out semantics. Đây là schema/API/test gate.
2. **Payment:** CP-04 còn pending và xung đột SRS §4.2 (loại thanh toán trực tuyến). Không tạo payment baseline. Nếu được duyệt, xem xét `payments` 1:1 với order cho xác nhận thủ công; không có gateway, auto-reconciliation hoặc refund workflow. Từ vựng CASH/VietQR/BANK_TRANSFER và cấu hình QR cần chốt riêng.
3. **Menu/category CRUD scope:** yêu cầu trực tiếp mới nói ADMIN có thể thêm/sửa; CP-06 và T003 còn vấn đề scope so với SRS. 38/8 được dùng làm seed, không làm giới hạn; không coi CP đã được duyệt.
4. **Dữ liệu thiếu:** mã category, danh sách bàn thực tế, đơn vị món ngoài lẩu, khẩu phần, thành phần/allergen đã xác minh và thông tin ngân hàng/QR. Không điền dữ liệu giả.
5. **Account email verification:** thiết kế bảng chỉ lưu hash token; nhà cung cấp, TTL, rate limit và retention chưa chốt.
6. **Order code:** SRS yêu cầu mã đơn nhưng chưa chỉ rõ format/generator; lưu unique business code, format để service contract quyết định.

Chi tiết quyết định, tác động và owner question: [DATABASE_DESIGN_REVIEW_REPORT.md](./DATABASE_DESIGN_REVIEW_REPORT.md).

## 5. Migration/test strategy

Flyway được đề xuất cho các migration versioned, immutable sau khi design approval. Thứ tự dự kiến: identity → catalog/tables/ingredient versions → carts → orders/history/notes → seed manifest. `payments` chỉ là migration riêng sau CP-04 approval. Không viết migration trong Phase 2A. Seed phải kiểm tra chính xác số lượng/mã/tên/giá trước khi coi thành công; không ghi đè admin-edited data khi chạy lại. Xem [DATABASE_MIGRATION_PLAN.md](./DATABASE_MIGRATION_PLAN.md) và [DATABASE_SEED_DATA_DESIGN.md](./DATABASE_SEED_DATA_DESIGN.md).

Kiểm thử DB cần một PostgreSQL test database tách biệt, disposable; tuyệt đối không chạy destructive test trên database dev. Bao gồm FK/check/unique, transaction atomicity, snapshots, merge idempotency, ingredient invalidation, order history và exact seed integrity. Xem [DATABASE_TEST_PLAN.md](./DATABASE_TEST_PLAN.md). Phase này không kết nối hoặc sửa PostgreSQL.

## 6. Trạng thái phê duyệt

Đây là proposal có schema gates; không được dùng làm căn cứ triển khai migrations cho đến khi owner phê duyệt và các quyết định ảnh hưởng schema được đóng. Không thay thế SRS, không tự phê duyệt CP hoặc T003.
