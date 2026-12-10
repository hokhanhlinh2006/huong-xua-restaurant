# HƯƠNG XƯA – Owner Decision Pack cho Database Phase 2A

**Mục đích:** Tóm tắt các quyết định cần chủ dự án xử lý trước khi khóa Database/API design. Đây là tài liệu chuẩn bị quyết định, không tự phê duyệt nghiệp vụ hoặc Change Proposal.  
**Trạng thái hiện tại:** Chưa có lựa chọn mới được ghi nhận; thiết kế Phase 2A vẫn **NOT APPROVED FOR IMPLEMENTATION**.

## Cách dùng

1. Trả lời các câu hỏi ở cuối từng mục bằng A/B hoặc nội dung cụ thể.
2. Với CP, phê duyệt/sửa trong quy trình CP riêng; ghi rõ CP ID, phiên bản và ngày.
3. Với dữ liệu thực tế, cung cấp nguồn và người chịu trách nhiệm xác minh. Không dùng ví dụ trong tài liệu làm dữ liệu nhà hàng.
4. Chỉ cập nhật SRS/T003/DB/API sau khi có quyết định được ghi nhận.

## 1. Owner Decisions – lựa chọn nghiệp vụ cần chủ dự án

### OD-01 – Category visibility trong MVP

**Vấn đề:** SRS v1.0 FR-09 nêu ADMIN có thể ẩn danh mục; AC-10 không nêu riêng phần này. ODT-06 chỉ chốt ẩn/hiện món. `categories.status`, menu query và checkout rule vì thế chưa thể freeze.

**Tại sao cần quyết định:** Nếu API chỉ ẩn category nhưng vẫn trả món thuộc category đó, khách có thể tìm trực tiếp hoặc đặt món qua API. Nếu ẩn cả món con, phải thống nhất hành vi trên menu công khai, giỏ và order.

| Phương án | Ưu điểm | Nhược điểm |
|---|---|---|
| **A – Admin ẩn/hiện category.** Category ẩn và các món thuộc category đó không public/orderable; dữ liệu giữ nguyên. Món có `is_visible=false` riêng vẫn ẩn khi category hiện lại. | Gần FR-09 hiện hành; hữu ích khi tạm ngưng cả nhóm món. | Thêm trạng thái/endpoint, lọc nhất quán ở category, menu, AI và checkout; cần test quyền/ẩn hiện nhiều lớp. |
| **B – Không ẩn/hiện category trong MVP.** Admin chỉ thêm/sửa category; món vẫn có trạng thái ẩn riêng. | Phạm vi và query đơn giản hơn; ít ca kiểm thử hơn. | Khác với FR-09 hiện hành; cần CP được duyệt và cập nhật SRS trước khi triển khai. |

- **Ảnh hưởng Database:** A cần status/visibility cùng miền giá trị và quy tắc hiệu lực món con. B không cần toggle; cần quyết định category status concept trong SRS §11 có bỏ/giữ ra sao.
- **Ảnh hưởng chức năng:** Endpoint Admin, bộ lọc public, AI context và kiểm tra order.
- **Khuyến nghị Architect:** A khớp FR-09 hiện hành hơn; không chọn thay chủ dự án. Nếu chọn A, chốt luôn cách xử lý món con và internal view.
- **Câu hỏi xác nhận:** Chọn A hay B? Nếu A, món thuộc category ẩn có bị ẩn khỏi CUSTOMER và bị chặn checkout không, trong khi STAFF/ADMIN vẫn xem được không?

### OD-02 – Category code: có bắt buộc và ai tạo?

**Vấn đề:** SRS §11 có “mã danh mục”, nhưng SRS §9 chỉ cung cấp tên 8 danh mục và mã món; chưa có category code thực tế.

| Phương án | Ưu điểm | Nhược điểm |
|---|---|---|
| **A – Không có category code nghiệp vụ.** Dùng UUID nội bộ và tên category. | Không cần bịa mã; schema/API đơn giản. | Không đáp ứng trực tiếp trường code trong SRS §11; name không phù hợp làm ID ổn định. |
| **B – Có code bắt buộc, bất biến, unique.** Owner cung cấp 8 mã seed; ADMIN nhập mã khi tạo category mới. | Khóa business ổn định, dễ trace/API/seed; không phụ thuộc đổi tên. | Cần quy tắc mã và dữ liệu seed; Admin phải tránh trùng. |
| **C – Service tự sinh code từ tên.** | Ít thao tác cho Admin. | Collision, đổi tên/tiếng Việt, normalization và quy tắc sửa mã cần được định nghĩa; có thể tạo code ngoài ý muốn. |

