# HƯƠNG XƯA – API Specification

**Trạng thái:** Draft for design approval; chưa triển khai.  
**Base path:** `/api/v1`  
**Transport:** HTTPS JSON; browser authentication dùng Spring session cookie + CSRF.  
**Quyền:** `PUBLIC`, `CUSTOMER`, `STAFF`, `ADMIN`; mọi role check/ownership được thực hiện ở Backend.

## 1. Quy ước chung

### Request/response

- Success: JSON `{ "data": { ... }, "meta": { ... } }`; `meta` bỏ khi không cần.
- Error: Problem Details JSON gồm `type`, `title`, `status`, `detail`, `code`, `traceId`, optional `fieldErrors`.
- Không trả Entity/JPA object trực tiếp. Password/hash, session token, email token, bank secrets và internal notes không trả cho CUSTOMER.
- Timestamp nhận/trả ISO-8601 offset; Backend chuẩn hóa thành instant, hiển thị nghiệp vụ ở `Asia/Ho_Chi_Minh`.
- Amount là số nguyên VND; giá/tổng luôn do Backend lấy/tính, không nhận `unitPrice` từ client.
- Paginated list: `page` (0-based), `size` (default 20, max 100), `sort` allowlist.
- Cookie session `HttpOnly`; mutation requests có CSRF token header. Không dùng Bearer JWT trong MVP.

### Mã lỗi dùng chung

| HTTP | `code` mẫu | Ý nghĩa |
|---:|---|---|
| 400 | `VALIDATION_ERROR`, `INVALID_FORMAT` | DTO/field format không hợp lệ |
| 401 | `UNAUTHENTICATED` | Thiếu/expired session |
| 403 | `FORBIDDEN` | Role/ownership không đủ quyền |
| 404 | `NOT_FOUND` | Tài nguyên không có hoặc không được tiết lộ |
| 409 | `STATE_CONFLICT`, `IDEMPOTENCY_KEY_REUSED`, `VERSION_CONFLICT`, `PRICE_CHANGED` | Trùng/lặp key, state race, phiên bản không khớp hoặc quote/giá không còn hiện hành |
| 422 | `BUSINESS_RULE_VIOLATION`, `ITEM_UNAVAILABLE` | Dữ liệu đúng cấu trúc nhưng không thỏa nghiệp vụ |
| 429 | `RATE_LIMITED` | Vượt giới hạn yêu cầu |
| 502/503 | `AI_PROVIDER_ERROR`, `SERVICE_UNAVAILABLE` | Provider ngoài lỗi/timeout; core ordering vẫn hoạt động |

## 2. Authentication và session

| Method / endpoint | Chức năng | Role | Request | Response / status | Validation / lỗi |
|---|---|---|---|---|---|
| `GET /auth/csrf` | Cấp CSRF token cho SPA | PUBLIC | — | `200 {data:{token}}`; session/CSRF cookie theo security config | Không chứa credential; frontend gửi token ở header cho mutation. |
| `POST /auth/register` | Tạo CUSTOMER | PUBLIC | `{email,password,fullName,phone?}` | `201 {data:{id,email,fullName,role:"CUSTOMER"}}` | Email chuẩn hóa/unique; password policy; CUSTOMER role luôn do server gán; duplicate `409`; không nhận role/status. |
| `POST /auth/login` | Đăng nhập và tạo session | PUBLIC | `{email,password}` | `200 {data:{id,email,fullName,role}}` + `Set-Cookie` session | Credential sai `401`; account LOCKED `403/423`; không tiết lộ email tồn tại; CSRF protection theo config. |
| `POST /auth/logout` | Hủy session | Authenticated | — | `204` | Invalidate session; yêu cầu CSRF. |
| `GET /auth/me` | Lấy principal hiện tại | Authenticated | — | `200 {data:{id,email,fullName,phone,role,accountStatus}}` | Không trả hash/token. |

Không có refresh-token endpoint; session có idle/max lifetime cấu hình. Hết hạn thì đăng nhập lại. Nếu sau này cần token/session refresh khác, phải có quyết định thiết kế mới.

## 3. User/Profile và quản lý STAFF

