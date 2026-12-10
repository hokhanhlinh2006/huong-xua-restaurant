# HƯƠNG XƯA – Backend Architecture

**Trạng thái:** Thiết kế đề xuất – chờ duyệt; chưa viết source code.  
**Kiến trúc:** Monolithic Modular, một ứng dụng Spring Boot, PostgreSQL. Microservices, message broker và distributed transactions không thuộc MVP.

## 1. Kiến trúc tổng thể

```mermaid
flowchart LR
    Browser["Browser<br/>React + TypeScript + Tailwind"]
    API["Spring Boot Monolith<br/>REST API + Spring Security"]
    DB[("PostgreSQL")]
    LLM["LLM API<br/>External provider"]
    QA["QA tools<br/>JUnit / Postman / Playwright"]

    Browser -->|"HTTPS + session cookie + CSRF"| API
    API -->|"Spring Data JPA / transaction"| DB
    API -->|"Outbound request, sanitized menu context"| LLM
    LLM -->|"untrusted structured response"| API
    API -->|"validated response / server-owned dish data"| Browser
    QA -. "test HTTP/API" .-> API
```

## 2. Thành phần và trách nhiệm

| Thành phần | Trách nhiệm |
|---|---|
| React SPA | Hiển thị trang công khai, menu, localStorage guest cart, role-gated screens và form; client validation chỉ hỗ trợ UX, không thay Backend validation. |
| Spring Boot API | Use cases, role/ownership enforcement, validation, transaction, idempotency, state machines, consistent error response. |
| Spring Security | Cookie session authentication, CSRF protection, role/authorization rules, password hashing integration, session invalidation. |
| PostgreSQL | Nguồn dữ liệu chuẩn cho users/menu/order/payment/ingredient verification/audit và account cart. |
| AI module | Truy xuất menu/verified ingredients, giới hạn prompt context, gọi LLM, xác thực response với DB, trả dữ liệu an toàn. |
| JUnit | Unit/application/integration tests cho domain rules, repository và security. |
| Postman | API contract/authorization/negative/regression tests. |
| Playwright | E2E flows trên browser, gồm guest cart, login, order và role workflows. |

## 3. Luồng dữ liệu

### Frontend → Backend → Database

```mermaid
sequenceDiagram
    actor U as User
    participant F as React SPA
    participant B as Spring Boot API
    participant S as Application Service
    participant D as PostgreSQL
    U->>F: Chọn món/xác nhận thao tác
    F->>B: HTTPS request + session cookie + CSRF
    B->>B: Authenticate, authorize, validate DTO
    B->>S: Gọi use case
    S->>D: Query/update trong transaction
    D-->>S: Dữ liệu đã commit
    S-->>B: Kết quả miền nghiệp vụ
    B-->>F: JSON data hoặc Problem Details
    F-->>U: Hiển thị kết quả rõ ràng
```

Backend luôn tính giá từ DB, kiểm tra trạng thái món và ownership/role. Không tin role, payment status, total hoặc giá do Frontend gửi.

### AI: Frontend → Backend → LLM → Backend

```mermaid
sequenceDiagram
    actor C as CUSTOMER
    participant F as React SPA
    participant A as AI Application Service
    participant D as PostgreSQL
    participant L as LLM API
    C->>F: Câu hỏi, ngân sách/khẩu vị/nguyên liệu cần tránh
    F->>A: POST /api/v1/ai/recommendations
    A->>D: Lấy menu đang visible/available và verified ingredient version
    D-->>A: Dữ liệu menu làm nguồn sự thật
    A->>L: Prompt giới hạn + dữ liệu liên quan đã lọc
    L-->>A: Đề xuất không đáng tin cậy, có cấu trúc
    A->>D: Resolve mã món, giá, availability từ DB
    A-->>F: Trả tên/giá do Backend dựng, kèm cảnh báo dữ liệu thiếu
```

LLM không được phép tạo order, thay đổi giá/menu, xác nhận thanh toán hay quyền tài khoản. Nếu timeout/quota/error, API trả fallback có kiểm soát; menu/giỏ/đặt món vẫn hoạt động.

## 4. Backend modules và giao tiếp

