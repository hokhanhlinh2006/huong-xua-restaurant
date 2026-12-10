# Báo cáo rà soát 12 Change Proposals

**Trạng thái:** Đánh giá chuyên môn, không phải phê duyệt. Cả 12 CP giữ trạng thái **PENDING APPROVAL** trong [SRS_v1.1_CHANGE_PROPOSAL.md](./SRS_v1.1_CHANGE_PROPOSAL.md).  
**Căn cứ:** SRS v1.0, ODT/DEC trong T003, sáu tài liệu T003 và nội dung CP hiện hành.  
**Giới hạn:** Chỉ tạo báo cáo; không sửa CP, SRS, code, database hay Git.

**Quy ước đánh giá:** Mỗi CP được xem xét theo nội dung SRS hiện tại, lý do/nội dung đề xuất, ODT, Story/PBI/TAC/Traceability, tác động dự kiến tới Database (DB), API, UI và QA/Test Cases, rủi ro nếu duyệt/không duyệt, phạm vi MVP và trùng lặp/mâu thuẫn. Các đánh giá tác động là dự kiến ở mức yêu cầu, không phải thiết kế kỹ thuật đã chốt.

## 1. Bảng tổng hợp

| CP | Requirement ID chính | ODT | Đánh giá | MVP? | Vấn đề chính |
|---|---|---|---|---|---|
| CP-01 | FR-06/07, BR-01/04/05, §5.1 | ODT-01 | RECOMMENDED | Có | Quy tắc hợp nhất có căn cứ; cần bảo đảm idempotency và re-confirm được truy nguyên xuyên suốt. |
| CP-02 | BR-07, OPEN-02, §5.1/§11 | ODT-02 | RECOMMENDED | Có | Danh sách bàn thật chưa có; có thể thiết kế cấu trúc, chưa thể tạo seed/demo thật. |
| CP-03 | BR-07, OPEN-03, §5.1/§11 | ODT-03/09 | RECOMMENDED | Có | Quy tắc thời gian/điện thoại rõ; cần kiểm tra đồng nhất Frontend/Backend và timezone. |
| CP-04 | OPEN-01, FR-07, §4.2/§5.1/§7/§11 | ODT-04 | NEEDS OWNER DECISION | Có, nếu duyệt | Xung đột rõ với §4.2 loại trừ thanh toán trực tuyến; phải phân biệt VietQR thủ công với payment gateway. |
| CP-05 | OPEN-04, FR-10/15, BR-11, §5.2/§11 | ODT-05/10 | RECOMMENDED | Có | Quy tắc hủy/refund nhất quán với ODT; không có refund workflow. |
| CP-06 | FR-02/09, BR-04, AC-01/10, §9 | ODT-06 | NEEDS REVISION | Có | Trộn việc seed, thay đổi menu và ẩn món; chồng lấn CP-07 và có nguy cơ lệch quyết định phạm vi add/delete/create. |
| CP-07 | FR-09, AC-10 | Chưa có ODT riêng | NEEDS OWNER DECISION | Có, quyết định trước thiết kế menu | Chưa chốt chức năng ẩn danh mục và hiệu lực với món thuộc danh mục ẩn. |
| CP-08 | FR-13, BR-10, OPEN-05, §5.3/§11 | ODT-07 | NEEDS REVISION | Có | Thiếu liên kết PBI-14/TAC-17 trong cột ảnh hưởng dù đề xuất quy định AI chỉ dùng dữ liệu được xác minh. |
| CP-09 | FR-12/13, BR-09/10, AC-11/12, §5.3 | ODT-07 | RECOMMENDED | Có | Bổ trợ CP-08; nên tránh lặp quy tắc xác minh, tập trung vào kiểm soát dữ liệu AI. |
| CP-10 | FR-05/11, BR-12, §3/§11 | ODT-12 | RECOMMENDED | Có | Profile/role scope rõ; email verification có thể cần thêm luồng và điều kiện nghiệm thu kỹ thuật. |
| CP-11 | FR-04, §9, AC-03 | ODT-11 | NEEDS REVISION | Có, theo dữ liệu thực | Phần đơn vị lẩu đã có trong §9; đơn vị còn lại/khẩu phần chưa có data. Trace Matrix chưa nêu CP-11 rõ. |
| CP-12 | FR-01, §4.1/§12 | ODT-08 | NEEDS REVISION | Có | Cần thêm tagline chính thức; chưa phân định món nổi bật. Xem [ODT08_FR01_REVIEW.md](./ODT08_FR01_REVIEW.md). |