- **Ví dụ chỉ để minh họa, KHÔNG phải mã chính thức:** `KV`, `MT`, `HS`, `RP`, `CN`, `CM`, `LA`, `DU` suy theo prefix món. Không dùng để seed nếu chưa được xác nhận.
- **Ảnh hưởng Database:** B cần `code NOT NULL UNIQUE`, check không rỗng và quy tắc không đổi sau khi được sử dụng. Nếu chưa có mã, migration/seed bị chặn hoặc phải thay requirement.
- **Ảnh hưởng chức năng:** Form tạo category, validation trùng code, API contract và traceability.
- **Khuyến nghị Architect:** Nếu SRS §11 giữ mã danh mục, chọn B và owner cung cấp mã; tránh sinh mã ngầm. Đây là khuyến nghị, không phải quyết định.
- **Câu hỏi xác nhận:** Có giữ category code theo SRS không? Nếu có, owner cung cấp 8 mã seed và xác nhận ADMIN phải tự nhập mã cho category mới hay dùng quy tắc khác?

### OD-03 – `spicy_level` và dữ liệu mức cay

**Vấn đề:** SRS §5.3 nói khách có thể hỏi theo mức cay; §11 liệt kê `spicy_level`. Thiết kế Phase 2A chưa có cột này vì chưa có miền giá trị hoặc dữ liệu thực.

| Phương án | Ưu điểm | Nhược điểm |
|---|---|---|
| **A – Enum/code cố định** | Kiểm tra chặt, query đơn giản. | Đổi taxonomy có thể cần migration; không được tự nghĩ ra các mức. |
| **B – Lookup table** | Cho phép quản lý mã/nhãn/thứ tự nếu nghiệp vụ cần thay đổi. | Thêm bảng/API/seed và vận hành; quá mức nếu chỉ có vài giá trị ổn định. |
| **C – Text tự do** | Dễ nhập ban đầu. | Sai chính tả/alias khiến filter và AI không ổn định; CHECK không có domain thì không giúp chuẩn hóa. |
| **D – Hoãn field/filter khỏi MVP** | Không tạo dữ liệu suy đoán. | Cần sửa/giới hạn yêu cầu AI mức cay trong SRS/T003; không thể tuyên bố hỗ trợ mức cay đầy đủ. |

- **Ảnh hưởng Database/API/UI:** Kiểu dữ liệu, miền hợp lệ, filter, Admin input, AI retrieval và tests phụ thuộc lựa chọn.
- **Khuyến nghị Architect:** Không đặt domain giả. Owner/nhà hàng xác nhận mức và nguồn dữ liệu trước; nếu danh sách cố định, CHECK/code là nhẹ nhất; nếu cần cấu hình, dùng lookup. Nếu chưa có data thì để trống và AI nói rõ không đủ thông tin.
- **Câu hỏi xác nhận:** MVP cần lọc/tư vấn mức cay không? Nếu có, ai định nghĩa các mức chính thức và cung cấp mức cho từng món?

### OD-04 – Ý nghĩa “đã xác minh” cho ingredients/allergens

**Vấn đề:** Mô hình hiện có một verification status cho cả ingredient/allergen set. Không thể phân biệt rõ “chưa có dữ liệu” với “đã kiểm tra và xác nhận không có allergen” nếu set rỗng hoặc thiếu dòng.

| Phương án | Ưu điểm | Nhược điểm |
|---|---|---|
| **A – Một xác minh cho cả bộ.** ADMIN chỉ xác nhận khi ingredient list và allergen assessment đầy đủ; empty/missing không được coi là safe. | Ít bảng/trạng thái; phù hợp MVP nhỏ. | Cần checklist/quy trình xác nhận rõ; một thay đổi làm mất hiệu lực toàn bộ set. |
| **B – Tách trạng thái ingredient và allergen.** Mỗi phần có status, người và thời gian riêng. | Phân biệt được phần đã/ chưa kiểm tra; ít nhập nhằng cho AI. | Thêm trạng thái/audit; UI/QA phức tạp hơn. |
| **C – Chỉ lưu ingredients, không kết luận allergen-safe trong MVP.** | Giảm nguy cơ biến dữ liệu thiếu thành khẳng định an toàn. | Hạn chế khả năng trả lời allergy; cần cập nhật nội dung AI/AC nếu yêu cầu hiện tại kỳ vọng tư vấn theo allergen. |

