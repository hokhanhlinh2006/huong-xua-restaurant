# HƯƠNG XƯA – Design Review Report

**Trạng thái:** Review nội bộ cho tài liệu thiết kế; **NOT APPROVED**.  
**Tài liệu reviewed:** [DATABASE_DESIGN.md](./DATABASE_DESIGN.md), [API_SPECIFICATION.md](./API_SPECIFICATION.md), [BACKEND_ARCHITECTURE.md](./BACKEND_ARCHITECTURE.md), [API_TEST_DESIGN.md](../testing/API_TEST_DESIGN.md), [BACKEND_IMPLEMENTATION_PLAN.md](./BACKEND_IMPLEMENTATION_PLAN.md), SRS v1.0 và Requirements/T003.  
**Không triển khai:** Chưa có source code, database, migration hay API thật.

## 1. Kết luận tổng quan

Thiết kế hiện bao phủ các luồng cốt lõi và dùng modular monolith phù hợp MVP cá nhân. Mô hình giữ snapshot đơn hàng, audit status/payment/ingredient verification và idempotency; AI chỉ dùng dữ liệu menu/ingredient verified lấy từ PostgreSQL, sau đó Backend đối chiếu kết quả với DB.

Tuy vậy, đây vẫn là **design draft**. Các điểm sau chặn approval/freeze thiết kế:

1. Category visibility Option A/B và tác động món thuộc danh mục ẩn chưa được owner xác nhận.
2. CP-04/payment scope cần hòa giải với SRS v1.0 §4.2 trước khi chốt payment contract.
3. ODT-08 đã xác nhận tagline “Hương vị xưa – Trọn vẹn hôm nay.”; việc featured dishes theo FR-01 có trong MVP hay không cần owner làm rõ.
4. Phạm vi seed 38/8 và chức năng admin thêm item/category cần thống nhất với các chỉ dẫn phạm vi trước đây.
5. Dữ liệu bàn, bank/QR, ingredient verification và đơn vị/portion chưa đầy đủ cho integration/demo thật.

Không có vấn đề CRITICAL trong mô hình logic được review; các tính năng có rủi ro cao được gắn decision gates và không được xem là đã phê duyệt.

## 2. Findings theo mức độ

| ID | Mức | Finding | Tác động | Cách xử lý trước khi chốt |
|---|---|---|---|---|
| DR-01 | HIGH | Category visibility chưa có lựa chọn owner; FR-09 yêu cầu ẩn danh mục nhưng ODT/DEC chưa chốt status semantics và món con. | Schema status/check, public filters, menu API, order validation, UI, tests có thể phải đổi. | Chọn A/B; nếu A chốt cascading behavior; nếu B duyệt CP sửa FR-09. Không implement toggle trước quyết định. |
| DR-02 | HIGH | CP-04 VietQR/CASH manual đối nghịch/không rõ cách phân biệt với §4.2 “không thanh toán trực tuyến”. | Payment method field/API/UX/QA và §4.2 baseline. | Owner phê duyệt CP-04, diễn đạt rõ gateway vs VietQR thủ công; cung cấp thông tin bank/QR. |
| DR-03 | HIGH | Tagline ODT-08 đã xác nhận; featured dishes theo FR-01 vẫn chưa được giải nghĩa/đối chiếu thành quyết định nhất quán trong T003/CP-12. | Home API, PBI-01, TAC-01, test nội dung. | Giữ tagline chính thức; owner xác nhận featured items có trong MVP hay không; cập nhật CP-12/T003 sau phê duyệt. |
| DR-04 | HIGH | Tài liệu có khả năng xung đột về việc 38 món/8 danh mục là fixed menu hay seed mở rộng; Backlog/TAC/DEC-01 cho phép thêm nội dung trong khi phạm vi trước đó hạn chế. | Admin catalog endpoints, permission, seed, test baseline, schedule. | Owner xác nhận phạm vi quản trị item/category trong MVP; không thay đổi danh sách seed. |
| DR-05 | MEDIUM | Danh sách bàn, bank/QR, verified ingredients và đơn vị/portion thực tế còn thiếu. | Không thể xác thực seed/flow tích hợp/demo; có nguy cơ placeholder sai. | Tiếp tục với TBD/empty test fixtures có nhãn; thu thập dữ liệu trước các mốc trong Project Data Readiness. |
| DR-06 | MEDIUM | Email change API có đề xuất nhưng email provider/TTL/onboarding STAFF chưa chốt. | Email verification end-to-end không thể hoàn tất; email flow có thể cần sửa cấu hình. | Chọn provider và TTL, hoặc đánh dấu email-change integration blocked trước khi đưa vào baseline API. |
| DR-07 | MEDIUM | Cart/order API dùng signed price quote và idempotency. Key/hash/TTL/secret rotation cần được xác nhận trong implementation/security review. | Replay, stale quote, conflict behavior và secret handling. | Giữ unique constraints/transaction; kiểm thử retry/concurrency; chỉ log hash/trace ID, không token. |
| DR-08 | LOW | Image storage/CDN và nội dung introduction/featured content chưa xác định. | Asset URL, caching và home/menu response. | Dùng field URL tùy chọn/managed config; không đưa placeholder content vào demo. |
| DR-09 | LOW | Dashboard PBI-15 là Should Have; AI conversation persistence không có requirement MVP. | Có thể làm nở scope nếu dựng bảng/API không cần thiết. | Giữ dashboard hoãn sau Must; không tạo AI conversation table/API nếu chưa có yêu cầu. |

**CRITICAL:** Không phát hiện tại mức logical design review. Điều này không đồng nghĩa security/design đã được kiểm thử triển khai.

## 3. Checklist review

