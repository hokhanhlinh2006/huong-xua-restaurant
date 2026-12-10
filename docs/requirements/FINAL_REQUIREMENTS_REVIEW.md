# Báo cáo rà soát cuối bộ Requirements/T003

**Ngày rà soát:** 09/12/2026  
**Trạng thái:** Báo cáo đánh giá để chủ dự án xem xét; **không phê duyệt baseline và không đánh dấu T003 hoàn thành**.  
**Phạm vi đọc:** SRS v1.0, sáu tài liệu T003, CP proposal và tài liệu legacy hiện có.  
**Kết quả:** ODT policy đã được ghi nhận; T003 **chưa sẵn sàng làm baseline được duyệt** do CP chưa phê duyệt, FR-09/category behavior chưa chốt, ODT-08/FR-01 cần diễn giải thống nhất và dữ liệu vận hành còn thiếu.

## 1. Tổng quan kết quả

Đã đọc [SRS_HOKHANHLINH.docx](/Users/khanhly/Desktop/huong-xua/SRS_HOKHANHLINH.docx), sáu tài liệu Requirements/T003, [SRS_v1.1_CHANGE_PROPOSAL.md](./SRS_v1.1_CHANGE_PROPOSAL.md) và tài liệu legacy [T003-user-stories-backlog.md](../T003-user-stories-backlog.md). Trong workspace không thấy workbook kế hoạch XLSX riêng; SMART Goals dựa trên kế hoạch 10 tuần/150 giờ đã được cung cấp trong tài liệu/yêu cầu dự án.

Chỉ tạo báo cáo đánh giá mới; không chỉnh sửa SRS v1.0, T003 hiện hành, CP hiện hành, tài liệu legacy, source code, database, API hay UI. Không có commit/push. Workspace hiện không phải Git repository nên `git status` không khả dụng.

Các kết quả cấu trúc:

- 12/12 ODT có trạng thái `RESOLVED` trong bảng ODT.
- 12/12 CP đang chờ phê duyệt (10 “Chờ phê duyệt”, 2 “Chờ chủ dự án xác nhận”); không có CP nào được chuyển APPROVED.
- Đếm ID hiện tại: 39 Story rows, 26 PBI rows, 21 TAC definitions; không phát hiện ID trùng trong các tập này.
- Kiểm tra liên kết trực tiếp: không phát hiện Story thiếu PBI, PBI triển khai thiếu TAC, hoặc PBI trỏ TAC chưa định nghĩa. Đây là kiểm tra tự động trên ID/liên kết văn bản, không phải xác nhận nội dung yêu cầu đã được owner duyệt.
- Kiểm tra liên kết hai chiều phát hiện ba sai khác giữa danh sách PBI ở Story và danh sách Story ở PBI: US-S03/PBI-10, US-A04/PBI-08 và US-C05/PBI-12. Cần xác nhận/cập nhật liên kết trước baseline.
- Cần tiếp tục rà nội dung traceability theo CP và requirement semantics; có các điểm cần cập nhật/owner decision được ghi ở báo cáo này.

## 2. Trạng thái 12 ODT và 12 CP

**ODT-01–ODT-12:** T003_Open_Decisions ghi `RESOLVED`. Những quyết định về giỏ khách, bàn, thời gian/phone Takeaway, thanh toán thủ công, refund scope, ẩn món, verification nguyên liệu, thông tin nhà hàng, hủy đơn, đơn vị/khẩu phần và profile đã được ghi lại. Dữ liệu thực tế còn thiếu không đồng nghĩa chính sách ODT còn mở.

**Lưu ý ODT-08:** Xác nhận mới nhất cung cấp tagline chính thức nhưng ODT-08 trong tài liệu chưa ghi tagline và vẫn dùng câu “chỉ hiển thị tên và giới thiệu”. Cần cập nhật tài liệu sau khi được owner cho phép/duyệt cách diễn giải; không tự đổi trạng thái ODT.

**CP-01–CP-12:** Tất cả vẫn PENDING APPROVAL. Kết quả phân loại chuyên môn:

- RECOMMENDED: CP-01, CP-02, CP-03, CP-05, CP-09, CP-10.
- NEEDS REVISION: CP-06, CP-08, CP-11, CP-12.
- NEEDS OWNER DECISION: CP-04, CP-07.
- NOT RECOMMENDED: không có CP bị đánh giá loại bỏ hoàn toàn; CP nào chưa đạt yêu cầu phải được sửa/owner quyết định, không tự bỏ khỏi danh sách.