**NOT RECOMMENDED:** Không có CP bị đánh giá loại bỏ hoàn toàn; CP nào chưa đạt yêu cầu phải được sửa hoặc chờ quyết định chủ dự án, không tự bỏ khỏi danh sách.

## 2. Phân tích từng CP

### CP-01 – Guest cart và hợp nhất giỏ

- **Requirement ID / lý do:** FR-06, FR-07, BR-01/04/05 và §5.1; SRS hiện yêu cầu giỏ/đăng nhập nhưng chưa mô tả guest localStorage, merge và idempotency. ODT-01 xác nhận các quy tắc này.
- **Đề xuất / liên kết:** Giữ guest cart, cộng quantity món trùng, giữ món riêng, merge idempotent và yêu cầu xác nhận lại khi giá đổi. US-C03/C04/US-X03; PBI-03/04; TAC-04/05/07; Trace Matrix FR-06/BR-01/05 và T003-PROP-02.
- **Ảnh hưởng dự kiến:** DB/API có thể cần nhận dạng giỏ tài khoản và chống áp dụng merge lặp; UI cần trạng thái merge/giá đổi; QA cần retry/login lặp, item trùng/khác và lỗi storage.
- **Nếu duyệt:** Rủi ro là chính sách conflict cart và tính an toàn retry chưa được đặc tả cách lưu/transaction; cần làm rõ kỹ thuật khi thiết kế. **Nếu không duyệt:** Stories/TAC hiện vượt SRS baseline và luồng khách chưa đăng nhập bị mơ hồ.
- **Phạm vi/trùng lặp:** Trong MVP; không trùng CP khác đáng kể. CP-01 có thể được đề xuất phê duyệt.
- **Phân loại:** **RECOMMENDED**.

### CP-02 – Dine-in chọn bàn cấu hình sẵn

- **Requirement ID / lý do:** BR-07/OPEN-02, §5.1/§11; ODT-02 quyết định chọn mã bàn từ danh sách DB, không nhập tự do và không làm quản lý bàn.
- **Đề xuất / liên kết:** Bàn lưu trong đơn và STAFF xem được. US-C06/US-S02; PBI-05/10; TAC-08/13; Trace Matrix OPEN-02/BR-07 và T003-PROP-03.
- **Ảnh hưởng dự kiến:** DB cần lưu mã bàn/quan hệ cấu hình; API cần trả danh sách hợp lệ và validate khi tạo đơn; UI cần chọn bàn, STAFF cần thấy bàn; QA cần mã không tồn tại/thiếu, guest và role checks.
- **Nếu duyệt:** Có thể bị chặn bởi thiếu danh sách bàn thật; không được tạo mã giả. **Nếu không duyệt:** Dine-in thiếu trường nhận diện vị trí như BR-07 yêu cầu.
- **Phạm vi/trùng lặp:** Trong MVP; không mở rộng sang sơ đồ/trạng thái/đặt bàn. Cấu trúc có thể thiết kế với dữ liệu TBD, nhưng cần danh sách thật trước seed, tích hợp và demo.
- **Phân loại:** **RECOMMENDED**, điều kiện dữ liệu thực tế trước tích hợp.

### CP-03 – Takeaway thời gian nhận và điện thoại