| Câu hỏi | Kết quả | Nhận xét |
|---|---|---|
| ERD đáp ứng nghiệp vụ chính? | Có, có điều kiện | Có users, category/menu, ingredient verification, table, cart/merge, orders/snapshots/history, payment, internal notes. Category status còn pending. |
| Thiếu bảng/quan hệ? | Chưa thấy thiếu bảng core | Ingredient verification version/audit và email change verification được mô hình hóa. Payment verification actor/time gộp trong `payments` vì chỉ một chuyển UNPAID→PAID; không cần bảng riêng ở MVP. |
| Dư bảng? | Không đáng kể | Không có role table (một role/user), AI conversation table hoặc payment gateway/refund entities. Email token, merge operation và internal note phục vụ yêu cầu cụ thể. |
| Có nguy cơ mất lịch sử order? | Được kiểm soát ở thiết kế | FK RESTRICT, không hard-delete món có lịch sử, snapshot code/name/price, append-only status history. Cần xác minh khi migration/implementation. |
| Phân quyền đúng? | Có ở contract draft | Customer owner-only; Staff/Admin operations; Admin-only ingredient verification; CUSTOMER không sửa role/status; tests direct API. |
| Backend validation đủ? | Có ở mức thiết kế | Role/ownership, values, phone/time, menu availability/price, category conditional, state/payment transitions, CSRF và DB constraints. |
| API đáp ứng Stories/PBI? | Cơ bản có | Auth, profile, menu, ingredients, merge, order, cancellation, payment gated, AI; dashboard optional. Traceability vẫn cần đối chiếu với baseline được duyệt. |
| API trùng chức năng? | Chưa thấy trùng nghiêm trọng | Status transition tách cancel; public/customer order reads tách staff; category visibility endpoint chỉ tồn tại nếu A. |
| Cart merge idempotent? | Có cơ chế đề xuất | Unique `(customer_id, guest_cart_id)`, request hash, transaction; cần chạy concurrent DB test. |
| Order retry có tạo duplicate? | Có cơ chế đề xuất | `(customer_id, idempotency_key)` và request hash; phải kiểm tra duplicate lookup trước quote expiry và transaction/race behavior khi code. |
| Giá lịch sử bất biến? | Có | Server prices, signed quote, transaction, order item snapshots. Quote đổi trả lỗi và yêu cầu khách xác nhận lại. |
| Ingredient change invalidates verification? | Có | `ingredient_version` tăng khi ingredient/allergen set đổi; AI chỉ dùng verification khớp version hiện tại. |
| AI có thể trả món không tồn tại? | Có defense-in-depth | Backend resolve IDs/prices/availability qua DB và loại output sai; không tin trực tiếp LLM output. |
| Có chức năng vượt MVP? | Không trong baseline | Gateway/auto-confirm/refund workflow, delivery, reservation, inventory, supplier, persistent AI history được loại. Dashboard giữ Should. |

## 4. Kiểm tra consistency giữa design docs

- **ERD/API:** Cart merge có DB unique operation key; API yêu cầu `Idempotency-Key`. Order create dùng quote token và idempotency key; DB `orders` giữ key/request hash.
- **ERD/ingredient API:** Ingredient version + verification history hỗ trợ invalidate old approval; API xác minh chỉ ADMIN.
- **ERD/AI:** AI module chỉ đọc verified version và Backend kiểm tra item/price lại từ DB.
- **ERD/order APIs:** Order snapshot, history, cancellation reason và internal notes có lưu trữ tương ứng; payment audit chỉ áp dụng nếu CP-04 được duyệt.
- **Security/API:** Session cookie + CSRF được mô tả ở architecture và API; không có refresh token endpoint vì session là cơ chế được chọn.
- **Test/plan:** Gate tests có cho category/payment khi pending; Phase 3/6/7 phụ thuộc owner decisions/data.
- **Cần kiểm tra khi triển khai:** Migration constraints, email-token cleanup, session invalidation khi khóa STAFF, payment/order state locking và signed quote expiry/key rotation.

## 5. Điều kiện bắt buộc trước khi code nghiệp vụ

1. Chủ dự án duyệt bộ design documents hoặc nêu thay đổi; hiện trạng `NOT APPROVED`.
2. Chốt A/B category visibility, hidden-category behavior và seed/menu-management scope.
3. Phê duyệt/điều chỉnh CP-04 và payment interpretation; VietQR chỉ bật khi có bank config thật.
4. Giữ tagline đã xác nhận theo ODT-08; xác nhận FR-01 có yêu cầu featured menu items trong MVP không.
5. Chọn email verification delivery/TTL nếu email-change nằm trong MVP.
6. Ghi rõ TBD và chuẩn bị dữ liệu thật trước integration; không tạo data giả.
7. Chạy API contract review/security review và cập nhật T003 traceability sau khi baseline requirements được duyệt.

## 6. Mức sẵn sàng và bước kế tiếp

- **Thiết kế:** đủ để chủ dự án review; chưa đủ để khóa schema/API.
- **Backend code readiness hiện tại:** **NOT READY** cho module Category, payment, homepage content và các API chịu ảnh hưởng của quyết định pending.
- Sau khi thiết kế được duyệt, **Phase 1 – Spring Boot/PostgreSQL foundation** là phase đầu tiên phù hợp; Auth/Profile có thể theo sau. Không triển khai category visibility hoặc payment trước khi có quyết định tương ứng.
- Không có test runtime trong review vì chưa có ứng dụng. Báo cáo đánh giá tài liệu và checklist, không tuyên bố API/DB hoạt động.

**Kết luận:** Design draft có thể dùng làm cơ sở review, nhưng **không APPROVED**. Việc bắt đầu code Backend theo kế hoạch cần chủ dự án duyệt design và giải quyết các gate HIGH trước.