Chi tiết ở [CP_REVIEW_REPORT.md](./CP_REVIEW_REPORT.md).

## 3. ODT-08 và FR-01

FR-01 của SRS v1.0 quy định trang chủ hiển thị **tên, tagline, giới thiệu và món nổi bật**. ODT-08 mới nhất yêu cầu tên HƯƠNG XƯA, phần giới thiệu thương hiệu; không hiển thị địa chỉ, số điện thoại, giờ hoạt động và không tạo contact giả. Tagline chính thức đã được cung cấp: **“Hương vị xưa – Trọn vẹn hôm nay.”**

- Tên và giới thiệu tương thích.
- Loại trừ contact data không mâu thuẫn FR-01.
- Tagline có trong FR-01 và đã có nội dung chính thức, nhưng tài liệu ODT-08 hiện không ghi; cụm “chỉ hiển thị tên và giới thiệu” có thể bị hiểu là loại tagline.
- Món nổi bật được FR-01 yêu cầu rõ; ODT-08 không nêu riêng món nổi bật nhưng từ “chỉ” tạo ra cách hiểu có thể loại nó. Không được tự kết luận ODT-08 cho phép hoặc loại bỏ món nổi bật.

Đề xuất giữ tagline và món nổi bật theo FR-01, hiểu ODT-08 là giới hạn thông tin liên hệ, nhưng cần chủ dự án xác nhận món nổi bật và cách dùng tagline. CP-12 phải cập nhật trước khi trình duyệt; vẫn PENDING. Chi tiết tại [ODT08_FR01_REVIEW.md](./ODT08_FR01_REVIEW.md).

## 4. FR-09 và quản lý danh mục

FR-09 hiện hành yêu cầu ADMIN thêm/sửa/ẩn danh mục và món. AC-10 nói rõ ẩn món nhưng không chỉ rõ ẩn danh mục. ODT-06 chỉ chốt hide/show món; DEC-01 nói thêm/sửa danh mục và để visibility đối chiếu. US-A02/TAC-14 mô tả toggle danh mục nhưng cách xử lý các món thuộc danh mục ẩn chưa được quyết định.

Đã lập so sánh Phương án A (ẩn/hiện danh mục và ẩn món trong danh mục khỏi CUSTOMER, giữ dữ liệu/lịch sử, ADMIN/STAFF xem nội bộ) và B (không có category hide/show trong MVP; cần thay FR-09 qua CP). Không chọn phương án thay chủ dự án. Trạng thái **PENDING OWNER CONFIRMATION**. Chi tiết tại [FR09_CATEGORY_VISIBILITY_REVIEW.md](./FR09_CATEGORY_VISIBILITY_REVIEW.md).

Ngoài ra, DEC-01/TAC-02 hiện mô tả 38 món/8 danh mục là seed, không phải hard cap và cho phép admin thêm menu/category; nội dung này có thể khác với phạm vi từng được nêu trước đó về không thêm/xóa món hoặc tạo danh mục. Cần chủ dự án xác nhận nguồn quyết định mới nhất và phạm vi có hiệu lực trước khi chốt baseline.

## 5. Dữ liệu còn thiếu

| Dữ liệu | Trạng thái | Cần trước |
|---|---|---|
| Danh sách bàn thực tế | Chưa cung cấp | Tích hợp Dine-in và demo Dine-in; không cần để vẽ khái niệm DB, nhưng cần trước seed thật |
| Ngân hàng/VietQR chính thức | Chưa cung cấp | Hoàn thiện UI/Integration VietQR và demo VietQR; không tạo QR giả |
| Thành phần món đã xác minh | Chưa cung cấp đủ | Integration AI allergy advice và demo tư vấn dựa trên dữ liệu thật; có thể phát triển empty/unverified workflow |
| Đơn vị/khẩu phần món | Lẩu “Nồi” trong SRS; các đơn vị khác/portion chưa có | Seed menu và demo hiển thị đơn vị/AI theo số người |
| Địa chỉ nhà hàng | Chưa cung cấp | Không cần theo ODT-08 hiện hành |
| Số điện thoại nhà hàng | Chưa cung cấp | Không cần theo ODT-08 hiện hành |
| Giờ hoạt động | Chưa cung cấp | Không cần theo ODT-08; ODT-03 hiện không kiểm tra opening hours |

