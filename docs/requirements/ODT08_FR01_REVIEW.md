# Rà soát ODT-08 và FR-01

**Trạng thái:** Phân tích; nội dung diễn giải trang chủ vẫn **PENDING OWNER CONFIRMATION**.  
**Nguồn:** SRS v1.0, FR-01; ODT-08 theo xác nhận mới nhất của chủ dự án; T003/TAC-01 và Change Proposal CP-12.  
**Lưu ý:** Báo cáo này không sửa SRS v1.0, ODT-08 hay CP-12 và không phê duyệt thay đổi nào.

## 1. Nội dung hiện tại của FR-01

FR-01 trong SRS v1.0 quy định: **“Hệ thống hiển thị tên, tagline, giới thiệu và món nổi bật của HƯƠNG XƯA.”**

Tagline chính thức chủ dự án cung cấp là:

> Hương vị xưa – Trọn vẹn hôm nay.

FR-01 không nêu địa chỉ, điện thoại, giờ hoạt động hay thông tin liên hệ. FR-01 cũng không chỉ rõ món nào được chọn làm món nổi bật, số lượng món hoặc cách lựa chọn.

## 2. Nội dung ODT-08

Theo xác nhận mới nhất, ODT-08 yêu cầu:

- Chỉ hiển thị tên HƯƠNG XƯA.
- Hiển thị phần giới thiệu thương hiệu.
- Chưa hiển thị địa chỉ, số điện thoại hoặc giờ hoạt động.
- Không tạo thông tin liên hệ giả.

Tài liệu hiện hành [T003_Open_Decisions.md](./T003_Open_Decisions.md) ghi ODT-08 là `RESOLVED`, nhưng phần quyết định hiện tại không nêu tagline chính thức và còn diễn đạt “chỉ hiển thị tên và giới thiệu”. Vì vậy nội dung lưu trong tài liệu chưa phản ánh đầy đủ xác nhận mới về tagline.

## 3. Phân loại nội dung trang chủ

| Nhóm nội dung | Căn cứ hiện có | Đánh giá |
|---|---|---|
| Thông tin thương hiệu | ODT-08 yêu cầu tên HƯƠNG XƯA; FR-01 yêu cầu tên và tagline. | Tên tương thích. Tagline chính thức đã được cung cấp; cụm “chỉ hiển thị tên” có thể vô tình loại tagline nếu hiểu theo nghĩa giới hạn. |
| Nội dung giới thiệu | FR-01 và ODT-08 đều yêu cầu giới thiệu. | Tương thích. Không có nội dung giới thiệu cụ thể trong tài liệu để tự điền. |
| Nội dung thực đơn | FR-02/FR-03 quy định thực đơn, tìm kiếm và lọc; SRS §4.1 có trang thực đơn riêng. | Phạm vi thực đơn công khai đã có căn cứ. FR-01 không yêu cầu toàn bộ thực đơn xuất hiện trên trang chủ. |
| Món ăn nổi bật | FR-01 yêu cầu rõ “món nổi bật”. ODT-08 không nêu riêng món nổi bật, nhưng dùng từ “chỉ”. | Có thể mâu thuẫn về phạm vi: FR-01 yêu cầu, còn ODT-08 có thể bị hiểu là giới hạn trang chủ chỉ còn tên và giới thiệu. Không thể kết luận ODT-08 cho phép hay loại bỏ món nổi bật nếu chưa xác nhận cách diễn giải. |
| Thông tin liên hệ | ODT-08 loại địa chỉ, số điện thoại, giờ hoạt động khi chưa có dữ liệu chính thức; FR-01 không yêu cầu các trường này. | Tương thích. Không cần placeholder hay dữ liệu giả. |

## 4. Điểm tương thích và điểm có thể mâu thuẫn

**Tương thích**