| Module | Trách nhiệm | Giao tiếp nội bộ |
|---|---|---|
| `auth` | Register/login/logout, current principal, session. | Dùng `user` repository/service; không truy cập DB của module khác trực tiếp. |
| `user` | Profile, email verification, quản lý STAFF, account status. | Public application service được gọi bởi `auth`/API layer. |
| `category` | Category CRUD và visibility theo phương án owner duyệt. | `dish`/`order` gọi public query/policy interface khi quyết định A được duyệt. |
| `dish` | Menu, giá, visibility/availability, seed manifest. | `cart`, `order`, `ai` gọi `MenuQueryService`/`DishPolicy`, không dùng repository của dish trực tiếp. |
| `ingredient` | STAFF nhập dữ liệu; ADMIN xác minh theo ingredient version. | `ai` chỉ nhận verified snapshot qua service query; không lấy raw unverified rows. |
| `cart` | Account cart, item quantity, idempotent guest merge. | Merge đọc menu status/price từ `dish`; không tạo order. |
| `order` | Tạo snapshot, Dine-in/Takeaway validation, ownership, state transitions, history, notes. | Gọi `dish` để lấy authoritative prices, `cart` nếu cần xóa account cart sau order, `payment` tạo UNPAID payment. |
| `payment` | CASH/BANK_TRANSFER, manual verification, audit nếu CP-04 được duyệt. | Chỉ sau CP-04 approval, order creation tạo payment trong cùng transaction; status không điều khiển order status ngoài quy tắc đã duyệt. |
| `ai` | Menu/ingredient retrieval, provider adapter, response validation/fallback. | Gọi `dish` và `ingredient` interfaces; không truy cập repository trực tiếp. |
| `common` | Problem Details, validation, Clock, IDs, pagination, shared auditing. | Không chứa nghiệp vụ đặc thù module. |
| `config` / `security` | DB, CORS, session, CSRF, password encoder, outbound LLM config. | Cross-cutting, không chứa controller/use cases. |

Không cần event bus trong MVP; gọi application service trực tiếp. Transaction boundaries đặt tại service sở hữu use case. Không để module gọi lẫn repository nội bộ.

## 5. Package structure đề xuất

```text
com.huongxua
├── config
├── security
├── common
│   ├── api
│   ├── error
│   ├── validation
│   └── time
├── auth
│   ├── api
│   ├── application
│   ├── domain
│   └── persistence
├── user
│   ├── api
│   ├── application
│   ├── domain
│   └── persistence
├── category
├── dish
├── ingredient
├── cart
├── order
├── payment
└── ai
```

Mỗi module chỉ tạo lớp cần thiết:

- `api`: Controller, request/response DTO.
- `application`: use-case service, transaction orchestration.
- `domain`: domain rules/value types/state transition policy nếu đủ hữu ích.
- `persistence`: JPA Entity/Repository, mapper khi entity không nên lộ ra API.

Không tạo interface/repository abstraction cho mọi lớp một cách máy móc. Controller không chứa nghiệp vụ; Entity không trả trực tiếp làm response.

## 6. Authentication và authorization

- Dùng session authentication của Spring Security, không JWT + refresh token trong MVP.
- Cookie `JSESSIONID`: HttpOnly, Secure trên HTTPS, SameSite phù hợp; Frontend không lưu session token trong localStorage.
- CSRF bật cho các thao tác thay đổi dữ liệu; SPA lấy CSRF token qua endpoint riêng và gửi header.
- Login/register/logout/current-session endpoint theo [API_SPECIFICATION.md](./API_SPECIFICATION.md).
- Session invalidation khi logout và khi ADMIN khóa STAFF; role/active status kiểm tra tại Backend.
- Không có refresh endpoint. Session hết hạn yêu cầu đăng nhập lại; thời lượng idle/max session là cấu hình cần xác nhận trước deployment.
- `PasswordEncoder` của Spring Security (BCrypt hoặc encoder được chọn khi bootstrap); password không log hoặc serialize.
- Authorization theo method/service policy: role và resource ownership đều được kiểm tra. CUSTOMER chỉ đọc order của mình; STAFF/ADMIN theo quyền.
- CORS allowlist bằng `FRONTEND_ORIGINS`; không dùng wildcard với credential cookies.

## 7. Validation và transaction

