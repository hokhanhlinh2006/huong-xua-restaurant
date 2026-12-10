# Spec-Driven Development

Spec-Driven Development là phát triển dựa trên đặc tả đã làm rõ trước khi code. Quy trình này giúp truy nguyên yêu cầu tới kiểm thử và tránh Agent tự lấp khoảng trống nghiệp vụ.

## 1. Luồng công việc

```text
Business Requirement
→ User Story
→ Acceptance Criteria
→ Feature Specification
→ Implementation Task
→ Test Case
→ Implementation
→ Verification
→ Review và cập nhật traceability
```

Mỗi artifact giữ ID nguồn; Feature/Task không tự tạo yêu cầu mới. Specification chưa rõ về quyền, dữ liệu, lỗi hoặc expected behavior phải chuyển thành câu hỏi cho owner.

## 2. Cổng bắt đầu

Developer chỉ bắt đầu khi **Definition of Ready (DoR)** đạt:

- Requirement/Story có nguồn và trạng thái được biết; không nhầm CP pending với approved.
- Acceptance Criteria quan sát/kiểm thử được, gồm negative và boundary phù hợp.
- Actor, quyền, preconditions, main/alternative flow, validation và error behavior đủ rõ.
- API/data dependency, file/module scope và out-of-scope được nêu.
- Quyết định ảnh hưởng trực tiếp đã chốt; test data/environment khả dụng hoặc có kế hoạch rõ.
- Task có kế hoạch test và DoD riêng.

Nếu một điều chưa đạt nhưng có thể cô lập, task ghi `BLOCKED` cho phần phụ thuộc và chỉ triển khai phần độc lập đã được duyệt. Không tự chọn nhánh thay owner.

## 3. Mẫu Feature Specification

Sao chép mẫu dưới đây cho mỗi feature; ghi `TBD` kèm owner/câu hỏi và tác động, không để trống không giải thích.

```markdown
# Feature Specification – [Feature ID]

- Tên chức năng:
- Trạng thái: DRAFT / PENDING OWNER DECISION / APPROVED
- Mục tiêu nghiệp vụ:
- Requirement ID liên quan (SRS/CP đã duyệt):
- User Story liên quan:
- Scope / Out of Scope:
- Actor và quyền truy cập:
- Dependencies / decision gates:

## Preconditions
## Main Flow
1.
## Alternative Flow
- A1:
## Business Rules
## API Requirements
- Method/path, auth/role, request/response, status/error:
## Data Requirements
- Entity/field/source/retention:
## Validation Rules
## Error Handling
## Acceptance Criteria
- AC/ID:
  - Given ...
  - When ...
  - Then ...
## Test Scenarios
- Positive:
- Negative:
- Boundary:
- Authorization/data integrity:
## Risks
## Questions / TBD
```

## 4. Mẫu Implementation Task

```markdown
# Implementation Task – [Task ID]

- Feature ID:
- Mục tiêu:
- Specification/AC được duyệt:
- Phạm vi:
- File dự kiến thay đổi (xác nhận lại trước khi sửa):
- Kế hoạch triển khai:
- Dependencies / gates:
- Test cần thực hiện (ID/lệnh):
- Acceptance Criteria:
- Out of Scope:
- Rủi ro/câu hỏi owner:
- Definition of Done:
```

“File dự kiến” là dự kiến; trước sửa phải kiểm tra file và diff thật. Nếu scope/file thay đổi đáng kể, cập nhật task hoặc xin duyệt.

## 5. Kiểm soát thay đổi và traceability

- Mỗi Test Case nối tới AC/TAC; implementation task trỏ Feature/Story/PBI.
- Bug report nối tới test, requirement và commit/PR nếu có.
- Sửa AC/API/data contract phải được review requirement/design; business change cần owner approval.
- Trước close task: kiểm tra acceptance criteria, tests, review, tài liệu/API và Traceability Matrix.
- Đánh dấu `PASS` chỉ bằng kết quả test thực tế; `BLOCKED` không phải `PASS`.

HƯƠNG XƯA hiện có T003/TAC và draft design, nhưng baseline vẫn pending. Không bắt đầu Implementation Task phụ thuộc vào CP/design chưa duyệt.
