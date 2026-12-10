# T003 – Acceptance Criteria

**Phiên bản:** 0.3 – Đã đồng bộ ODT-01–ODT-12; chờ xác nhận SRS conflict/nghiệm thu
**Mẫu:** Given (bối cảnh) – When (hành động) – Then (kết quả).  
**Mã:** `TAC-XX` chỉ dùng cho tiêu chí T003; không thay thế `AC-01`–`AC-14` chính thức của SRS.

## TAC-01 – Trang chủ (US-C01)

1. Given khách truy cập công khai, When mở trang chủ, Then thấy tên HƯƠNG XƯA, tagline, giới thiệu và món nổi bật theo FR-01.
2. Given địa chỉ/giờ hoạt động/số điện thoại chưa được cung cấp chính thức, When trang chủ hiển thị, Then không hiển thị placeholder hoặc tự tạo thông tin này.
3. Given giao diện trên desktop/mobile, When dùng trang chủ, Then nội dung tiếng Việt và thao tác chính hiển thị được, không vỡ bố cục.

## TAC-02 – Menu, seed, tìm kiếm và lọc (US-C02)

1. Given môi trường demo vừa khởi tạo, When kiểm tra seed, Then có đúng 38 món seed thuộc 8 danh mục với mã/tên/giá khớp SRS mục 9.
2. Given ADMIN thêm món/danh mục hợp lệ sau khởi tạo, When khách tải menu, Then menu mới được lấy từ backend/database; 38 món là seed ban đầu, không phải giới hạn tổng số.
3. Given khách tìm tên món, When nhập toàn bộ/một phần tên, Then chỉ trả món khớp; xử lý hoa/thường thống nhất.
4. Given khách chọn danh mục, When lọc, Then kết quả thuộc danh mục đó; khi kết hợp với từ khóa, kết quả thỏa cả hai điều kiện.
5. Given chuỗi tìm kiếm rỗng, When tìm, Then hiển thị danh sách mặc định; given không có kết quả, Then có empty state, không phải lỗi.
6. Given API menu lỗi/timeout, When tải menu, Then có error state và cách thử lại an toàn; không hiển thị dữ liệu giả.
7. Given món bị ẩn, When khách xem menu công khai, Then món không xuất hiện như món có thể đặt; given món chỉ tạm hết/không khả dụng nhưng chưa bị ẩn, Then hiển thị trạng thái phù hợp với SRS và không cho tạo đơn mới.

## TAC-03 – Chi tiết món (US-C02)

1. Given mã món tồn tại, When khách mở chi tiết, Then dữ liệu tên, mã, giá, mô tả/hình ảnh và trạng thái lấy từ dữ liệu thực; đơn vị chỉ hiển thị khi có thông tin chính thức.
2. Given món thuộc nhóm lẩu, When dữ liệu đơn vị chính thức được hiển thị, Then đơn vị là “Nồi”; không tự hiển thị số người/khẩu phần khi chưa có dữ liệu đã xác minh.
3. Given nguyên liệu/dị ứng đã được ADMIN xác minh, When hiển thị chi tiết, Then chỉ hiện dữ liệu đã xác minh.
4. Given nguyên liệu/dị ứng chưa có hoặc chưa được ADMIN xác minh, When khách xem chi tiết/hỏi về dị ứng, Then không khẳng định thành phần hoặc mức độ an toàn.
5. Given mã món không tồn tại, When mở URL/API chi tiết, Then trả không tìm thấy phù hợp, không hiển thị món giả.

## TAC-04 – Giỏ khách vãng lai (US-C03)

1. Given khách chưa đăng nhập và món đang kinh doanh, When thêm món, Then món được lưu trong giỏ localStorage mà không yêu cầu đăng nhập.
2. Given khách sửa/xóa món, When cập nhật số lượng hợp lệ hoặc xóa, Then nội dung giỏ và tổng tạm tính được cập nhật.
3. Given quantity bằng 0, âm, thập phân, chuỗi hoặc thiếu, When cập nhật, Then từ chối giá trị không hợp lệ; quantity hợp lệ phải là số nguyên dương theo BR-03.
4. Given trình duyệt tải lại trang, When khách mở lại giỏ trên cùng trình duyệt, Then giỏ còn nguyên nếu localStorage hoạt động.
5. Given localStorage bị chặn/hỏng, When lưu giỏ, Then thông báo rõ và không báo lưu thành công giả.
6. Given giỏ rỗng, When khách mở giỏ, Then hiển thị empty state.