- **Ảnh hưởng Database:** Cần biểu diễn completeness/verification; cột status đơn lẻ không nên tự suy ra “không có allergens”.
- **Ảnh hưởng chức năng:** Quy trình STAFF nhập, ADMIN xác nhận; AI phải cảnh báo khi thiếu/không đầy đủ.
- **Khuyến nghị Architect:** A cho MVP nếu có checklist bắt buộc và không cho verify bộ rỗng; B nếu việc xác minh allergen độc lập với ingredient. Dù chọn phương án nào, absence of rows không đồng nghĩa absence of allergen.
- **Câu hỏi xác nhận:** Khi ADMIN bấm xác minh, có xác nhận rằng cả ingredient và allergen data đã được kiểm tra đầy đủ không? Nếu chưa có dữ liệu hoặc danh sách rỗng, hệ thống phải coi là “chưa rõ” hay “đã xác nhận không có”?

## 2. Approval Required – CP cần xử lý chính thức

ODT được ghi `RESOLVED` không tự chuyển trạng thái CP thành `APPROVED`. Tình trạng dưới đây đối chiếu [SRS_v1.1_CHANGE_PROPOSAL.md](../requirements/SRS_v1.1_CHANGE_PROPOSAL.md) và [CP_REVIEW_REPORT.md](../requirements/CP_REVIEW_REPORT.md).

### AP-01 – CP-04: CASH/VietQR thủ công

- **Vấn đề:** ODT-04 đã ghi nhận CASH/VietQR thủ công; CP-04 vẫn pending. SRS §4.2 loại “thanh toán trực tuyến qua ngân hàng/ví điện tử”, nên không thể mặc nhiên coi VietQR đã được đưa vào phạm vi.
- **Phương án:** (A) Duyệt CP-04 và sửa SRS §4.2 để tách VietQR manual khỏi gateway/auto-reconciliation; (B) không duyệt, giữ payment ngoài baseline MVP và cập nhật T003/API.
- **Ưu/nhược:** A đáp ứng ODT, nhưng cần thiết kế QR/confirmation và cấu hình thật; B giảm scope nhưng mâu thuẫn với US-C08/PBI-07/TAC-10 hiện tại nếu không cập nhật.
- **Ảnh hưởng DB/chức năng:** Chỉ A mới đưa `payments` vào baseline; cần chốt method vocabulary, trạng thái, actor/time, một payment/order, cấu hình QR và quyền xác nhận. Không tạo refund workflow; order CANCELLED vẫn có thể PAID.
- **Khuyến nghị Architect:** Không bật Payment hoặc QR trước khi có phê duyệt CP-04 và thông tin ngân hàng chính thức.
- **Câu hỏi xác nhận:** CP-04 được duyệt theo phương án nào? “VietQR thủ công” có nằm trong MVP trong khi gateway vẫn ngoài MVP không?

### AP-02 – CP-06: Menu/category scope và seed

- **Trạng thái:** CP proposal ghi “Chờ phê duyệt”; CP review mới nhất đánh giá **NEEDS REVISION**. Chưa có bằng chứng APPROVED.
- **Nội dung CP-06:** 38/8 là seed chứ không hard cap; Admin quản lý menu theo SRS; không xóa vật lý món, ẩn món giữ lịch sử. CP-06 đồng thời liên quan FR-09; CP-07 tách category visibility.
- **Mâu thuẫn cần phân xử:** Một số hướng dẫn/nguồn trước đó giới hạn thêm/xóa món hoặc tạo danh mục; DEC-01/TAC-02 lại cho phép mở rộng. CP-06 không được hiểu là đã xóa mâu thuẫn hay đã duyệt.
- **Ảnh hưởng Database/chức năng:** Seed validator, menu CRUD, category code, xóa category rỗng, indexes/API và test baseline.
- **Khuyến nghị Architect:** Sửa CP để ghi rõ thao tác nào được phép trong MVP, 38/8 là seed hay hard boundary, dish/category delete policy, và phân ranh với CP-07.
- **Câu hỏi xác nhận:** Trong MVP, ADMIN có được thêm món và tạo category mới không? 38/8 là seed ban đầu hay giới hạn? Duyệt CP-06 sau khi sửa thế nào?

### AP-03 – CP-07: Visibility danh mục

- **Trạng thái:** Chờ chủ dự án xác nhận; chưa được phê duyệt.
- **Ảnh hưởng:** DB status, public menu/category filters, checkout, admin endpoint/UI, AI context và test cases.
- **Khuyến nghị:** Gắn quyết định này với OD-01; cập nhật CP-06/07 và SRS/T003 đồng bộ, không implement một phương án ngầm.
- **Câu hỏi xác nhận:** Chọn A/B trong OD-01 và phê duyệt CP-07 sau khi nêu rõ hành vi món con?

