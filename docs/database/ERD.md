# HƯƠNG XƯA – ERD đề xuất (Phase 2A)

**Trạng thái:** Draft, chờ review/phê duyệt. Bảng `payments` là conditional; category visibility chưa được quyết định. Chỉ là tài liệu, không tạo schema.

## ERD lõi

```mermaid
erDiagram
    USERS ||--o{ EMAIL_CHANGE_VERIFICATIONS : requests
    USERS ||--o| CARTS : owns
    CARTS ||--o{ CART_ITEMS : contains
    MENU_ITEMS ||--o{ CART_ITEMS : selected
    USERS ||--o{ CART_MERGE_OPERATIONS : merges
    CATEGORIES ||--o{ MENU_ITEMS : classifies
    MENU_ITEMS ||--o{ MENU_ITEM_INGREDIENT_SETS : versions
    MENU_ITEM_INGREDIENT_SETS ||--o{ MENU_ITEM_INGREDIENTS : records
    MENU_ITEM_INGREDIENT_SETS ||--o{ MENU_ITEM_ALLERGENS : records
    USERS ||--o{ MENU_ITEM_INGREDIENT_SETS : submits_or_verifies
    USERS ||--o{ ORDERS : places
    DINING_TABLES o|--o{ ORDERS : assigned_to
    ORDERS ||--|{ ORDER_ITEMS : snapshots
    MENU_ITEMS ||--o{ ORDER_ITEMS : source_item
    ORDERS ||--o{ ORDER_STATUS_HISTORY : records
    USERS ||--o{ ORDER_STATUS_HISTORY : acts
    ORDERS ||--o{ ORDER_INTERNAL_NOTES : has
    USERS ||--o{ ORDER_INTERNAL_NOTES : writes

    USERS {
      uuid id PK
      varchar email UK
      varchar password_hash
      varchar full_name
      varchar role
      varchar account_status
    }
    EMAIL_CHANGE_VERIFICATIONS {
      uuid id PK
      uuid user_id FK
      varchar requested_email
      char token_hash UK
      varchar status
      timestamptz expires_at
    }
    CATEGORIES {
      uuid id PK
      varchar code UK
      varchar name
    }
    MENU_ITEMS {
      uuid id PK
      varchar code UK
      uuid category_id FK
      numeric price_vnd
      boolean is_visible
      boolean is_available
    }
    MENU_ITEM_INGREDIENT_SETS {
      uuid id PK
      uuid menu_item_id FK
      integer version_no
      varchar verification_status
      boolean is_current
    }
    MENU_ITEM_INGREDIENTS {
      uuid ingredient_set_id PK, FK
      smallint line_no PK
      varchar ingredient_name
    }
    MENU_ITEM_ALLERGENS {
      uuid ingredient_set_id PK, FK
      smallint line_no PK
      varchar allergen_name
    }
    DINING_TABLES {
      uuid id PK
      varchar table_code UK
      boolean is_active
    }
    CARTS {
      uuid id PK
      uuid customer_id FK, UK
    }
    CART_ITEMS {
      uuid cart_id PK, FK
      uuid menu_item_id PK, FK
      integer quantity
    }
    CART_MERGE_OPERATIONS {
      uuid id PK
      uuid customer_id FK
      uuid guest_cart_id
      char request_hash
    }
    ORDERS {
      uuid id PK
      varchar order_code UK
      uuid customer_id FK
      uuid dining_table_id FK
      varchar order_type
      varchar order_status
      numeric total_vnd
      timestamptz pickup_at
    }
    ORDER_ITEMS {
      uuid id PK
      uuid order_id FK
      smallint line_no
      uuid menu_item_id FK
      varchar item_name_snapshot
      numeric unit_price_vnd
      integer quantity
      numeric line_total_vnd
    }
    ORDER_STATUS_HISTORY {
      uuid id PK
      uuid order_id FK
      uuid actor_id FK
      varchar from_status
      varchar to_status
      timestamptz changed_at
    }
    ORDER_INTERNAL_NOTES {
      uuid id PK
      uuid order_id FK
      uuid author_id FK
      text note
    }
```

`MENU_ITEM_INGREDIENT_SETS` giữ version bất biến về mặt nghiệp vụ; `is_current` chỉ có tối đa một dòng true cho mỗi menu item. Các line ingredient/allergen thuộc đúng một version. Vai trò submitter/verifier nằm trên FK users; role authorization vẫn phải do service kiểm soát.

## Payment – chỉ conditional sau CP-04 approval

```mermaid
erDiagram
    ORDERS ||--o| PAYMENTS : payment_if_approved
    USERS o|--o{ PAYMENTS : confirms
    PAYMENTS {
      uuid id PK
      uuid order_id FK, UK
      varchar method
      varchar status
      uuid verified_by FK
      timestamptz verified_at
    }
```

Không có payment table trong baseline trước khi CP-04 được duyệt. Chi tiết cột, key và CHECK proposal xem [data dictionary](./DATABASE_DATA_DICTIONARY.md) và [constraints](./DATABASE_CONSTRAINTS_AND_INDEXES.md).

## Cardinality/diễn giải

- Một user có tối đa một cart tài khoản; cart có nhiều dòng. Guest cart lưu localStorage, không xuất hiện trong ERD.
- Một category có nhiều món; mỗi món thuộc một category theo mô hình hiện tại. Category `status`/visibility chưa chốt.
- Một món có nhiều ingredient-set version; tại một thời điểm tối đa một set là current. Set có nhiều ingredient/allergen rows.
- Một customer có nhiều orders; order có ít nhất một item, nhiều status-history records và có thể có internal notes.
- Order dine-in tham chiếu một table; takeaway không tham chiếu bàn. Cột thông tin nhận món có điều kiện theo order type.
- Một payment/order tối đa một dòng chỉ ở thiết kế conditional; không mô hình hóa gateway attempts hay refunds.