| Method / endpoint | Chức năng | Role | Request | Response / status | Validation / lỗi |
|---|---|---|---|---|---|
| `GET /me` | Xem hồ sơ của mình | CUSTOMER | — | `200 {data:{id,email,emailVerified,fullName,phone}}` | Không cho chọn user ID tùy ý. |
| `PATCH /me` | Sửa họ tên/phone | CUSTOMER | `{fullName?,phone?}` | `200 {data:profile}` | Allowlist field; reject `role`, `accountStatus`, `email`; phone normalize/validate nếu gửi. |
| `POST /me/email-change-requests` | Yêu cầu đổi email | CUSTOMER | `{newEmail}` | `202 {data:{status:"PENDING_VERIFICATION"}}` | Unique/valid email; gửi link/code qua email provider `TBD`; không cập nhật email ngay. |
| `POST /me/email-change-confirmations` | Xác minh email mới | CUSTOMER | `{token}` | `200 {data:{email,emailVerified:true}}` | Token one-use, expiry, token hash lookup; sai/hết hạn `400/409`; token không log. |
| `PATCH /me/password` | Đổi mật khẩu riêng | CUSTOMER/STAFF/ADMIN | `{currentPassword,newPassword}` | `204` | Kiểm tra mật khẩu hiện tại; không trả/ghi password; invalid `400/401`. |
| `GET /admin/staff` | Danh sách STAFF | ADMIN | `page,size,status?` | `200` paginated staff DTO | Không trả password hash; filter chỉ allowlist. |
| `POST /admin/staff` | Tạo STAFF | ADMIN | `{email,fullName,phone?,temporaryPassword}` hoặc invitation flow `TBD` | `201 {data:staff}` | Luôn role STAFF; không tạo ADMIN qua endpoint này; email unique. |
| `PATCH /admin/staff/{staffId}` | Sửa thông tin/khóa/mở STAFF | ADMIN | `{fullName?,phone?,accountStatus?}` | `200 {data:staff}` | Chỉ STAFF account; không cho tự sửa ADMIN; khóa session theo thiết kế. |

Email delivery provider và onboarding STAFF (temporary password hay invitation) cần chốt trước khi hoàn thiện integration.

## 4. Category và menu item

### Public menu

| Method / endpoint | Chức năng | Role | Query/path | Response / status | Validation / lỗi |
|---|---|---|---|---|---|
| `GET /home` | Nội dung trang chủ | PUBLIC | — | `200 {data:{brandName,tagline,introduction,featuredMenuItems?}}` | Không trả contact info chưa xác minh. `tagline` dùng chuỗi chính thức; `featuredMenuItems` theo FR-01 nhưng cách diễn giải ODT-08 vẫn PENDING OWNER CONFIRMATION. Không tự chọn món nổi bật. |
| `GET /categories` | Danh mục khách xem được | PUBLIC | `page,size` optional | `200 {data:[{id,code,name}]}` | Category filtering phụ thuộc phương án visibility được owner duyệt. |
| `GET /menu-items` | Tìm/lọc menu | PUBLIC | `q?`, `categoryId?`, `page`, `size`, `sort?` | `200 {data:[MenuItemSummary],meta:{...}}` | Chỉ loại món ẩn. Hết hàng có thể trả kèm `isAvailable:false`; category hidden filter chỉ khi phương án A được duyệt. |
| `GET /menu-items/{menuItemId}` | Chi tiết món | PUBLIC | UUID path | `200 {data:MenuItemDetail}` | Không trả món ẩn qua public; thiếu/không tồn tại `404`; chỉ trả unit/ingredient verified đã có căn cứ. |

### Quản trị category/menu item

| Method / endpoint | Chức năng | Role | Query/path | Response / status | Validation / lỗi |
|---|---|---|---|---|---|
| `GET /staff/categories` | Tra cứu danh mục nội bộ, gồm hidden nếu Option A được duyệt | STAFF/ADMIN | `page,size` | `200` paginated | Read-only; không áp public filter theo Option A. |
| `GET /staff/menu-items` | Tra cứu món nội bộ, gồm hidden/unavailable | STAFF/ADMIN | `q?`, `categoryId?`, `page,size` | `200` paginated | Read-only; hỗ trợ staff nhập ingredients; không áp public filter. |
| `GET /admin/categories` | Danh sách tất cả category, kể cả hidden nếu Option A được duyệt | ADMIN | `page,size` | `200` paginated | Không áp public filtering; Option B không có trạng thái hidden. |
| `GET /admin/categories/{id}` | Chi tiết category quản trị | ADMIN | UUID path | `200 {data:Category}` | Không lộ admin data cho CUSTOMER/STAFF. |
| `GET /admin/menu-items` | Danh sách quản trị gồm hidden/unavailable | ADMIN | `q?`, `categoryId?`, `page,size` | `200` paginated | Không áp public visibility filter. |
| `GET /admin/menu-items/{id}` | Chi tiết món quản trị | ADMIN | UUID path | `200 {data:MenuItemDetail}` | Có thể trả hidden item trong dashboard quản trị. |