## TAC-05 – Hợp nhất giỏ và tái xác nhận giá/availability (US-C04, US-X03)

1. Given khách có giỏ localStorage và đăng nhập thành công, When hệ thống hợp nhất với giỏ tài khoản, Then không mất dòng món và không tạo hai dòng riêng cho cùng một mã món.
2. Given cùng một món xuất hiện trong cả hai giỏ, When hợp nhất, Then cộng số lượng hai giỏ đúng một lần; món chỉ có ở một giỏ vẫn được giữ lại.
3. Given merge đã hoàn tất, When khách retry hoặc đăng nhập lại, Then số lượng không bị cộng lần hai; merge không tạo đơn hàng.
4. Given giá món thay đổi sau khi vào giỏ, When backend kiểm tra lại, Then khách thấy giá mới và phải xác nhận lại trước khi đặt; không âm thầm tạo đơn theo giá cũ.
5. Given món bị ẩn/ngừng kinh doanh sau khi vào giỏ, When hợp nhất/checkout, Then cảnh báo rõ và chặn đặt món đó; không xóa dữ liệu giỏ âm thầm.
6. Given client sửa giá/tổng tiền, When gửi hợp nhất hoặc checkout, Then backend bỏ qua giá client và dùng giá hiện thời trong database.

## TAC-06 – Tài khoản, hồ sơ và role (US-C05, US-S01, US-A03, US-A06, US-X01)

1. Given CUSTOMER cung cấp dữ liệu đăng ký hợp lệ, When đăng ký, Then tạo CUSTOMER; mật khẩu được hash và không trả ở dạng rõ.
2. Given email đã tồn tại, sai định dạng, hoặc trường bắt buộc thiếu, When đăng ký, Then từ chối và thông báo validation; không tạo bản ghi trùng.
3. Given credential đúng/sai, When đăng nhập, Then cấp phiên hợp lệ hoặc từ chối mà không tiết lộ tài khoản tồn tại hay không.
4. Given người dùng đăng xuất/phiên hết hạn, When gọi API bảo vệ, Then credential hết hiệu lực không được chấp nhận.
5. Given CUSTOMER cập nhật profile, When gửi họ tên/số điện thoại hợp lệ, Then chỉ các trường được phép được cập nhật.
6. Given CUSTOMER đổi email, When chưa hoàn tất xác minh email mới, Then email tài khoản không thay đổi; đổi mật khẩu dùng chức năng riêng.
7. Given CUSTOMER gửi payload thay đổi role hoặc trạng thái tài khoản, When backend xử lý, Then từ chối thay đổi đó.
8. Given CUSTOMER xác minh thành công email mới, When lưu thay đổi, Then email được cập nhật theo quy trình xác minh.
9. Given ADMIN tạo/sửa/khóa/mở khóa STAFF, When dữ liệu hợp lệ, Then thay đổi được lưu; CUSTOMER không thể gọi endpoint này.
10. Given ADMIN cố truy cập/quản lý hồ sơ CUSTOMER qua chức năng quản lý nhân viên, When gọi API, Then không được sửa tài khoản CUSTOMER.
11. Given STAFF/ADMIN đăng nhập, When role hợp lệ, Then chỉ truy cập chức năng đúng quyền; role sai hoặc chưa xác thực bị backend từ chối.

## TAC-07 – Quy tắc tạo đơn chung (US-C06, US-C07, US-X03)

1. Given khách chưa đăng nhập, When gọi API tạo đơn, Then backend từ chối và không tạo đơn; UI yêu cầu đăng nhập trước xác nhận.
2. Given CUSTOMER đã đăng nhập và giỏ hợp lệ, When xác nhận một trong Dine-in/Takeaway, Then backend kiểm tra món, quantity, giá và trạng thái từ database.
3. Given client gửi giá/tổng tiền giả, When tạo đơn, Then backend tính lại theo giá database; chi tiết đơn lưu snapshot tên/đơn giá/số lượng.
4. Given món không tồn tại, bị ẩn/ngừng kinh doanh hoặc hết khả dụng, When đặt, Then từ chối món/đơn theo quy tắc nguyên tử; không tạo đơn thiếu chi tiết.
5. Given quantity 0, âm, thập phân hoặc không phải số nguyên, When đặt, Then từ chối; giá 0 được phép theo BR-03, giá âm bị từ chối.
6. Given giỏ không có dòng món hợp lệ, When tạo đơn, Then từ chối và không tạo đơn.
7. Given giá/availability đổi trong lúc checkout, When backend phát hiện, Then báo dữ liệu mới và yêu cầu khách xác nhận lại; không tạo đơn trên thông tin chưa được xác nhận.
8. Given lỗi lưu Order/Order Items, When transaction thất bại, Then không lưu đơn một phần.