- Bean Validation cho DTO; service validation cho quy tắc liên module; DB constraints giữ unique/FK/check.
- Phone Takeaway: normalize dấu cách/gạch ngang về 10 số; bắt đầu `0`, prefix `03/05/07/08/09`; FE chỉ cải thiện UX, BE là authority.
- Takeaway time: parse instant, so với `Clock` hiện tại; yêu cầu tương lai theo Asia/Ho_Chi_Minh; không áp dụng giờ mở cửa/lead time.
- Order: transaction gồm validate menu/current price → create order → snapshot items → initial history; chỉ thêm UNPAID payment nếu CP-04 được duyệt. Lỗi thì rollback toàn bộ.
- Cart merge: transaction + unique `(customer_id, guest_cart_id)` + request hash; retry không cộng quantity lần nữa.
- Order idempotency: unique `(customer_id, idempotency_key)` + canonical request hash; resolve an already committed matching request before checking quote expiry, return the existing order, and reject a different payload with `409`.
- Price confirmation: ký quote token ngắn hạn; order service kiểm chữ ký, cart version và giá/status mới nhất trong transaction. Quote thay đổi thì từ chối tạo đơn để customer xem lại và xác nhận bằng request/key mới.
- Status/payment confirm: lock/version check để chống race; append history cùng transaction.
- Ingredient update: cập nhật tập thành phần/allergen và tăng `ingredient_version` nguyên tử; verified record cũ giữ audit nhưng không còn khớp version hiện hành.

## 8. Error handling, response và logging

- Success JSON theo envelope `{ "data": ..., "meta": ... }` khi cần; không trả JPA entity.
- Error theo RFC 9457/Problem Details: `type`, `title`, `status`, `detail`, `instance`, `code`, `traceId`, optional `fieldErrors`.
- HTTP codes: 400 validation/format; 401 unauthenticated; 403 role/ownership policy; 404 resource không tồn tại/không được tiết lộ; 409 state/idempotency conflict; 422 business rule; 429 rate limited; 502/503 provider failure.
- `@RestControllerAdvice` xử lý exception đã biết; không nuốt lỗi hoặc trả 200 success-shaped fallback.
- Log structured, có correlation/trace ID, module, action result; không log password, session cookie, email verification token, bank credentials hoặc raw prompt có PII.
- Audit nghiệp vụ được lưu trong order history/payment verification/ingredient verification, không dựa duy nhất vào log file.

## 9. Configuration và môi trường

| Biến | Nội dung |
|---|---|
| `SPRING_PROFILES_ACTIVE` | Profile local/test/deployment |
| `DB_URL`, `DB_USERNAME`, `DB_PASSWORD` | PostgreSQL, lấy từ environment/secret store |
| `FRONTEND_ORIGINS` | CORS allowlist |
| `SESSION_IDLE_TIMEOUT` | Session timeout |
| `LLM_API_BASE_URL`, `LLM_API_KEY`, `LLM_MODEL` | Provider config; key không commit/log |
| `EMAIL_PROVIDER_*` | Gửi email verification; provider/secret `TBD` |
| `BANK_TRANSFER_*` | Thông tin VietQR chính thức; không cấu hình giả, chỉ bật khi chủ dự án cung cấp |
| `QUOTE_SIGNING_KEY` | Secret ký price quote; cung cấp qua secret store/environment, rotate theo quy trình; không log/commit |
| `APP_TIME_ZONE` | `Asia/Ho_Chi_Minh` cho hiển thị và nghiệp vụ; lưu DB dùng timestamptz |

Database schema được quản lý bằng migration có version (đề xuất Flyway); JPA `ddl-auto=validate`, không tự tạo/đổi schema khi chạy app.

## 10. Decision gates và phạm vi

- Category visibility (A/B): `PENDING OWNER DECISION`; không khóa status domain/public query cho tới khi duyệt.
- VietQR manual so với SRS §4.2: CP-04 `PENDING APPROVAL`; không bật VietQR thật trước khi owner duyệt và cấp config.
- Tagline HƯƠNG XƯA đã xác nhận theo ODT-08; featured items trên trang chủ vẫn pending FR-01/CP-12, không tự chọn món.
- Danh sách bàn, ingredients, unit/portion và email provider là TBD; xử lý empty/unverified an toàn.
- Không có payment gateway, auto reconciliation, refund workflow, delivery, reservation, inventory, supplier, staff scheduling, category status management theo phương án chưa duyệt, hoặc persistent AI chat.

**Đánh giá:** Phù hợp MVP monolith và một người phát triển; có thể code bootstrap/auth sau khi chủ dự án duyệt design envelope, nhưng các module menu/category/payment và AI phải chờ decision gates tương ứng.