Menu summary: `{id,code,name,priceVnd,categoryId,categoryName,imageUrl,isAvailable,unit?}`. Detail có thêm `description`, `verifiedIngredients?`, `verifiedAllergens?`; không trình bày dữ liệu unverified như đã xác nhận.

### Admin menu

| Method / endpoint | Chức năng | Role | Request | Response / status | Validation / lỗi |
|---|---|---|---|---|---|
| `POST /admin/menu-items` | Thêm món | ADMIN | `{code,name,categoryId,description?,priceVnd,unit?,imageUrl?,isVisible,isAvailable}` | `201 {data:MenuItemDetail}` | Code unique; price `>=0`; category tồn tại; field allowlist. Nội dung phải tuân seed/menu scope đã duyệt. |
| `PATCH /admin/menu-items/{id}` | Sửa thông tin/giá/trạng thái món | ADMIN | Partial allowlist của menu item | `200 {data:MenuItemDetail}` | Không nhận `id`, audit/version hoặc dữ liệu payment; snapshot order cũ bất biến. |
| `DELETE /admin/menu-items/{id}` | — | Không có endpoint trong MVP | — | — | Không hard-delete món theo ODT-06. |
| `POST /admin/categories` | Thêm danh mục | ADMIN | `{code,name,description?}` | `201 {data:Category}` | Theo DEC-01/T003 backlog nếu phạm vi này được duyệt; code unique. |
| `PATCH /admin/categories/{id}` | Sửa danh mục | ADMIN | `{name?,description?}` | `200 {data:Category}` | Không được sửa code/id qua payload. |
| `DELETE /admin/categories/{id}` | Xóa danh mục rỗng | ADMIN | — | `204` hoặc `409 CATEGORY_NOT_EMPTY` | Theo DEC-01; FK phải chặn khi còn món/order history liên quan. |
| `PATCH /admin/categories/{id}/visibility` | Ẩn/hiện danh mục | **TBD** | `{visible:boolean}` | **Chưa chốt** | Không đưa vào implementation/API baseline cho tới khi owner chọn A/B; nếu B thì endpoint không tồn tại. |

`POST /admin/menu-items`, category create/delete và seed/menu expansion phải được kiểm tra với phạm vi chính thức đã duyệt; không thay đổi danh sách 38 món/8 danh mục ban đầu.

## 5. Ingredients và verification

| Method / endpoint | Chức năng | Role | Request | Response / status | Validation / lỗi |
|---|---|---|---|---|---|
| `GET /staff/menu-items/{id}/ingredients` | Xem ingredient/allergen data hiện tại và version | STAFF/ADMIN | path ID | `200 {data:{ingredientVersion,ingredients,allergens,verificationStatus}}` | Chỉ giao diện quản lý; public không nhận unverified data như evidence. |
| `PUT /staff/menu-items/{id}/ingredients` | Thay toàn bộ ingredient/allergen set | STAFF/ADMIN | `{expectedVersion,ingredients:[{name,note?}],allergens:[{name}]}` | `200 {data:{ingredientVersion,verificationStatus:"UNVERIFIED"}}` | Body validate/unique; thay đổi tăng version; không nhận `verifiedBy`/`verifiedAt`; conflict version `409`. |
| `POST /admin/menu-items/{id}/ingredient-verifications` | ADMIN xác minh version hiện tại | ADMIN | `{ingredientVersion,verificationNote?}` | `201 {data:{ingredientVersion,verifiedBy,verifiedAt}}` | Version phải bằng current; ghi actor từ session; duplicate verification/state change `409`; STAFF bị 403. |

## 6. Cart và idempotent merge

| Method / endpoint | Chức năng | Role | Request | Response / status | Validation / lỗi |
|---|---|---|---|---|---|
| `GET /me/cart` | Xem account cart và quote hiện tại | CUSTOMER | — | `200 {data:{cartId,version,items:[{menuItemId,quantity,currentPriceVnd,isVisible,isAvailable}],quoteToken}}` | Giá/trạng thái resolve từ DB; quote token có TTL ngắn, ký bởi server. |
| `PUT /me/cart/items/{menuItemId}` | Set quantity (idempotent PUT) | CUSTOMER | `{quantity,expectedCartVersion?}` | `200 {data:cart}` | Quantity nguyên dương; `409 VERSION_CONFLICT`; món không tồn tại/ẩn có business response rõ. |
| `DELETE /me/cart/items/{menuItemId}` | Xóa cart line | CUSTOMER | — | `204` | Chỉ cart của user hiện hành. |
| `POST /me/cart/merge` | Merge guest snapshot vào account cart | CUSTOMER | Header `Idempotency-Key: <guestCartId UUID>`; body `{guestCartId,items:[{menuItemId,quantity}]}` | `200 {data:{merged,cart,conflicts:[...]}}` | Header/body ID phải khớp; quantity positive; giữ line không khả dụng và trả conflict, không âm thầm mất dữ liệu; không tạo order. Cùng key/hash retry là no-op; cùng key khác hash `409`; menu price từ DB. |