- **Requirement ID / lý do:** BR-07/OPEN-03, §5.1/§11; ODT-03/09 đã quy định ngày giờ tương lai Asia/Ho_Chi_Minh và định dạng/validation số di động Việt Nam.
- **Đề xuất / liên kết:** Tên, phone, thời gian nhận; parse/normalize nhất quán FE/BE. US-C07/US-S02; PBI-06/10; TAC-09/13; Trace Matrix OPEN-03/BR-07 và T003-PROP-04.
- **Ảnh hưởng dự kiến:** DB cần lưu thời điểm có múi giờ/quy ước rõ và số đã chuẩn hóa; API validate độc lập; UI cần input/format/error; QA kiểm tra quá khứ, boundary, timezone, dấu cách/gạch và đầu số.
- **Nếu duyệt:** Rủi ro chính là sai timezone/định dạng hoặc quy tắc prefix không đồng nhất. **Nếu không duyệt:** Takeaway thiếu thời gian/phone cụ thể để kiểm thử và vận hành.
- **Phạm vi/trùng lặp:** Trong MVP; không tích hợp giờ mở cửa/lead-time, không delivery.
- **Phân loại:** **RECOMMENDED**.

### CP-04 – CASH/VietQR thủ công

- **Requirement ID / lý do:** OPEN-01/FR-07 và §4.2/§5.1/§7/§11. SRS §4.2 loại trừ “thanh toán trực tuyến qua ngân hàng/ví điện tử”; ODT-04/DEC-05 mô tả CASH/VietQR thủ công.
- **Đề xuất / liên kết:** Dùng VietQR chỉ với thông tin ngân hàng chính thức; STAFF/ADMIN kiểm tra rồi xác nhận UNPAID→PAID; không gateway, auto-match hoặc receipt. US-C08/S04/A07/X04; PBI-07; TAC-10; Trace Matrix OPEN-01/FR-07 và T003-PROP-05.
- **Ảnh hưởng dự kiến:** DB cần phương thức/trạng thái/payment audit; API cần thao tác xác nhận hạn chế role; UI cần hướng dẫn QR và trạng thái; QA cần chặn CUSTOMER tự đặt PAID, thiếu bank config và trạng thái không hợp lệ.
- **Nếu duyệt:** Cần sửa §4.2 minh bạch rằng payment gateway vẫn ngoài MVP nhưng VietQR thủ công trong MVP; không có bank details thì UI không thể hiển thị QR thật. Rủi ro hiểu nhầm “online payment” còn cao. **Nếu không duyệt:** PBI-07/US-C08 và TAC-10 hiện không thể coi là baseline SRS.
- **Phạm vi/trùng lặp:** Phương thức thủ công nằm trong MVP theo đề xuất; gateway/auto-confirm ngoài MVP. Cần chủ dự án phê duyệt cách hòa giải §4.2.
- **Phân loại:** **NEEDS OWNER DECISION**.

### CP-05 – Hủy đơn và loại trừ refund workflow

- **Requirement ID / lý do:** OPEN-04, FR-10/15, BR-11, §5.2/§11; ODT-05/10 đã chốt role, trạng thái, reason và việc không có refund workflow.
- **Đề xuất / liên kết:** Customer chỉ hủy PENDING đơn mình; staff/admin áp dụng transition và reason; giữ history, không hard-delete; order CANCELLED vẫn payment PAID. US-C10/S03/A04/X04/W05; PBI-09/W05; TAC-12/13; Trace Matrix OPEN-04.
- **Ảnh hưởng dự kiến:** DB cần status history, actor/time, cancellation reason và ghi chú nội bộ tách quyền; API cần state/role validation; UI cần reason form và không lộ ghi chú; QA cần state matrix, owner, paid/unpaid và repeat cancel.
- **Nếu duyệt:** Rủi ro là ghi chú nội bộ bị hiển thị nhầm hoặc người dùng hiểu PAID là refund đã xử lý. **Nếu không duyệt:** Luồng hủy và trạng thái thanh toán đơn đã trả tiền tiếp tục mơ hồ.
- **Phạm vi/trùng lặp:** Trong MVP là hủy đơn; refund workflow/payment integration nằm ngoài MVP. Liên quan CP-04 về payment status nhưng không trùng chức năng.
- **Phân loại:** **RECOMMENDED**.

### CP-06 – Seed menu và chính sách ẩn món

