# SDLC Workflow – vòng đời phát triển phần mềm

SDLC (Software Development Life Cycle – vòng đời phát triển phần mềm) của HƯƠNG XƯA đi theo:

```text
PLAN → SPECIFY → DESIGN → IMPLEMENT → REVIEW → TEST
→ FIX BUG → REGRESSION → INTEGRATE → DEPLOY → MONITOR
```

Mỗi bước có điều kiện vào/ra; trạng thái pending không được coi là hoàn tất.

## 1. Các giai đoạn

| Bước | Điều kiện bắt đầu | Công việc và tài liệu đầu ra | Điều kiện hoàn thành / phê duyệt |
|---|---|---|---|
| **PLAN** | Có mục tiêu và người quyết định | Phạm vi, ưu tiên, dependency, estimate/risk, Task ID | Scope và capacity rõ; owner duyệt thay đổi scope/lịch. |
| **SPECIFY** | Requirement source được xác định | Story, Business Rules, AC, Feature Specification, câu hỏi/TBD | DoR đạt; owner chốt behavior nghiệp vụ chưa rõ; CP pending vẫn là gate. |
| **DESIGN** | Spec đủ rõ | ERD/API/module/security/UI decisions và design review | Tương thích yêu cầu; quyết định kỹ thuật/owner gates được ghi; owner duyệt design baseline trước code feature. |
| **IMPLEMENT** | Task đạt DoR và design đã duyệt | Code/test theo task, migration chỉ ở môi trường cho phép | Acceptance behavior được thực hiện; diff đúng scope; test evidence có thật. |
| **REVIEW** | Diff, spec và tests sẵn sàng | Independent code review theo checklist/severity | Không còn BLOCKER/CRITICAL; HIGH được xử lý hoặc owner chấp nhận rủi ro. |
| **TEST** | Build/test environment và fixture sẵn sàng | Unit, integration, API, UI, security/AI cases phù hợp | Ghi PASS/FAIL/BLOCKED/NOT RUN; đạt tiêu chí đã duyệt; lỗi có ticket/report. |
| **FIX BUG** | Có defect tái hiện được | Bug record, root cause, fix nhỏ, regression tests | Expected behavior vẫn theo spec; fix được test/review; không che lỗi bằng cách yếu test. |
| **REGRESSION** | Fix/feature tích hợp vào candidate | Chạy lại luồng ảnh hưởng, role, data integrity, AI safety | Không có regression nghiêm trọng; evidence/version/seed được ghi. |
| **INTEGRATE** | Các module/contracts ổn định | FE/BE/DB/LLM/API integration trong môi trường test | End-to-end flows hợp đồng, secrets/data đúng; owner quyết định với scope mở. |
| **DEPLOY** | Release candidate và checklist đạt | Build artifact, backup/rollback, config, release notes | **Chủ dự án phê duyệt production deploy**; Agent không tự triển khai. |
| **MONITOR** | Deployment được owner cho phép | Theo dõi lỗi, latency, availability, logs, feedback | Incident/defect được ghi, xử lý theo quyền; không thu thập PII/secret không cần thiết. |

## 2. Definition of Ready (DoR)

Task sẵn sàng khi:

- Requirement/Feature/AC có nguồn, ID và trạng thái phê duyệt rõ.
- Actor, quyền, main/alternative/error flow và validation đủ rõ.
- Dependencies, API/data changes, file scope, out-of-scope và risk được nêu.
- Decision gates liên quan đã chốt hoặc phần bị chặn được cô lập.
- Test strategy/data/environment và owner cho câu hỏi đã rõ.

## 3. Definition of Done (DoD)

Task chỉ được đề xuất hoàn thành khi:

- Đạt Specification/Acceptance Criteria và trace links.
- Test phù hợp đã chạy; kết quả thực tế được báo, không tính Blocked là Pass.
- Build/lint/format liên quan đạt theo scripts thật của repository.
- Code review hoàn tất; không còn BLOCKER/CRITICAL; High risk được xử lý/owner chấp nhận.
- API/technical docs, migration/data notes và Traceability được cập nhật.
- Không có secret/PII hoặc thay đổi ngoài scope chưa được duyệt.

Đối với tài liệu-only task, DoD gồm kiểm tra nội dung/liên kết/nhất quán, không cần application build nếu không có document tests.

## 4. Duyệt và giới hạn

Chủ dự án duyệt nghiệp vụ, CP, thay đổi API/schema/security/scope, rủi ro ngoại lệ và production deployment. Tài liệu T003/Design hiện có gate pending và design `NOT APPROVED`; do đó Backend Phase 1 chưa sẵn sàng bắt đầu theo plan hiện tại. Có thể tiếp tục chuẩn bị tài liệu hoặc yêu cầu owner duyệt baseline trước.