Frontend giữ `guestCartId` cùng guest cart localStorage; tái sử dụng đến khi merge được xác nhận thành công. Server unique key/transaction ngăn cộng lặp kể cả retry/login lại.

## 7. Order

| Method / endpoint | Chức năng | Role | Request | Response / status | Validation / lỗi |
|---|---|---|---|---|---|
| `GET /tables` | Mã bàn có thể chọn cho Dine-in | CUSTOMER | — | `200 {data:[{id,tableCode}]}` | Chỉ trả bàn cấu hình active; không trả busy/availability; danh sách thật TBD; không có API quản trị bàn. |
| `POST /orders` | Tạo order từ account cart | CUSTOMER | Header `Idempotency-Key: <client UUID>`; `{quoteToken,orderType:DINE_IN_or_TAKEAWAY,tableId?,recipientName?,recipientPhone?,pickupAt?}`; `paymentMethod` chỉ có trong contract nếu CP-04 được duyệt | `201 {data:OrderDetail}` | Login bắt buộc; key phải giữ nguyên khi retry cùng request. Backend tìm kết quả đã commit theo key trước khi kiểm tra quote expiry để retry không tạo order trùng; payload khác cùng key `409 IDEMPOTENCY_KEY_REUSED`. Quote cũ/giá đổi trả `409 PRICE_CHANGED` và quote mới để khách xem/xác nhận lại; không tạo order. Dine-in cần active table; Takeaway cần tên/phone/time tương lai. Nếu CP-04 được duyệt, method và Payment record follow approved contract; nếu không, không suy diễn Payment record/API. |
| `GET /me/orders` | Danh sách order của CUSTOMER | CUSTOMER | `page,size,status?` | `200` paginated | Ownership theo session, không nhận customerId. |
| `GET /me/orders/{orderId}` | Chi tiết/history order của mình | CUSTOMER | UUID | `200 {data:OrderDetail}` | Order khác owner không lộ (`404`/`403` policy). Notes nội bộ không trả. |
| `GET /staff/orders` | Danh sách order cần xử lý | STAFF/ADMIN | `status?`, `orderType?`, `page,size` | `200` paginated | Chỉ filters allowlist; hiển thị bàn/Takeaway và payment state. |
| `GET /staff/orders/{orderId}` | Chi tiết xử lý | STAFF/ADMIN | UUID | `200 {data:OrderDetailInternal}` | Include internal notes theo quyền; customer data tối thiểu cần vận hành. |
| `PATCH /staff/orders/{orderId}/status` | Chuyển trạng thái xử lý | STAFF/ADMIN | `{targetStatus,expectedVersion}` | `200 {data:OrderDetailInternal}` | Matrix transition; không nhận CANCELLED ở đây; actor/time lấy từ session/server; invalid transition/version `409`. |
| `POST /orders/{orderId}/cancellation` | Hủy theo role/state | CUSTOMER/STAFF/ADMIN | `{reason?}` | `200 {data:{orderStatus:"CANCELLED",paymentStatus}}` | CUSTOMER chỉ order mình ở PENDING; staff/admin PENDING không cần reason; hủy sau PENDING bắt buộc reason; COMPLETED/CANCELLED không hủy lại; ghi history. |
| `POST /staff/orders/{orderId}/internal-notes` | Ghi chú nội bộ, gồm ghi nhận refund ngoài hệ thống | STAFF/ADMIN | `{note}` | `201 {data:{id,createdAt}}` | Nội dung giới hạn; không tạo refund status/workflow; không xuất hiện ở customer API. |

Order type field validation: Dine-in bắt buộc `tableId` và cấm pickup fields; Takeaway bắt buộc recipient name, Vietnamese mobile phone hợp lệ và `pickupAt` trong tương lai theo Asia/Ho_Chi_Minh; delivery không được hỗ trợ.

### Price quote và xác nhận lại