- **Requirement ID / lý do:** FR-02/09, BR-04, AC-01/10, §9; ODT-06 chốt không hard-delete món và ẩn/hiện món.
- **Đề xuất / liên kết:** 38/8 là seed; admin quản lý menu theo SRS; ẩn món khỏi public/đặt hàng, giữ lịch sử. US-C02/A02/X03; PBI-01/11; TAC-02/07/14; Trace Matrix FR-02/09/AC-01/10.
- **Ảnh hưởng dự kiến:** DB cần trạng thái món và snapshot đơn; API cần filter public/validate checkout; UI quản lý status; QA kiểm tra món ẩn, history và trạng thái menu.
- **Vấn đề cần sửa trước trình duyệt:** CP-06 chạm cả FR-09 nhưng để việc category visibility cho CP-07; cần ghi ranh giới rõ để tránh hiểu CP-06 đã giải quyết danh mục. Nội dung “38 món/8 danh mục là seed, không phải giới hạn” và các TAC về thêm món/danh mục có thể xung đột với phạm vi từng được nêu “không thêm/xóa món, không tạo danh mục” nếu DEC-01 không phải quyết định thay thế cuối cùng. Không đủ căn cứ trong CP để âm thầm ưu tiên một phiên bản.
- **Nếu duyệt nguyên trạng:** Category semantics và quyền mở rộng menu chưa rõ; risk tạo scope creep. **Nếu không duyệt:** ODT-06/FR-09 không có quy tắc thống nhất cho món ẩn.
- **Phạm vi/trùng lặp:** Ẩn món nằm trong MVP; category visibility do CP-07. Cần tách/ghi rõ chính sách add item/create category và seed freeze.
- **Phân loại:** **NEEDS REVISION**.

### CP-07 – Visibility danh mục

- **Requirement ID / lý do:** FR-09/AC-10. FR-09 hiện yêu cầu ẩn danh mục; AC-10 chỉ mô tả món; DEC-01 để phạm vi visibility cần đối chiếu.
- **Đề xuất / liên kết:** Giữ FR-09 hiện hành đến khi owner đổi; nhưng yêu cầu quyết định ảnh hưởng món thuộc category hidden. US-A02; PBI-11; TAC-14; Trace Matrix FR-09/OPEN-06-like conflict.
- **Ảnh hưởng dự kiến:** DB/API/UI cần filter và permission theo phương án; QA cần test khả năng truy cập trực tiếp, order hidden category, staff/admin visibility và khôi phục hiển thị.
- **Nếu A được duyệt:** Rủi ro cascade lọc/checkout không nhất quán. **Nếu B được duyệt:** Cần thay đổi FR-09; nếu không có duyệt thì implementation B có thể vi phạm SRS.
- **Phạm vi/trùng lặp:** Trong phạm vi menu MVP nhưng không thể chốt semantics nếu không owner decision. Chồng lấn CP-06; nên chỉnh CP-06/07 thành một quyết định có ranh giới rõ.
- **Phân loại:** **NEEDS OWNER DECISION**.

### CP-08 – Quy trình nhập/xác minh nguyên liệu

- **Requirement ID / lý do:** FR-13, BR-10, OPEN-05, §5.3/§11; ODT-07 giao STAFF nhập, ADMIN xác minh, đổi dữ liệu làm mất xác minh cũ.
- **Đề xuất / liên kết:** Audit người/thời gian; AI chỉ dùng dữ liệu hiện verified. CP nêu US-S05/A05/C12; PBI-13; TAC-16, nhưng thiếu PBI-14/TAC-17 dù có yêu cầu dữ liệu chỉ được dùng trước khi AI tư vấn. Trace Matrix FR-13 nối cả PBI-13/PBI-14.
- **Ảnh hưởng dự kiến:** DB cần trạng thái verification/version/actor/time; API chỉ ADMIN xác minh, invalidate khi edit; UI staff/admin cho nhập và review; QA role, thay đổi sau verified, dữ liệu thiếu.
- **Nếu duyệt nguyên trạng:** Traceability AI gating bị thiếu trong phạm vi ảnh hưởng; rủi ro dùng thành phần đã cũ. **Nếu không duyệt:** Không có quy trình kiểm chứng đủ rõ cho allergy safety.
- **Phạm vi/trùng lặp:** Trong MVP; bổ trợ CP-09, không trùng nếu CP-08 tập trung vào quản trị dữ liệu còn CP-09 vào AI.
- **Phân loại:** **NEEDS REVISION** để thêm link PBI-14/TAC-17 và làm rõ version/invalidation.