## TAC-08 – Dine-in và bàn (US-C06)

1. Given CUSTOMER đã đăng nhập, When chọn Dine-in, Then chỉ được chọn mã bàn trong danh sách cấu hình sẵn từ database.
2. Given mã bàn không nằm trong danh sách cấu hình hoặc bị thiếu, When tạo đơn, Then backend từ chối và không tạo đơn.
3. Given khách cố tự nhập mã bàn thay vì chọn mã có sẵn, When gửi đơn, Then backend không chấp nhận mã ngoài danh sách.
4. Given mã bàn hợp lệ, When tạo đơn, Then lưu mã bàn trong đơn và STAFF nhìn thấy mã bàn khi tiếp nhận.
5. Given danh sách bàn chưa được cung cấp, When cấu hình dữ liệu demo, Then không tự tạo số lượng hoặc mã bàn giả.
6. Given hệ thống không quản lý trạng thái bàn/trống, When chọn bàn, Then không tự tuyên bố bàn còn trống hay tạo đặt bàn.
7. Given guest chưa đăng nhập, When tạo đơn Dine-in, Then bị chặn trước khi xác nhận đơn.

## TAC-09 – Takeaway và thông tin nhận (US-C07)

1. Given CUSTOMER chọn Takeaway, When gửi đơn, Then tên người nhận, số điện thoại người nhận và thời gian dự kiến đến lấy đều được yêu cầu.
2. Given thời gian nhận không hợp lệ hoặc ở quá khứ theo Asia/Ho_Chi_Minh, When gửi đơn, Then Frontend và Backend từ chối; thời gian hợp lệ phải ở tương lai.
3. Given thời gian nhận hợp lệ, When hiển thị trên form, chi tiết đơn và STAFF, Then định dạng là `dd/MM/yyyy HH:mm`, đồng hồ 24 giờ, timezone Asia/Ho_Chi_Minh.
4. Given phone có đúng 10 chữ số, bắt đầu bằng `0` và đầu số `03`, `05`, `07`, `08` hoặc `09`, When CUSTOMER nhập, Then chấp nhận; dấu cách/gạch ngang được phép và dữ liệu lưu được chuẩn hóa còn 10 chữ số.
5. Given phone sai độ dài, sai đầu số hoặc không phải số di động Việt Nam, When gửi đơn, Then Frontend và Backend từ chối và chỉ rõ trường cần sửa.
6. Given thiếu một trong ba trường, When gửi, Then từ chối và chỉ rõ trường cần sửa.
7. Given dữ liệu hợp lệ, When tạo đơn, Then lưu thông tin trong đơn và STAFF nhìn thấy khi xử lý.
8. Given thời gian được nhập, When hiển thị, Then biểu đạt là thời gian dự kiến đến lấy, không phải cam kết tự động về thời gian món sẵn sàng.
9. Given loại nhận là khác Takeaway/Dine-in, When tạo đơn, Then backend từ chối; không có lựa chọn giao hàng.
10. Given giờ mở cửa hoặc lead-time chưa được cấu hình, When kiểm tra thời gian Takeaway, Then không tự áp dụng các giới hạn này.

## TAC-10 – Thanh toán CASH/VietQR và xác nhận thủ công (US-C08, US-S04, US-A07, US-X04)

