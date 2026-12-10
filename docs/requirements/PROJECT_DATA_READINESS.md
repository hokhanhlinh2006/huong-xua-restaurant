# Mức sẵn sàng dữ liệu dự án

**Trạng thái:** Chưa có một số dữ liệu nguồn; không tạo dữ liệu giả.  
**Căn cứ:** SRS v1.0, ODT-02/04/07/08/11 và Change Proposal hiện hành.  
**Quy ước:** TBD có thể dùng trong bản thiết kế nháp với nhãn rõ; không được dùng TBD làm giá trị thực khi seed, tích hợp hay demo như dữ liệu nhà hàng.

## 1. Bảng readiness theo dữ liệu

| Dữ liệu | Cần trước Database Design? | Cần trước Development? | Cần trước Integration? | Cần trước Demo? | TBD trong thiết kế được không? | Đánh giá / điều kiện |
|---|---|---|---|---|---|---|
| Danh sách bàn thực tế | Không cần để vẽ mô hình khái niệm; cần trước khi chốt mã/seed và quy tắc dữ liệu bàn | Không cần để bắt đầu cấu trúc/API động; cần trước khi hoàn thiện seed và dữ liệu kiểm thử thật | Có, trước tích hợp luồng Dine-in end-to-end | Có, nếu demo Dine-in | Có, như bảng/cấu hình rỗng và danh sách `TBD`; không tạo mã B01… như dữ liệu thật | ODT-02 chốt danh sách cấu hình trong DB, nhưng chưa có số lượng/mã. Tạo test data riêng chỉ được gắn nhãn test. |
| Thông tin ngân hàng và VietQR chính thức | Không cần nếu thiết kế config/payment entities không hard-code ngân hàng | Có trước khi hoàn thiện luồng hiển thị QR; có thể phát triển UI trạng thái không có QR | Có, trước tích hợp VietQR thật | Có, nếu demo thanh toán VietQR; nếu chưa có có thể demo cash hoặc trạng thái không cấu hình nếu chủ dự án chấp thuận | Có trong thiết kế config với placeholder rõ; không tạo QR/tài khoản giả | ODT-04 yêu cầu thông tin chính thức; STAFF/ADMIN xác nhận thủ công. Không có bank API/auto-confirm. |
| Thành phần món đã được xác minh | Không cần để thiết kế schema trạng thái/actor/time; cần chủ nhà hàng xác định nguồn và quy trình dữ liệu | Không cần để xây workflow nhập/xác minh và xử lý empty/unverified; cần trước khi nạp dữ liệu thật | Có, trước kiểm thử tích hợp AI tư vấn dị ứng bằng dữ liệu thật | Có, nếu demo allergy advice như nội dung có căn cứ; nếu chưa có phải demo rõ cảnh báo “chưa đủ dữ liệu” | Có, để trống hoặc trạng thái chưa xác minh; không tự điền ingredients/allergens | ODT-07 yêu cầu STAFF nhập, ADMIN xác minh; dữ liệu unverified không làm căn cứ an toàn. |
| Đơn vị và khẩu phần món thực tế | Không cần để thiết kế cột tùy chọn/quan hệ; cần trước khi khóa quy tắc bắt buộc/validation của menu | Cần trước khi seed/hiển thị giá trị thật cho món không phải lẩu; ODT-11 đã xác nhận lẩu là “Nồi” | Có, trước tích hợp hiển thị đầy đủ menu/AI theo khẩu phần | Có, trước demo các đơn vị/portion; nếu thiếu phải để trống và không suy diễn | Có, với nullable/TBD có kiểm soát; không dùng placeholder như dữ liệu chính thức | SRS §9 đã ghi đơn vị lẩu “nồi”; các món khác và portion chưa được cung cấp. |
| Địa chỉ nhà hàng | Không | Không theo ODT-08 hiện tại | Không | Không theo ODT-08 hiện tại | Có thể không có trường hoặc để trống; không dùng địa chỉ giả | Chỉ cần nếu chủ dự án thay đổi ODT-08 và đưa contact vào MVP. |
| Số điện thoại nhà hàng | Không | Không theo ODT-08 hiện tại | Không | Không theo ODT-08 hiện tại | Có thể không có trường hoặc để trống; không dùng số giả | Không nhầm với phone người nhận Takeaway, dữ liệu này riêng và có quy tắc ODT-09. |
| Giờ hoạt động | Không | Không theo ODT-08 hiện tại | Không | Không theo ODT-08 hiện tại | Có thể không có trường hoặc để trống; không suy diễn giới hạn giờ nhận món | ODT-03 loại kiểm tra opening hours/lead-time trong quy tắc Takeaway hiện tại. |