TBD được chấp nhận trong bản thiết kế nháp, schema nullable/cấu hình và ca xử lý thiếu dữ liệu. Không được dùng TBD hoặc dữ liệu giả làm thông tin thật ở seed, integration hay demo. Xem [PROJECT_DATA_READINESS.md](./PROJECT_DATA_READINESS.md).

## 6. Story–PBI–TAC và kiểm thử tính nhất quán

ID Story/PBI/TAC không trùng theo bộ đếm hiện tại; mọi Story tác nghiệp có liên kết PBI; mọi PBI triển khai có TAC; TAC definitions là TAC-01–TAC-21.

Tuy vậy, liên kết hai chiều chưa hoàn toàn đồng nhất:

- US-S03 liệt kê PBI-09/PBI-10, nhưng PBI-10 không liệt kê US-S03.
- PBI-08 liệt kê US-A04, nhưng US-A04 không liệt kê PBI-08.
- PBI-12 liệt kê US-C05, nhưng US-C05 chỉ liệt kê PBI-02.

Không tự sửa các liên kết này trong vòng review; cần thống nhất chúng trong lần cập nhật Requirements tiếp theo.

Các nghiệp vụ trọng yếu được thể hiện trong User Stories/Backlog/TAC:

- Guest cart và merge idempotent: ODT-01, US-C03/C04, PBI-03/04, TAC-04/05.
- Dine-in chọn bàn cấu hình: ODT-02, US-C06, PBI-05, TAC-08; mã bàn thực tế vẫn thiếu.
- Takeaway time/phone: ODT-03/09, US-C07, PBI-06, TAC-09.
- VietQR xác nhận thủ công: ODT-04, US-C08/S04/A07, PBI-07, TAC-10; cần hòa giải với §4.2 và bank config.
- Refund ngoài MVP, PAID giữ trạng thái PAID khi hủy: ODT-05/10, PBI-09/W05, TAC-12/13.
- Ẩn món/no hard-delete và lịch sử đơn: ODT-06, PBI-11, TAC-02/07/14; category visibility vẫn pending.
- Ingredient verification và AI allergy safety: ODT-07, PBI-13/14, TAC-16/17; CP-08 thiếu PBI-14/TAC-17 trong cột ảnh hưởng.
- Hủy đơn: TAC-12 có owner/state/reason/audit; cần thử đủ ma trận từng state.
- Profile: ODT-12, PBI-02/12, TAC-06/15.
- Restaurant information: TAC-01 hiện theo FR-01, cần đồng bộ tagline mới và quyết định món nổi bật.
- Category visibility: TAC-14 ghi rõ owner confirmation nhưng US-A02/TAC-14 mô tả toggle như chức năng; phải chốt A/B trước baseline.

## 7. Traceability và lỗi/điểm cần cập nhật

- FR/BR/NFR/SRS AC/SRS OPEN được ánh xạ trong Traceability Matrix; cấu trúc truy nguyên cơ bản đầy đủ.
- IDs `T003-PROP-*` và `CP-*` là hai bộ mã khác nhau, không đồng số. Crosswalk ở CP report cho thấy CP-07/CP-11 chưa có mã T003-PROP riêng; không nhất thiết phải tạo mã nếu truy nguyên CP rõ, nhưng cần thống nhất cross-reference.
- CP-08 đề xuất AI chỉ dùng nguyên liệu đã xác minh nhưng danh sách ảnh hưởng thiếu PBI-14/TAC-17; cần bổ sung.
- CP-11 có liên kết FR-04/§9/AC-03 và PBI/TAC, nhưng Trace Matrix chưa nêu CP-11 rõ; CP-11 cũng cần phân biệt điều đã có trong SRS §9 (lẩu “Nồi”) với nội dung mới.
- FR-09 đang được trace tới US-A02/PBI-11/TAC-14, nhưng test/state semantics chưa hoàn chỉnh khi chưa có quyết định A/B.
- CP-12/OPEN-06 cần đồng nhất với tagline chính thức và câu hỏi món nổi bật.
- Không phát hiện Story/PBI/TAC ID trùng hay liên kết tới TAC không tồn tại. Kiểm tra tự động ID không thay thế review nghiệp vụ; các điểm trên vẫn làm baseline chưa đồng nhất hoàn toàn.

## 8. Đánh giá readiness