1. Given đơn Dine-in, When chọn thanh toán, Then phương thức được phép là CASH tại quầy sau bữa ăn hoặc VIETQR.
2. Given đơn Takeaway, When chọn thanh toán, Then phương thức được phép là CASH khi nhận món hoặc VIETQR.
3. Given đơn vừa tạo, When lưu, Then trạng thái thanh toán ban đầu là UNPAID.
4. Given STAFF/ADMIN đã kiểm tra tiền mặt thực nhận hoặc giao dịch VietQR, When xác nhận đủ tiền, Then trạng thái chuyển UNPAID → PAID; lưu người xác nhận và thời điểm.
5. Given STAFF/ADMIN chưa kiểm tra VietQR hoặc chưa nhận đủ CASH, When cố xác nhận PAID, Then thao tác bị từ chối.
6. Given CUSTOMER gọi API sửa payment status/đánh dấu PAID, When gửi request, Then backend từ chối.
7. Given VietQR được chọn, When hệ thống hiển thị hướng dẫn chuyển khoản, Then thông tin dùng là QR chính thức và nội dung chuyển khoản chứa mã đơn; không yêu cầu tải biên lai.
8. Given thông tin ngân hàng/QR chính thức chưa được cấu hình, When UI hiển thị phương thức thanh toán, Then không tạo hoặc hiển thị thông tin giả.
9. Given VietQR được chọn, When thanh toán, Then không gọi API ngân hàng, không tự đối soát và không tự xác nhận PAID.
10. Given đơn PAID sau đó bị hủy, When cập nhật đơn, Then order status là CANCELLED và payment status vẫn PAID; không tạo refund status/workflow.
11. Given STAFF/ADMIN ghi chú cách xử lý hoàn tiền ngoài hệ thống, When lưu ghi chú, Then ghi chú là nội bộ và không hiển thị cho CUSTOMER.

## TAC-11 – Theo dõi, lịch sử và quyền sở hữu đơn (US-C09, US-X02)

1. Given CUSTOMER có đơn, When xem danh sách/chi tiết, Then chỉ thấy đơn thuộc tài khoản của mình.
2. Given CUSTOMER truy cập ID đơn của người khác, When gọi API trực tiếp, Then backend từ chối và không tiết lộ dữ liệu.
3. Given mã đơn không tồn tại hoặc khách chưa đăng nhập, When tra cứu, Then trả lỗi phù hợp, không trả dữ liệu khác.
4. Given trạng thái đơn thay đổi, When CUSTOMER tải lại, Then thấy trạng thái hiện hành và lịch sử phù hợp.
5. Given dòng món trong đơn, When hiển thị lịch sử, Then giá và tên dùng snapshot tại thời điểm đặt, không đổi theo menu mới.

## TAC-12 – State transition và hủy đơn (US-C10, US-S03, US-A04, US-X04)

1. Given đơn PENDING, When CUSTOMER là chủ đơn hoặc STAFF/ADMIN yêu cầu hủy, Then đơn chuyển CANCELLED và ghi người hủy/thời điểm; không yêu cầu lý do.
2. Given đơn CONFIRMED, PREPARING hoặc READY, When CUSTOMER yêu cầu tự hủy, Then từ chối và hướng dẫn liên hệ nhà hàng.
3. Given đơn CONFIRMED/PREPARING/READY, When STAFF/ADMIN hủy, Then phải nhập lý do; thiếu lý do thì từ chối.
4. Given đơn COMPLETED hoặc CANCELLED, When bất kỳ role nào yêu cầu hủy lại, Then từ chối và trạng thái không đổi.
5. Given chuyển trạng thái xử lý, When cập nhật theo luồng PENDING → CONFIRMED → PREPARING → READY → COMPLETED, Then backend chỉ nhận cạnh hợp lệ; không cho quay ngược từ COMPLETED/CANCELLED.
6. Given yêu cầu chuyển sang CANCELLED từ trạng thái đang xử lý, When role/trạng thái không thỏa quy tắc hủy, Then từ chối.
7. Given trạng thái đơn được đổi hoặc hủy, When lưu, Then ghi lịch sử gồm trạng thái cũ/mới, actor và thời điểm; lý do được lưu theo quy định ODT-10.
8. Given đơn bị hủy đã thanh toán, When xử lý hủy, Then payment status vẫn PAID; không có refund workflow/status và không xóa vật lý đơn/lịch sử.
9. Given lưu một lần đổi trạng thái, When kiểm tra history record, Then actor và thời điểm không được null/thiếu; actor lấy từ phiên xác thực và thời điểm do hệ thống ghi.
10. Given STAFF/ADMIN ghi chú về việc hoàn tiền ngoài hệ thống, When lưu, Then ghi chú chỉ nội bộ, không xuất hiện trong giao diện CUSTOMER.

## TAC-13 – Staff/Admin xem và xử lý đơn (US-S02, US-S03, US-A04, US-X04)