## 2. Ghi chú cho Database Design

- Có thể thiết kế cấu trúc khái niệm với các trường thông tin chưa có dữ liệu là nullable/TBD; phải ghi rõ giá trị, loại dữ liệu và constraint nào còn cần quyết định.
- Không thể đóng database baseline cho Dine-in nếu chưa chốt biểu diễn danh sách bàn và quan hệ với đơn; danh sách mã thực tế có thể bổ sung sau khi schema được owner chấp thuận.
- Có thể tạo mô hình ingredients/verification với trạng thái chưa xác minh, nhưng không đưa thành phần giả vào seed.
- SRS §11 là mô hình thực thể sơ bộ, không phải ERD đã duyệt.
- Category visibility còn pending, có thể ảnh hưởng trạng thái category/menu item, public query và constraints; không chốt schema/API của tính năng này cho tới owner decision.

## 3. Ghi chú cho Development, Integration và Demo

- **Development:** Có thể phát triển các luồng xử lý dữ liệu thiếu, unverified, không có QR config và danh sách bàn động. Không được thay dữ liệu thật bằng dữ liệu giả mà không gắn nhãn test.
- **Integration:** Cần danh sách bàn thật cho luồng Dine-in; bank/QR chính thức cho luồng VietQR; verified ingredient set nếu tích hợp AI allergy advice như một gợi ý có căn cứ; đơn vị menu để kiểm tra hiển thị đúng.
- **Demo:** Các trường chưa có chỉ có thể bỏ khỏi demo hoặc hiển thị trạng thái thiếu dữ liệu theo quyết định đã chốt. Không trình bày dữ liệu giả như thông tin nhà hàng thật. Demo allergy-safe phải nói rõ chưa đủ dữ liệu nếu chưa có ingredients đã xác minh.
- **Thông tin liên hệ:** Theo ODT-08 hiện hành, ba trường địa chỉ/phone/giờ hoạt động không phải điều kiện MVP và không cần thu thập để đạt demo, trừ khi chủ dự án thay đổi quyết định.

## 4. Cần chủ dự án cung cấp/xác nhận

1. Mã và số lượng bàn thật; ai cung cấp/duy trì cấu hình.
2. Thông tin ngân hàng, QR chính thức và quy tắc hiển thị sau khi có cấu hình.
3. Thành phần món được nhà hàng cung cấp và ADMIN xác minh; chưa có thì xác nhận demo cảnh báo thiếu dữ liệu.
4. Đơn vị chính thức các món không phải lẩu và khẩu phần nếu muốn hỗ trợ gợi ý theo số người.
5. Xác nhận địa chỉ/điện thoại/giờ hoạt động nằm ngoài MVP theo ODT-08 hay sẽ bổ sung dữ liệu và thay đổi phạm vi.
6. Quyết định A/B cho category visibility vì có ảnh hưởng tới mô hình trạng thái, query công khai, API, UI và test.

**Kết luận:** Có thể tiếp tục thiết kế nháp với các trường TBD được cô lập, nhưng dữ liệu bàn, bank/QR, ingredients verified và units/portion là điều kiện cho các luồng tích hợp/demo tương ứng. Thông tin liên hệ không phải blocker theo ODT-08 hiện tại.
