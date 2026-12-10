# HƯƠNG XƯA – Thiết kế seed data

**Trạng thái:** Manifest theo SRS v1.0; giá là giá mẫu demo, chưa phải giá bán thương mại. Chưa tạo seed SQL hoặc nạp database. CP-06 còn pending; seed 38/8 được giữ nguyên và không hàm ý menu bị giới hạn.

## 1. Nguyên tắc

- Dữ liệu baseline chính thức là đúng 8 danh mục và 38 món dưới đây, theo SRS v1.0 §9. Không thêm, xóa, đổi tên, đổi mã hoặc đổi giá.
- Không khôi phục “Lẩu cá chua cay”. Không tạo category code, table code, ingredient/allergen, serving portion, ngân hàng hoặc QR giả.
- Giá lưu `NUMERIC(19,0)` VND. Mã/tên/giá seed phải được kiểm tra chính xác.
- Unit chỉ ghi khi có nguồn: lẩu là “Nồi”; các món khác để NULL cho đến khi nhà hàng xác nhận đơn vị. Không suy diễn khẩu phần.
- Category code không có trong manifest SRS. Cần owner cung cấp hoặc quyết định cách lưu trước khi đòi code NOT NULL; không tạo code giả.
- Thông tin liên hệ nhà hàng và category visibility không thuộc seed mặc định.

## 2. Manifest category/dish

| Category | Code | Dish code | Tên món chính xác | Giá mẫu (VND) | Unit |
|---|---|---|---|---:|---|
| Khai vị | TBD | KV001 | Gỏi cuốn tôm thịt | 45000 | TBD |
| Khai vị | TBD | KV002 | Nem rán truyền thống | 55000 | TBD |
| Khai vị | TBD | KV003 | Đậu phụ chiên sả | 45000 | TBD |
| Khai vị | TBD | KV004 | Bánh bột lọc | 50000 | TBD |
| Món thịt | TBD | MT001 | Thịt kho tàu | 95000 | TBD |
| Món thịt | TBD | MT002 | Thịt rang cháy cạnh | 95000 | TBD |
| Món thịt | TBD | MT003 | Gà rang gừng | 115000 | TBD |
| Món thịt | TBD | MT004 | Sườn rim mặn ngọt | 125000 | TBD |
| Món thịt | TBD | MT005 | Ba chỉ rang riềng | 105000 | TBD |
| Cá và hải sản | TBD | HS001 | Cá kho tộ | 110000 | TBD |
| Cá và hải sản | TBD | HS002 | Cá chiên sốt mắm | 125000 | TBD |
| Cá và hải sản | TBD | HS003 | Tôm rang thịt | 145000 | TBD |
| Cá và hải sản | TBD | HS004 | Ngao hấp sả | 95000 | TBD |
| Rau và món phụ | TBD | RP001 | Rau muống xào tỏi | 45000 | TBD |
| Rau và món phụ | TBD | RP002 | Ngọn su su xào tỏi | 55000 | TBD |
| Rau và món phụ | TBD | RP003 | Rau củ luộc kho quẹt | 75000 | TBD |
| Rau và món phụ | TBD | RP004 | Cải xào nấm | 55000 | TBD |
| Rau và món phụ | TBD | RP005 | Cà pháo mắm tôm | 35000 | TBD |
| Rau và món phụ | TBD | RP006 | Dưa cải muối | 25000 | TBD |
| Canh và món nước | TBD | CN001 | Canh cua rau đay | 65000 | TBD |
| Canh và món nước | TBD | CN002 | Canh chua cá | 85000 | TBD |
| Canh và món nước | TBD | CN003 | Canh sườn nấu chua | 75000 | TBD |
| Canh và món nước | TBD | CN004 | Canh bí nấu tôm | 55000 | TBD |
| Cơm và món ăn no | TBD | CM001 | Cơm trắng | 15000 | TBD |
| Cơm và món ăn no | TBD | CM002 | Cơm rang dưa bò | 75000 | TBD |
| Cơm và món ăn no | TBD | CM003 | Cơm sườn nướng | 85000 | TBD |
| Cơm và món ăn no | TBD | CM004 | Cơm gà xối mỡ | 75000 | TBD |
| Cơm và món ăn no | TBD | CM005 | Xôi gà | 65000 | TBD |
| Lẩu | TBD | LA001 | Lẩu riêu cua bắp bò | 329000 | Nồi |
| Lẩu | TBD | LA002 | Lẩu gà lá é | 299000 | Nồi |
| Lẩu | TBD | LA003 | Lẩu hải sản | 399000 | Nồi |
| Lẩu | TBD | LA004 | Lẩu bò nhúng dấm | 329000 | Nồi |
| Lẩu | TBD | LA005 | Lẩu gà nấm | 299000 | Nồi |
| Đồ uống và tráng miệng | TBD | DU001 | Trà sen | 35000 | TBD |
| Đồ uống và tráng miệng | TBD | DU002 | Trà đào | 35000 | TBD |
| Đồ uống và tráng miệng | TBD | DU003 | Nước ép cam | 40000 | TBD |
| Đồ uống và tráng miệng | TBD | DU004 | Chè hạt sen | 45000 | TBD |
| Đồ uống và tráng miệng | TBD | DU005 | Quất mật ong | 30000 | TBD |

**Đối soát:** 8 tên danh mục duy nhất; số món theo thứ tự: 4, 5, 4, 6, 4, 5, 5, 5; tổng 38. 38 dish codes đều khác nhau. Mọi giá nguyên VND. `TBD` trong cột category code/unit là thiếu dữ liệu, không phải giá trị để insert.

## 3. Cách nạp và kiểm tra (đề xuất cho migration sau khi duyệt)

1. Nạp category theo tên chính xác, dùng UUID nội bộ do migration/app sinh; không giả định tên category là mã nghiệp vụ.
2. Nạp menu item bằng dish code để liên kết đúng category; dùng giá integer VND, unit NULL ngoại trừ 5 món lẩu = `Nồi`.
3. Migration seed chạy một lần dưới Flyway. Không cập nhật giá/tên/category của row đã có khi rerun để tránh ghi đè thay đổi của ADMIN.
4. `ON CONFLICT DO NOTHING` không đủ để báo thành công: sau insert phải so sánh toàn bộ manifest và fail migration/validator nếu code tồn tại nhưng category/name/price sai.
5. Chạy validator độc lập: đúng 8 category names, đúng 38 codes, mã không trùng, từng tên/giá/category khớp, không có code ngoài manifest trong seed baseline, không có “Lẩu cá chua cay”; unit chỉ được điền theo dữ liệu đã phê duyệt.
6. Phân biệt seed baseline và dữ liệu được ADMIN thêm sau đó. Không dùng `COUNT(*)=38` làm invariant vĩnh viễn sau khi admin CRUD được cho phép.

## 4. Không thuộc seed

- Không tạo user mặc định/password, bàn giả (kể cả B01), ingredients/allergens, dữ liệu verified, địa chỉ/điện thoại/giờ hoạt động, ngân hàng/QR hoặc thông tin phục vụ/khẩu phần.
- Không tự seed category status/visibility. Nếu owner chọn phương án category visibility, default và trạng thái ban đầu cần được ghi trong quyết định.
- Không seed `payments`; CP-04 pending.