1. Given STAFF/ADMIN có quyền, When xem danh sách/chi tiết, Then thấy món, số lượng, snapshot giá, order type, bàn hoặc thông tin Takeaway, trạng thái thanh toán và đơn hàng cần thiết.
2. Given CUSTOMER gọi API Staff/Admin, When xem danh sách quản trị hoặc cập nhật trạng thái, Then backend từ chối.
3. Given Staff cập nhật trạng thái hợp lệ, When đọc lại, Then trạng thái và order status history khớp actor/thời điểm thao tác.
4. Given API lỗi/empty/loading, When UI nhận kết quả, Then biểu đạt đúng state và không giả thành công.
5. Given STAFF/ADMIN thêm ghi chú nội bộ, When CUSTOMER xem đơn, Then ghi chú refund nội bộ không được hiển thị cho CUSTOMER.

## TAC-14 – Quản trị món và danh mục (US-A02)

1. Given seed mới, When kiểm tra, Then có 38 món/8 danh mục chính thức; đây là dữ liệu khởi tạo, không phải hard cap.
2. Given ADMIN tạo món hợp lệ thuộc danh mục tồn tại, When lưu, Then món mới có mã duy nhất và xuất hiện theo trạng thái hiển thị.
3. Given ADMIN sửa thông tin/giá/hình ảnh hoặc ẩn/hiện món, When lưu, Then thay đổi có hiệu lực với đơn mới; snapshot đơn cũ không đổi.
4. Given ADMIN yêu cầu xóa vật lý bất kỳ món nào, When gửi API, Then từ chối; món được ẩn/hiện thay vì xóa.
5. Given ADMIN thêm/sửa danh mục, When dữ liệu hợp lệ, Then lưu thành công và menu dùng dữ liệu danh mục mới nhất.
6. Given ADMIN ẩn/hiện danh mục theo FR-09, When lưu thay đổi, Then trạng thái danh mục được cập nhật; cách xử lý món thuộc danh mục ẩn cần được chủ dự án xác nhận trước khi phát triển.
7. Given CUSTOMER gọi API đặt món đã bị ẩn, When gửi đơn, Then backend từ chối và không tạo đơn.
8. Given danh mục còn món, When ADMIN xóa, Then backend từ chối; given danh mục rỗng, When ADMIN xóa, Then cho phép theo quy tắc DEC-01.
9. Given mã món trùng, danh mục không hợp lệ, giá âm, dữ liệu bắt buộc thiếu hoặc role không phải ADMIN, When gửi API, Then backend từ chối.
10. Given giá món bằng 0, When ADMIN lưu, Then chấp nhận theo BR-03.

## TAC-15 – Quản lý tài khoản STAFF (US-A03, US-A06, US-X01)

1. Given ADMIN tạo tài khoản STAFF hợp lệ, When lưu, Then tài khoản có đúng role STAFF.
2. Given ADMIN sửa thông tin/khóa/mở khóa STAFF, When thao tác hợp lệ, Then trạng thái áp dụng; tài khoản bị khóa không truy cập API được bảo vệ.
3. Given ADMIN cố dùng màn quản lý STAFF để sửa CUSTOMER, When gọi API, Then từ chối.
4. Given CUSTOMER cố gửi role STAFF/ADMIN hoặc đổi role qua profile, When gửi request, Then role không thay đổi.
5. Given người chưa xác thực/role không phù hợp, When gọi thao tác quản trị, Then backend từ chối.

## TAC-16 – Nguyên liệu và trạng thái xác minh (US-S05, US-A05, US-C12)

1. Given STAFF nhập/cập nhật thành phần món, When lưu, Then dữ liệu được lưu ở trạng thái chưa xác minh cho đến khi ADMIN phê duyệt.
2. Given ADMIN xác minh dữ liệu, When lưu xác nhận, Then lưu ADMIN xác minh và thời điểm xác minh.
3. Given thành phần món thay đổi sau khi đã xác minh, When lưu thay đổi, Then trạng thái xác minh cũ mất hiệu lực; dữ liệu mới không được AI dùng cho đến khi ADMIN xác minh lại.
4. Given dữ liệu verified, When AI sử dụng để tư vấn, Then chỉ các dữ liệu do ADMIN xác minh được coi là căn cứ.
5. Given dữ liệu thiếu/chưa verified, When CUSTOMER hỏi về nguyên liệu cần tránh/dị ứng, Then AI không suy đoán hoặc cam kết an toàn; nêu chưa xác minh và khuyên hỏi nhân viên.
6. Given role không phải ADMIN cố xác minh dữ liệu, When gọi API, Then backend từ chối; STAFF vẫn được nhập/cập nhật thành phần.
7. Given nguyên liệu được xác nhận có trong món và khách nêu cần tránh, When AI tạo gợi ý, Then không mô tả món đó là phù hợp với yêu cầu tránh nguyên liệu.