### CP-09 – AI dùng dữ liệu menu/nguyên liệu an toàn

- **Requirement ID / lý do:** FR-12/13, BR-09/10, AC-11/12, §5.3; làm cụ thể nguyên tắc AI không bịa và không khẳng định an toàn dị ứng khi thiếu verification.
- **Đề xuất / liên kết:** Backend ground món/giá/availability và chỉ đưa dữ liệu verified; thiếu dữ liệu phải báo và khuyên hỏi nhân viên. US-C11/C12/S05/A05; PBI-13/14; TAC-16/17; Trace Matrix FR-12/13.
- **Ảnh hưởng dự kiến:** DB cần truy xuất verification hiện hành; API/context builder lọc dữ liệu và validate output; UI diễn đạt cảnh báo/nguồn; QA kiểm tra món/giá sai, unverified data, ingredient conflict, timeout.
- **Nếu duyệt:** Rủi ro là vẫn chưa định nghĩa mức chứng cứ/dữ liệu “cũ”; cần version/timestamp trong CP-08. **Nếu không duyệt:** AI có nguy cơ dùng dữ liệu thiếu/chưa xác minh hoặc tuyên bố an toàn sai.
- **Phạm vi/trùng lặp:** Trong MVP. Liên quan CP-08 nhưng phân vai được nếu nội dung không lặp quy trình admin.
- **Phân loại:** **RECOMMENDED**, với điều kiện đồng bộ định nghĩa “verified” cùng CP-08.

### CP-10 – CUSTOMER profile và quản trị STAFF

- **Requirement ID / lý do:** FR-05/11, BR-12, §3/§11; ODT-12 hạn chế trường profile và role.
- **Đề xuất / liên kết:** CUSTOMER sửa họ tên/phone, email sau xác minh, password riêng; không sửa role/status; ADMIN quản lý STAFF. US-C05/A03/A06/X01; PBI-02/12; TAC-06/15; Trace Matrix FR-05/11.
- **Ảnh hưởng dự kiến:** DB/API cần allowlist trường, email verification state, role/status control; UI profile và admin staff screens; QA mass-assignment, role escalation, email chưa xác minh, staff locked.
- **Nếu duyệt:** Rủi ro email verification flow chưa định nghĩa phương thức/token; cần xác nhận thiết kế trước API freeze. **Nếu không duyệt:** Profile/permissions vẫn chung chung, dễ có quyền cập nhật quá mức.
- **Phạm vi/trùng lặp:** Trong MVP theo ODT-12; không thêm quản lý CUSTOMER toàn diện.
- **Phân loại:** **RECOMMENDED**.

### CP-11 – Đơn vị và khẩu phần

- **Requirement ID / lý do:** FR-04, §9, AC-03; ODT-11 quy định đơn vị lẩu “Nồi”, không tự tạo khẩu phần.
- **Đề xuất / liên kết:** Chỉ hiển thị dữ liệu chính thức; không suy đoán số người; đơn vị khác/khẩu phần cần nhà hàng cung cấp. US-C02/C13; PBI-01/17; TAC-03/17. Trace Matrix liên kết FR-04/§9 nhưng không nêu CP-11 rõ.
- **Ảnh hưởng dự kiến:** DB cần cho phép đơn vị/portion nullable hoặc chưa cấu hình; API/UI không hiển thị placeholder; AI không suy diễn; QA kiểm tra dữ liệu thiếu/verified.
- **Nếu duyệt:** Rủi ro thấp; cần bảo đảm CP chỉ ghi nhận quy tắc, không coi dữ liệu thiếu là approved value. **Nếu không duyệt:** UI/AI có thể tự điền đơn vị/khẩu phần không căn cứ.
- **Phạm vi/trùng lặp:** Trong MVP là hiển thị dữ liệu có sẵn; nhập thêm đơn vị/khẩu phần thực tế phụ thuộc dữ liệu nhà hàng. Phần lẩu “Nồi” đã có ở SRS §9, nên CP cần nêu rõ nội dung mới so với nguồn.
- **Phân loại:** **NEEDS REVISION** để tách yêu cầu hiện hành khỏi thay đổi mới và bổ sung trace tới CP-11.