| Hạng mục | Mức | Lý do |
|---|---|---|
| Requirements completeness | READY WITH CONDITIONS | Core MVP có Stories/Backlog/AC; category semantics và homepage scope cần xác nhận. |
| Requirements consistency | NOT READY | ODT-08/FR-01 chưa được diễn giải thống nhất; FR-09/category visibility chưa được owner chốt; phạm vi thêm món/danh mục cần đối chiếu. |
| Requirements traceability | READY WITH CONDITIONS | IDs/links cơ bản hợp lệ; CP-08/CP-11 và crosswalk CP/T003-PROP cần chỉnh. |
| Business rules completeness | NOT READY | Quy tắc ẩn danh mục/ảnh hưởng món thuộc danh mục chưa chốt; payment §4.2 mâu thuẫn với VietQR manual CP-04. |
| Database Design readiness | NOT READY | Có thể thiết kế nháp; category visibility ảnh hưởng trạng thái/query; bàn/ingredients/payment config còn data TBD. |
| API Design readiness | NOT READY | Category visibility và xử lý hidden-category order chưa quyết; VietQR behavior cần CP-04 approval. |
| UI/UX Design readiness | READY WITH CONDITIONS | Có thể dựng wireframe nháp; home featured content, category toggles và payment QR cần chốt trước UI baseline. |
| Test Design readiness | READY WITH CONDITIONS | Có thể lập test cases conditional/blocked; test thật cần bàn, verified ingredients, payment config và category decision. |
| Development readiness | NOT READY | 12 CP chưa duyệt; ít nhất CP-04/07 và scope home/category tác động trực tiếp tới thiết kế. |

Không hạng mục nào đang bị đánh giá READY vô điều kiện khi còn quyết định ảnh hưởng thiết kế.

## 9. Câu hỏi chủ dự án cần trả lời

1. Trang chủ có hiển thị tagline chính thức không? Có hiển thị món nổi bật theo FR-01 không; ai chọn món/nội dung?
2. Chọn phương án A hay B cho ẩn/hiện danh mục? Nếu A, món thuộc danh mục ẩn xử lý thế nào đối với CUSTOMER, order API, ADMIN/STAFF và món ẩn riêng?
3. Xác nhận phạm vi quản lý menu có cho phép thêm món/tạo danh mục trong MVP không; 38 món/8 danh mục là baseline cố định hay seed mở rộng?
4. Có chấp thuận VietQR thủ công trong MVP trong khi payment gateway vẫn ngoài MVP? Cần sửa §4.2 như thế nào?
5. Phê duyệt hoặc yêu cầu sửa từng CP-01–CP-12; đặc biệt CP-04, CP-06/07, CP-08, CP-11, CP-12.
6. Cung cấp danh sách bàn thật, bank/QR chính thức, nguyên liệu đã xác minh và đơn vị/khẩu phần.
7. Xác nhận địa chỉ/phone/giờ hoạt động tiếp tục ngoài MVP theo ODT-08.

## 10. Điều kiện trước khi chốt baseline và bước tiếp theo

1. Chủ dự án trả lời câu hỏi 1–4, giải quyết các điểm trực tiếp ảnh hưởng thiết kế.
2. Cập nhật CP cần sửa và ma trận Traceability; giữ toàn bộ CP ở PENDING cho tới khi phê duyệt chính thức.
3. Sau khi chủ dự án phê duyệt CP, ban hành SRS phiên bản tiếp theo bằng quy trình riêng; không thay thế SRS v1.0 trước khi được duyệt.
4. Đồng bộ User Stories, Product Backlog, TAC và Traceability theo quyết định; không đánh dấu T003 nghiệm thu trong bước rà soát này.
5. Thu thập dữ liệu thật theo [PROJECT_DATA_READINESS.md](./PROJECT_DATA_READINESS.md), không tạo placeholder giả.
6. Chỉ sau khi category/payment/home decisions được chốt mới khóa DB/API/UI design; có thể tiếp tục bản nháp và test case không phụ thuộc dữ liệu dưới trạng thái conditional.

**Kết luận cuối:** T003 đã có bộ khung và truy nguyên hữu ích nhưng **chưa đủ điều kiện chốt baseline hoặc nghiệm thu**. Quyết định ODT được ghi nhận; CP còn pending; các câu hỏi FR-01/FR-09 và dữ liệu cần cho integration phải được xử lý trước khi khóa các thiết kế liên quan.
