# Mẫu thực thi Feature

Sao chép file/mẫu này cho từng feature/task. Không coi mẫu là phê duyệt nghiệp vụ; mọi item chưa chốt ghi `TBD/PENDING OWNER DECISION`.

## Thông tin task

```text
Task ID:
Feature ID / tên:
Người yêu cầu / owner:
Trạng thái: DRAFT / READY / BLOCKED / IN PROGRESS / REVIEW / DONE
Mục tiêu:
Requirement ID / phiên bản nguồn:
User Story / PBI:
Acceptance Criteria ID:
Scope:
Out of Scope:
Dependencies / decision gates:
Rủi ro:
Câu hỏi owner:
```

## BƯỚC 1 – Lập kế hoạch

- Xác định behavior, actor, requirement và kết quả mong đợi.
- Chọn file/module dự kiến; xác nhận lại từ workspace trước khi sửa.
- Nêu phụ thuộc, rollout/compatibility, out-of-scope và Definition of Done.

## BƯỚC 2 – Chuẩn bị context

- Đọc `AGENTS.md`, Knowledge Map và tài liệu liên quan đúng version.
- Đọc module/callers/tests/config bị ảnh hưởng; không nạp repo không cần thiết.
- Liệt kê quyết định đã chốt, stale docs, CP pending và dữ liệu TBD.

## BƯỚC 3 – Viết Specification

- Hoàn thiện Feature Specification theo [SPEC_DRIVEN_DEVELOPMENT.md](./SPEC_DRIVEN_DEVELOPMENT.md).
- Mô tả actor/quyền, precondition, main/alternative flow, business rules.
- Chốt API/data/validation/error handling và AC Given–When–Then.
- Dừng/yêu cầu owner nếu có nhiều cách hiểu nghiệp vụ.

## BƯỚC 4 – Thiết kế kiểm thử

```text
Test ID | Priority | Preconditions/Data | Steps | Expected | Type | Trace link
```

- Bao gồm positive, negative, boundary, authorization và data integrity.
- Test data thật phải được cho phép; test data synthetic phải gắn nhãn.
- Xác định test bị chặn bởi CP/dữ liệu/config và không tính Blocked là Pass.

## BƯỚC 5 – Implementation

- Chỉ bắt đầu sau DoR.
- Dùng TDD khi có behavior logic; thay đổi nhỏ/tài liệu có thể dùng kiểm tra phù hợp.
- Sửa đúng scope; không cài tool/dependency hay đổi API/schema/business rule ngoài phê duyệt.
- Ghi rõ file thực tế thay đổi và lý do lệch khỏi kế hoạch.

## BƯỚC 6 – Verification

```text
Command/tool:
Environment/version:
Test IDs:
Result/exit code:
Evidence location (không chứa secret/PII):
Failures/Blocked/Not Run:
```

- Kiểm tra scripts/config thực tế trước chạy.
- Không tuyên bố build/test đạt nếu chưa chạy hoặc kết quả không rõ.

## BƯỚC 7 – Code Review

- Reviewer đọc diff thật theo [CODE_REVIEW_WORKFLOW.md](./CODE_REVIEW_WORKFLOW.md).
- Ghi findings, severity và trạng thái fix.
- Self-review phải được đánh dấu; không thay thế independent review khi cần.

## BƯỚC 8 – Regression

- Liệt kê luồng/module/test có nguy cơ bị ảnh hưởng và kết quả chạy lại.
- Nếu không chạy được, ghi nguyên nhân và người chấp nhận rủi ro; không giả pass.

## BƯỚC 9 – Documentation

- Cập nhật API/technical docs, runbook, Knowledge Map và Traceability khi bị ảnh hưởng.
- Không sửa SRS/CP gốc hoặc đổi trạng thái approval ngoài task được duyệt.

## BƯỚC 10 – Báo cáo

```text
Files changed:
Behavior delivered:
Tests/build run and actual results:
Review findings and disposition:
Known issues:
Open decisions/data:
Acceptance criteria status:
```

## BƯỚC 11 – Owner approval

- Trình evidence/risks và chờ owner duyệt các thay đổi cần phê duyệt.
- Chỉ chuyển `DONE` khi DoD đạt và approval cần thiết đã có.
- Không commit/push/deploy nếu không được yêu cầu rõ.