### AP-04 – Các CP còn lại liên quan dữ liệu/truy nguyên

| CP | Tình trạng mới nhất theo CP review | Hành động trước implementation |
|---|---|---|
| CP-01/02/03/05/10 | Được review là RECOMMENDED nhưng vẫn PENDING APPROVAL trong CP proposal | Owner duyệt theo quy trình; không dùng trạng thái ODT RESOLVED để đánh dấu CP approved |
| CP-08 | NEEDS REVISION | Bổ sung PBI-14/TAC-17, định nghĩa version/completeness và invalidate behavior |
| CP-09 | RECOMMENDED, vẫn pending | Duyệt cùng rule AI chỉ dùng dữ liệu hiện verified |
| CP-11 | NEEDS REVISION | Tách thông tin đã có (lẩu “Nồi”) khỏi dữ liệu chưa có; bổ sung traceability |
| CP-12 | NEEDS REVISION | Ghi tagline chính thức và câu hỏi món nổi bật; không ảnh hưởng core DB nhưng thuộc baseline requirement |

## 3. Data Required – dữ liệu thực tế

| ID | Dữ liệu cần | Vì sao / khi nào | Yêu cầu nguồn |
|---|---|---|---|
| DATA-01 | Mã và số lượng bàn thật | Seed/integration/demo Dine-in; ODT-02 quyết định dùng danh sách cấu hình | Chủ dự án cung cấp; ví dụ B01 không phải danh sách thật |
| DATA-02 | Tài khoản ngân hàng/QR chính thức | Chỉ khi CP-04 được duyệt và triển khai VietQR | Nhà hàng cung cấp; không tạo QR/tài khoản giả |
| DATA-03 | Ingredients và allergen assessment từng món | AI allergy advice/integration; cần phân biệt thiếu dữ liệu với xác nhận không có | Nhà hàng cung cấp; ADMIN xác minh; không tự điền |
| DATA-04 | Đơn vị các món ngoài lẩu và serving size/portion | Hiển thị/AI theo khẩu phần | Nhà hàng cung cấp; lẩu “Nồi” đã có trong SRS §9; không suy ra số người |
| DATA-05 | Category codes nếu OD-02 chọn code bắt buộc | Seed và Admin category creation | Owner cung cấp mã chính thức; ví dụ trong pack chỉ minh họa |
| DATA-06 | Mức cay mỗi món nếu OD-03 giữ tính năng | AI theo mức cay | Owner/nhà hàng định nghĩa domain và nguồn dữ liệu; không bịa |
| DATA-07 | Địa chỉ/phone/giờ hoạt động nhà hàng | Không cần theo ODT-08 hiện tại; chỉ cần nếu owner đổi scope | Không dùng placeholder; không block core DB khi chưa được đưa vào MVP |

## 4. Technical Recommendations – đề xuất kỹ thuật, không phải quyết định nghiệp vụ

