# T003 – SMART Goals

**Dự án:** HƯƠNG XƯA – AI-Powered Restaurant Management & Smart Ordering  
**Phiên bản:** 0.3 – Đã đồng bộ ODT-01–ODT-12; chờ xác nhận SRS conflict/nghiệm thu
**Nguồn lịch:** Kế hoạch 10 tuần và 150 giờ do chủ dự án xác nhận trong yêu cầu ngày 09/12/2026. Chưa tìm thấy tệp XLSX kế hoạch trong workspace.  
**Mốc tuần:** Tuần 1 là tuần bắt đầu dự án; các tuần là tuần dự án, không phải ngày lịch.

## Kế hoạch nền

| Tuần | Giai đoạn |
|---|---|
| 1–2 | Phân tích và thiết kế |
| 3–4 | Backend |
| 5–6 | Frontend |
| 7 | AI, tích hợp và ổn định MVP |
| 8–9 | Kiểm thử chức năng, API, phân quyền, AI và tự động hóa |
| 10 | Regression, sửa lỗi, báo cáo, tài liệu và demo |

Tổng năng lực dự kiến là 150 giờ (15 giờ/tuần). Story Point là ước lượng tương đối; không quy đổi thành giờ nếu chưa có dữ liệu velocity.

## Sáu mục tiêu SMART

| ID | Mục tiêu (Specific / Relevant) | Chỉ số đo lường (Measurable) | Khả thi và thời hạn (Achievable / Time-bound) |
|---|---|---|---|
| SG-01 | Hoàn tất baseline yêu cầu T003 cho MVP, hỗ trợ thiết kế, phát triển và kiểm thử có truy nguyên. | 100% User Story Must Have có ID duy nhất, Backlog Item, Acceptance Criteria TAC và nguồn SRS/PROP; ODT-01–ODT-12 có trạng thái RESOLVED và được đồng bộ; dữ liệu thực tế còn thiếu được tách riêng, không tự suy diễn. | Hoàn thành cuối Tuần 2 trong giai đoạn phân tích/thiết kế. |
| SG-02 | Hoàn thiện nền tảng Backend cho xác thực, menu, giỏ hàng, tạo đơn, kiểm tra dữ liệu, phân quyền và cấu hình an toàn. | 100% API Backend thuộc PBI Must Have PBI-01–PBI-13 có ít nhất một test case API/Unit liên kết TAC; PBI-20 có kiểm tra cấu hình/secret; các test cho auth, giá, availability, transaction và truy cập đơn chéo được thực thi; không còn lỗi Critical/High chưa xử lý ở cuối Tuần 4. | Hoàn thành cuối Tuần 4; PBI-14 AI được tích hợp ở Tuần 7 theo kế hoạch. |
| SG-03 | Hoàn thiện giao diện các luồng Frontend khách hàng, Staff và Admin Must Have, sẵn sàng cho tích hợp cuối. | 100% luồng giao diện Must Have không phụ thuộc tích hợp AI/thanh toán được kết nối API thật và có kết quả kiểm thử Playwright; gồm menu, guest cart/merge, xác thực, tạo đơn, theo dõi đơn, xử lý Staff và màn Admin cốt lõi. | Hoàn thành cuối Tuần 6; hoàn tất tích hợp AI và thanh toán thủ công trong Tuần 7 theo kế hoạch. |
| SG-04 | Tích hợp AI tư vấn dựa trên menu và dữ liệu nguyên liệu do ADMIN xác minh, đồng thời hoàn tất luồng đặt món/thanh toán thủ công. | 100% mã món trong gợi ý được kiểm tra với database; 0 gợi ý món không tồn tại được hiển thị như dữ liệu thật; test ngân sách/khẩu vị/nguyên liệu tránh và AI lỗi đều có kết quả; Cash/VietQR chỉ chuyển UNPAID → PAID sau khi STAFF/ADMIN kiểm tra và xác nhận hợp lệ. | Hoàn thành cuối Tuần 7, không tích hợp API ngân hàng hoặc xác nhận chuyển khoản tự động. |
| SG-05 | Thực hiện kiểm thử QA cho các yêu cầu Must Have và sửa lỗi trước regression cuối. | 100% test case Must Have được thực thi ít nhất một lần trong Tuần 8–9; ít nhất 95% PASS ở vòng kiểm thử chức năng trước regression; 100% lỗi Critical/High được đóng hoặc có quyết định chấp nhận rủi ro bằng văn bản; các ca phân quyền, boundary và negative đều có kết quả. | Hoàn thành cuối Tuần 9; test bị block do quyết định mở không được tính là PASS. |
| SG-06 | Hoàn tất regression, báo cáo và demo MVP có thể trình bày trong Portfolio QA. | Regression test cho 100% luồng Must Have được chạy; có Test Plan, Test Case, Test Result, Bug Report và Regression Summary; demo thành công tối thiểu một luồng CUSTOMER, STAFF và ADMIN; tổng effort không vượt kế hoạch 150 giờ nếu không được chủ dự án duyệt lại. | Hoàn thành cuối Tuần 10. |

## Quy ước đo và kiểm soát

- MoSCoW được dùng thống nhất; không dùng P0/P1 trong các mục tiêu T003.
- Mẫu số của các tỷ lệ là tập Story/Test Case Must Have đã được chủ dự án duyệt, có ID và được đưa vào baseline trước khi chạy kiểm thử.
- Test case bị block vì một quyết định mở không được tính PASS; ghi riêng là Blocked và nêu quyết định cần có.
- Mục tiêu 95% là ngưỡng cho vòng test chức năng trước regression; regression cuối không được bỏ qua lỗi Critical/High.
- Story Point không phải giờ công. Nếu tổng Story Point/effort không phù hợp 150 giờ, cần điều chỉnh phạm vi hoặc lịch trước khi cam kết; không tự quy đổi.
- Tất cả mục tiêu nằm trong Tuần 1–10. Không đánh dấu T003 hay dự án hoàn thành chỉ từ việc đạt các mục tiêu này.