## TAC-17 – AI Food Assistant (US-C11, US-C12, US-C13)

1. Given khách hỏi theo ngân sách, When AI trả gợi ý, Then mỗi mã/tên/giá phải khớp món đang kinh doanh trong database; tổng gợi ý không vượt ngân sách hoặc phải nói rõ không đủ lựa chọn.
2. Given khách hỏi theo khẩu vị/danh mục, When AI trả lời, Then chỉ nêu món thật và không bịa đặc tính chưa có dữ liệu xác minh.
3. Given khách nhập nguyên liệu cần tránh, When có dữ liệu verified, Then dùng dữ liệu đó để loại/đánh dấu món phù hợp; dữ liệu unverified/thiếu không được dùng để hứa món an toàn.
4. Given database có thông tin nguyên liệu chưa xác minh, When backend dựng ngữ cảnh gửi AI, Then dữ liệu chưa xác minh không được đưa vào như evidence đã xác thực.
5. Given AI trả mã món không có trong DB, món ngừng kinh doanh hoặc giá không khớp, When backend kiểm tra, Then loại kết quả sai trước khi hiển thị.
6. Given AI timeout/lỗi/quota hết, When khách hỏi, Then hiển thị fallback; menu/giỏ/đặt món vẫn hoạt động.
7. Given AI đưa ra chỉ dẫn đặt đơn/thay đổi dữ liệu, When backend xử lý, Then không thực thi thao tác giao dịch.
8. Given yêu cầu khẩu phần theo số người nhưng thiếu dữ liệu, When AI trả lời, Then nói rõ không đủ dữ liệu và không khẳng định số suất.

## TAC-18 – Dashboard, thông báo và trạng thái giao diện (US-A01, US-X05)

1. Given ADMIN mở dashboard, When có dữ liệu, Then số liệu lấy từ hệ thống thật; khi rỗng/lỗi có state tương ứng, không dùng số giả.
2. Given bất kỳ màn MVP đang tải, When chờ API, Then hiển thị loading và ngăn gửi lặp có thể tạo đơn/thanh toán trùng.
3. Given thao tác thành công/thất bại, When nhận response, Then hiển thị success/error rõ ràng.
4. Given form sai, When gửi, Then frontend hiển thị lỗi và backend vẫn validate độc lập.
5. Given viewport desktop/mobile, When chạy các luồng Must Have, Then giao diện tiếng Việt responsive và thao tác chính sử dụng được.

## TAC-19 – Bảo mật, cấu hình và bảo trì (US-X01, US-X06)

1. Given API cần đăng nhập, When gửi request không credential/hết hạn, Then từ chối.
2. Given role không đủ quyền, When gọi API trực tiếp, Then backend từ chối dù giao diện bị bỏ qua.
3. Given password, API key hoặc secret, When lưu/log/serialize, Then không lưu mật khẩu dạng rõ, không trả secret và không ghi secret vào log.
4. Given cấu hình môi trường, When chạy ứng dụng, Then dữ liệu nhạy cảm lấy từ cấu hình môi trường, không hard-code trong source.
5. Given cấu trúc dự án, When review, Then Frontend/Backend tách biệt rõ; cấu hình mẫu không chứa credential thật; các thay đổi source được quản lý bằng Git.

## TAC-20 – Hiệu năng cơ bản (US-QA02)

1. Given bộ dữ liệu demo và môi trường local thông thường, When đo menu/API cơ bản không bao gồm thời gian LLM, Then báo cáo thời gian phản hồi so với mục tiêu khoảng 2 giây của NFR-03.
2. Given đo hiệu năng, When lưu kết quả, Then ghi môi trường, dữ liệu, số lượt và cách đo; không tuyên bố đạt nếu không có kết quả đo.

## TAC-21 – QA deliverables (US-QA01)

1. Given kiểm thử MVP, When chuẩn bị hồ sơ QA, Then có Test Plan, Test Case, Test Result, Bug Report và Regression Summary.
2. Given test case, When lưu, Then có ID, title, preconditions, steps, test data, expected/actual result, status, priority và liên kết Story/TAC.
3. Given nhóm chức năng, When chọn test, Then có positive, negative, boundary, validation, authorization và exception phù hợp; API dùng Postman, UI dùng Playwright, Backend dùng JUnit.
4. Given kết quả test, When báo cáo, Then phân biệt Pass/Fail/Blocked/Not Run; không tính Blocked là Pass.