- Tên nhà hàng và phần giới thiệu xuất hiện trong cả hai yêu cầu.
- Không hiển thị thông tin liên hệ chưa có căn cứ phù hợp với SRS v1.0; FR-01 không yêu cầu những trường đó.
- Tagline chính thức hiện đã có giá trị cụ thể, không cần tạo tagline giả.

**Có thể mâu thuẫn**

- FR-01 yêu cầu tagline; cách diễn đạt “chỉ hiển thị tên và giới thiệu” có thể bị hiểu là loại tagline.
- FR-01 yêu cầu món nổi bật; ODT-08 không nói trực tiếp mục này nhưng chữ “chỉ” có thể loại nó.
- T003/TAC-01 hiện theo FR-01, trong khi ODT-08 hiện hành thiếu tagline và chưa làm rõ món nổi bật.

## 5. Phương án diễn giải đề xuất (không phải quyết định)

Để giữ nguyên FR-01 và ODT-08 trong phạm vi có thể dung hòa, đề xuất diễn giải:

1. Trang chủ hiển thị tên **HƯƠNG XƯA**, tagline **“Hương vị xưa – Trọn vẹn hôm nay.”** và phần giới thiệu thương hiệu.
2. Trang chủ hiển thị món nổi bật theo FR-01, trừ khi chủ dự án xác nhận loại nội dung này khỏi MVP. Không tự chọn món nổi bật khi chưa có tiêu chí/nội dung được xác nhận.
3. ODT-08 giới hạn riêng thông tin liên hệ: không hiển thị địa chỉ, số điện thoại, giờ hoạt động hoặc placeholder khi chưa có dữ liệu chính thức.
4. Không diễn giải yêu cầu trang chủ thành hiển thị toàn bộ menu; trang thực đơn vẫn theo FR-02/FR-03.

Đây là phương án giảm mâu thuẫn theo nguyên tắc giữ FR-01 hiện hành; **không phải phê duyệt**. Nếu chủ dự án muốn bỏ món nổi bật hoặc tagline, cần sửa yêu cầu qua CP và phê duyệt phiên bản SRS tiếp theo.

## 6. Ảnh hưởng đến CP-12 và tài liệu liên quan

CP-12 đang `PENDING APPROVAL` và ghi nhận xung đột tiềm tàng giữa ODT-08 và FR-01. Trước khi trình phê duyệt, đề xuất sửa nội dung CP-12 để:

- Bổ sung tagline chính thức vào nội dung đề xuất.
- Nêu tách biệt việc không hiển thị thông tin liên hệ.
- Giữ “món nổi bật” theo FR-01 trong phương án mặc định, nhưng yêu cầu chủ dự án xác nhận rõ nếu muốn loại bỏ.
- Cập nhật các liên kết US-C01/PBI-01/TAC-01 và Traceability OPEN-06 sau khi có quyết định.

Không chỉnh CP-12 trong vòng rà soát này; việc sửa phải được chủ dự án xem xét. T003/TAC-01 cũng cần cập nhật sau khi baseline được duyệt, không cập nhật âm thầm trước phê duyệt.

## 7. Câu hỏi cần chủ dự án xác nhận

1. Trang chủ có hiển thị tagline chính thức **“Hương vị xưa – Trọn vẹn hôm nay.”** không? Báo cáo đề xuất có, để đáp ứng FR-01.
2. Trang chủ có tiếp tục hiển thị **món nổi bật** theo FR-01 không, hay ODT-08 loại bỏ nội dung này?
3. Nếu có món nổi bật, chủ dự án sẽ chọn món/cách chọn và cung cấp nội dung/ảnh chính thức theo quy trình nào?
4. Xác nhận ODT-08 chỉ cấm thông tin liên hệ chưa được xác minh, hay có ý định giới hạn toàn bộ trang chủ chỉ còn tên và giới thiệu?

**Trạng thái kết luận:** ODT-08 được xác nhận về thông tin liên hệ và nội dung thương hiệu; quan hệ với tagline/món nổi bật cần chủ dự án làm rõ. CP-12 vẫn **PENDING APPROVAL**.