| ID | Đề xuất | Lý do / tác động |
|---|---|---|
| TECH-01 | Giữ UUID cho internal PK và role `VARCHAR + CHECK`; không cần bảng `roles` vì mỗi account có một role hiện hành. Đặt role/status ở service allowlist; CUSTOMER không được bind các field này. | Đơn giản hơn join role table, vẫn enforce ba role; không thay đổi nghiệp vụ. |
| TECH-02 | Đồng bộ `carts.version` với API quote: hoặc thêm version vào data dictionary/ERD/constraints (tăng khi mọi mutation), hoặc sửa API contract để bỏ expected version. Kiến trúc/API draft hiện đang dùng version. | Tránh quote/optimistic-lock contract phụ thuộc cột không có trong schema đề xuất. |
| TECH-03 | Bổ sung test cho order idempotency: cùng key/cùng payload trả order đã commit; cùng key/khác payload conflict; retry sau quote expiry; concurrent request. | DB có unique/hash nhưng Test Plan hiện mới nêu merge idempotency. |
| TECH-04 | Thêm snapshot `table_code` vào order hoặc quy định table_code không được đổi sau khi đã tham chiếu. | Đảm bảo lịch sử giữ mã bàn tại thời điểm đặt; hiện order chỉ FK tới table row có mã có thể đổi. |
| TECH-05 | Sửa ERD cardinality `ORDERS—ORDER_ITEMS` thành 0..N ở mức relational diagram và ghi invariant “order được commit phải có ≥1 line” ở service/transaction test; không cần trigger riêng cho MVP. | FK không thể tự bảo đảm parent có child row; ERD hiện vẽ 1..N. |
| TECH-06 | Dùng seed migration versioned một lần, immutable; định danh category ổn định (fixed UUID hoặc lookup theo canonical name), unique dish code; conflict validator so khớp manifest nhưng cho phép menu Admin thêm về sau. | Đảm bảo retry không duplicate, không ghi đè Admin edits và không biến `COUNT(*)=38` thành invariant vĩnh viễn. |
| TECH-07 | Không tạo global ingredient/allergen catalog khi chưa có taxonomy. Dùng nhãn do nhà hàng xác minh, nhưng chuẩn hóa casing/whitespace/alias ở application; cân nhắc master + junction table chỉ khi có dữ liệu/nhu cầu synonym thực. | Current per-version rows đơn giản nhưng free-text có thể làm match nguyên liệu cần tránh không nhất quán. |
| TECH-08 | Giữ order status history append-only; nếu cần thứ tự chắc chắn khi timestamp trùng, thêm sequence per order hoặc sort thêm khóa ổn định. | Không cần audit framework lớn; duy trì timeline có thứ tự. |
| TECH-09 | Không thêm `created_by/updated_by` hay generic audit table cho mọi bảng nếu không có yêu cầu. Nếu owner cần trace ai đổi giá/ẩn món, bổ sung actor cho menu/category hoặc audit event có scope rõ. | SRS bắt buộc actor/time cho order status và ingredient verification; chưa yêu cầu audit toàn bộ CRUD. |
| TECH-10 | Rà soát index trước khi viết migration; giữ PK/UNIQUE và query indexes thực sự dùng, bỏ index trùng/không có query như các child indexes đã được PK prefix hỗ trợ. | MVP 38 món nhỏ; giảm write overhead và tránh schema quá phức tạp. |
| TECH-11 | Bổ sung blank/name/code checks, default policy và canonical email uniqueness thành một phương án duy nhất trong Data Dictionary/Constraints trước implementation. | Tránh lựa chọn mơ hồ giữa UNIQUE email trực tiếp và lower-case index; không nhận chuỗi rỗng cho business code. |

## 5. Bảng theo dõi cuối

| ID | Nội dung | Loại | Trạng thái | Người cần xử lý |
|---|---|---|---|---|
| OD-01 | Chọn A/B category visibility và hiệu lực với món con | Owner Decision | Chưa trả lời | Chủ dự án |
| OD-02 | Category code bắt buộc/format/ai tạo | Owner Decision | Chưa trả lời | Chủ dự án |
| OD-03 | Có hỗ trợ spicy level; domain và nguồn dữ liệu | Owner Decision | Chưa trả lời | Chủ dự án / nhà hàng |
| OD-04 | Định nghĩa ý nghĩa và mức đầy đủ của ingredient/allergen verification | Owner Decision | Chưa trả lời | Chủ dự án / nhà hàng |
| AP-01 | CP-04 payment | Approval Required | PENDING APPROVAL | Chủ dự án |
| AP-02 | CP-06 menu scope | Approval Required | NEEDS REVISION; chưa approved | Chủ dự án |
| AP-03 | CP-07 category visibility | Approval Required | PENDING OWNER CONFIRMATION | Chủ dự án |
| AP-04 | CP-08/09/11/12 và CP còn pending | Approval Required | Theo bảng mục 2; chưa approved | Chủ dự án |
| DATA-01 | Danh sách mã bàn thực tế | Data Required | Chưa cung cấp | Chủ dự án / nhà hàng |
| DATA-02 | Bank/QR chính thức (nếu CP-04 duyệt) | Data Required | Chưa cung cấp | Chủ dự án / nhà hàng |
| DATA-03 | Ingredients/allergens đã xác minh | Data Required | Chưa cung cấp đủ | Nhà hàng / ADMIN |
| DATA-04 | Unit/portion đã xác minh | Data Required | Chưa cung cấp đủ | Nhà hàng |
| DATA-05 | Category codes (nếu chọn bắt buộc) | Data Required | Chờ OD-02 | Chủ dự án |
| DATA-06 | Spicy-level data (nếu giữ yêu cầu) | Data Required | Chờ OD-03 | Chủ dự án / nhà hàng |
| DATA-07 | Contact info nhà hàng | Data Required | Ngoài phạm vi theo ODT-08 hiện tại | Chủ dự án nếu đổi scope |
| TECH-01–11 | Các khuyến nghị kỹ thuật mục 4 | Technical Recommendation | Chờ cập nhật tài liệu sau owner decisions | Architect/BA |

**Không có nội dung nào trong pack được coi là đã phê duyệt.** Kết quả owner cần được ghi vào decision log/CP chính thức trước khi thay đổi schema baseline.