### CP-12 – Trang chủ và ODT-08

- **Requirement ID / lý do:** FR-01/§4.1/§12; ODT-08 giới hạn contact data nhưng wording “chỉ tên và giới thiệu” có thể loại tagline/featured dishes.
- **Đề xuất / liên kết:** Không dùng contact/placeholder chưa có căn cứ, đồng thời ghi nhận mâu thuẫn FR-01. US-C01; PBI-01; TAC-01; Trace Matrix OPEN-06.
- **Ảnh hưởng dự kiến:** DB không cần contact fields cho MVP; API/UI trang chủ cần nội dung thương hiệu và có thể cần featured items; QA kiểm tra không có contact giả và nội dung đúng baseline.
- **Nếu duyệt nguyên trạng:** Tagline chính thức mới cung cấp chưa được ghi vào CP; món nổi bật vẫn mơ hồ. **Nếu không duyệt:** FR-01 vẫn là baseline nhưng khác biệt cách hiểu ODT-08 chưa giải quyết.
- **Phạm vi/trùng lặp:** Trong MVP; không mở rộng contact info. Không trùng CP khác.
- **Phân loại:** **NEEDS REVISION**: thêm tagline chính thức, tách contact exclusion, ghi câu hỏi owner về món nổi bật. CP vẫn PENDING APPROVAL.

## 3. Crosswalk CP – mã T003-PROP

Trace Matrix dùng `T003-PROP-*` còn Change Proposal dùng `CP-*`; đây là hai hệ mã khác nhau. Không coi số thứ tự của chúng là tương đương. Crosswalk hiện có/được suy ra từ nội dung:

| CP | T003-PROP liên quan trong Trace Matrix | Ghi chú |
|---|---|---|
| CP-01 | T003-PROP-02 | Guest cart |
| CP-02 | T003-PROP-03 | Dine-in table |
| CP-03 | T003-PROP-04 | Takeaway/time |
| CP-04 | T003-PROP-05 | Payment |
| CP-05 | T003-PROP-06 | Cancellation |
| CP-06 | T003-PROP-01 | Seed/menu |
| CP-07 | Chưa có mã riêng | Category visibility cần cross-reference rõ |
| CP-08/09 | T003-PROP-08 | Ingredient verification/AI; CP-08 thiếu PBI-14/TAC-17 |
| CP-10 | T003-PROP-07 | Profile |
| CP-11 | Chưa có mã riêng | Trace Matrix cần nêu rõ |
| CP-12 | OPEN-06 / CP-12 | Trace Matrix có CP-12; không cần tạo mã T003-PROP nếu chỉ làm rõ FR-01 |

## 4. Câu hỏi/chốt trước khi duyệt

1. CP-04 có được bổ sung VietQR thủ công trong khi payment gateway vẫn ngoài MVP không? Cần sửa §4.2 ra sao?
2. Chọn A hay B cho category visibility? Nếu A, quy tắc với món trong danh mục ẩn là gì?
3. Phạm vi 38 món/8 danh mục là cố định trong MVP hay chỉ là seed ban đầu? Có được tạo thêm món/danh mục trong MVP không?
4. Chấp thuận nội dung CP-12: tagline chính thức và món nổi bật theo FR-01, hay loại mục nào?
5. Cung cấp bàn, bank/QR, verified ingredients và menu unit/portion trước các mốc trong [PROJECT_DATA_READINESS.md](./PROJECT_DATA_READINESS.md).

**Kết luận:** Không CP nào được đánh dấu APPROVED trong báo cáo này. 4 CP cần chỉnh nội dung trước trình duyệt (CP-06/08/11/12), CP-07 cần owner decision, CP-04 cần quyết định rõ xung đột phạm vi; các CP còn lại được khuyến nghị theo điều kiện nêu ở trên. Tất cả vẫn pending.