- `GET /me/cart` tạo quote token có thời hạn, ký bằng secret cấu hình; token gắn user, cart version, dish IDs, quantities và giá hiện hành.
- `POST /orders` kiểm chữ ký/hạn dùng, đối chiếu cart và đọc lại giá/trạng thái DB trong transaction; token không phải nguồn giá authoritative.
- Nếu giá đã đổi, món bị ẩn/hết hoặc cart thay đổi, trả `409 PRICE_CHANGED`/`ITEM_UNAVAILABLE`, không tạo order; response có giá/trạng thái mới để UI trình bày.
- Sau khi CUSTOMER xem và xác nhận quote mới, Frontend gửi quote mới cùng Idempotency-Key mới. Retry network cho cùng request dùng lại đúng key/body.
- Không cần lưu bảng quote trong DB; token hết hạn và được tạo lại từ cart hiện tại. Secret quote ký không log/commit.

## 8. Payment – điều kiện CP-04

Các endpoint và Payment record dưới đây là **design proposal, PENDING APPROVAL** vì SRS v1.0 §4.2 loại trừ thanh toán trực tuyến, còn ODT/DEC và CP-04 mô tả VietQR thủ công. Chỉ khi CP-04 được duyệt mới chốt `paymentMethod`, tạo Payment record và bật các endpoint dưới đây. Không có payment gateway, upload receipt, auto-confirm hay refund endpoint.

| Method / endpoint | Chức năng | Role | Request | Response / status | Validation / lỗi |
|---|---|---|---|---|---|
| `GET /orders/{orderId}/payment` | Xem payment state/instructions của order có quyền truy cập | CUSTOMER owner, STAFF/ADMIN | UUID | `200 {data:{method,status,transferInstructions?}}` | Chỉ trả bank/QR khi config chính thức tồn tại; không placeholder/fake. |
| `POST /staff/orders/{orderId}/payment-confirmation` | STAFF/ADMIN xác nhận tiền đã kiểm tra | STAFF/ADMIN | `{expectedPaymentStatus:"UNPAID"}` | `200 {data:{status:"PAID",verifiedBy,verifiedAt}}` | Backend xác thực session role; lock/check UNPAID; không nhận actor/time từ client; thiếu kiểm tra `422`; lặp/đồng thời `409`. |

Chỉ cho phép một payment/order, trạng thái UNPAID→PAID. Nếu đơn PAID bị hủy, payment vẫn PAID. Quy trình hoàn tiền thực hiện ngoài ứng dụng; internal note không thay đổi payment status.

## 9. AI Recommendation

| Method / endpoint | Chức năng | Role | Request | Response / status | Validation / lỗi |
|---|---|---|---|---|---|
| `POST /ai/recommendations` | Gợi ý từ menu/verified ingredient data | CUSTOMER | `{budgetVnd?,tastePreferences?:[],avoidIngredients?:[],question?}` | `200 {data:{items:[{menuItemId,code,name,priceVnd,explanation}],warnings:[]}}` | Hạn chế chiều dài/size; Backend lấy DB context; chỉ trả menu item hiện tồn tại/được phép; giá/name dựng từ DB; không khẳng định an toàn khi dữ liệu thiếu; không thực thi tool/action. |

- Timeout/quota/provider failure: trả fallback/error code rõ ràng; menu, cart, order không phụ thuộc AI.
- Mã món lạ, món ẩn/ngừng, giá sai do LLM: không trả như dữ liệu hợp lệ.
- Không có conversation history API/table trong MVP.
- `429` cho rate limiting nếu được cấu hình; không log PII/raw secrets.

## 10. Admin dashboard – Should Have

| Method / endpoint | Chức năng | Role | Request | Response / status | Ghi chú |
|---|---|---|---|---|---|
| `GET /admin/dashboard` | Tổng quan dữ liệu vận hành thật | ADMIN | `from?`, `to?` nếu duyệt | `200 {data:{...}}` | PBI-15 Should Have; có thể hoãn sau Must Have; không dùng số giả. |

## 11. Contract decision gates

| Quyết định | API phần bị ảnh hưởng | Trạng thái |
|---|---|---|
| Category visibility A/B | Public category/menu filters, category visibility endpoint, order rejection for hidden-category dishes | PENDING OWNER DECISION; không finalize |
| VietQR manual so với SRS §4.2 | `paymentMethod`, instructions, confirmation endpoint | CP-04 PENDING APPROVAL; bật sau owner approval/config thật |
| Món ăn nổi bật trên trang chủ | Home API có field tùy chọn theo FR-01/CP-12 | PENDING OWNER CONFIRMATION; tagline ODT-08 đã xác nhận |
| Bàn thực tế | `GET` selection list có thể thiết kế; data seed thiếu | TBD |
| Ingredients/units | AI/menu response fields có thể empty/unverified | TBD; không bịa dữ liệu |
| Email provider | Email change verification delivery | TBD; token flow chưa thể e2e-test |

**Readiness:** Contract có thể review; chưa freeze endpoint/state cho category visibility và payment cho tới khi có quyết định.
