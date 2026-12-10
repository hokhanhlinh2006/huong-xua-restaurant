# Context Engineering – quản lý bối cảnh Agent

Context Engineering là chọn và cung cấp đúng thông tin để Agent làm việc chính xác mà không nạp toàn bộ workspace vào mỗi task.

## 1. Thứ tự nguồn và xử lý xung đột

Thứ tự ưu tiên:

1. Quyết định trực tiếp của chủ dự án.
2. Change Proposal đã phê duyệt.
3. SRS/Specification chính thức đã duyệt.
4. Architecture/design đã duyệt.
5. Source code hiện có.
6. Giả định Agent.

Không coi bản nháp, CP pending, thiết kế `NOT APPROVED` hay “Agent đề xuất” là phê duyệt. Khi văn bản cũ không theo kịp quyết định trực tiếp, ghi thành mục **Decision Capture/Documentation Drift**: trích quyết định, ngày nếu biết, tài liệu chưa đồng bộ, ảnh hưởng và người cập nhật. Không sửa SRS v1.0 nếu chưa được giao/phê duyệt.

## 2. Context bundle theo loại task

| Task | Context tối thiểu |
|---|---|
| Requirement/AC | `AGENTS.md`; SRS section/FR/BR liên quan; User Story, Backlog, TAC và Traceability; quyết định/CP status; open questions. |
| Database/API/architecture | Nguồn requirement đã duyệt; design liên quan; module/callers phụ thuộc; security/data constraints; pending gates. |
| Code feature | `AGENTS.md`; Feature Specification/Task; files và tests liên quan; module boundary; scripts/config thực tế; diff hiện tại. |
| QA/bug/regression | AC/TAC; contract; Test Case/fixtures; build/version/environment; defect history của luồng liên quan. |
| AI evaluation | AI use case; catalog/ingredient fixture có provenance; trạng thái verification; prompt/model version; safety expectations và evaluation set. |
| Git/CI/MCP | Trạng thái repo/config thực tế và quyền được cấp; không suy luận từ tài liệu dự kiến. |

Không nạp toàn bộ SRS, tất cả logs hay toàn bộ source nếu task chỉ cần một phần. Mở rộng context khi có dependency thật, ghi rõ lý do.

## 3. Quy trình chuẩn bị context

1. Đọc `AGENTS.md` và [PROJECT_KNOWLEDGE_MAP.md](./PROJECT_KNOWLEDGE_MAP.md).
2. Chốt Task ID, kết quả mong đợi, file đích và quyền được phép.
3. Đọc bản nguồn chính thức đúng phiên bản; kiểm tra trạng thái `DRAFT/PENDING/APPROVED`.
4. Tra ID truy nguyên và xác định module, test, UI/API/DB chịu ảnh hưởng.
5. Tìm mâu thuẫn, dữ liệu TBD, tài liệu stale/legacy và quyết định cần owner.
6. Tạo context bundle ngắn có đường dẫn, section/ID và tóm tắt; nêu điều không biết.
7. Trong báo cáo, dẫn nguồn bằng đường dẫn/ID, không dựa vào “AI nhớ”.

## 4. Phiên bản và cập nhật context

Ghi phiên bản/ngày/trạng thái của SRS, CP, Specification và code commit/branch nếu có. Khi chưa có version/date, ghi `chưa xác định` thay vì tự đặt.

Sau khi owner duyệt quyết định:

- ghi quyết định và ngày/người xác nhận theo cách dự án cho phép;
- cập nhật Traceability/Knowledge Map và tài liệu liên quan qua task được giao;
- đánh dấu tài liệu cũ/legacy, không xóa;
- rà lại Story, PBI, AC, design, test và decision gates bị ảnh hưởng;
- không cập nhật SRS gốc chỉ vì có quyết định chat; cần quy trình ban hành revision.

## 5. Mẫu context note cho task

```text
Task ID / mục tiêu:
Nguồn chuẩn (ID, phiên bản, trạng thái):
Quyết định đã xác nhận:
Tài liệu/design/code liên quan:
Phụ thuộc và test liên quan:
Open/TBD/Conflict:
File trong scope:
Không được thay đổi:
Giả định tạm thời (nếu có, không phải quyết định):
```

## 6. Context hiện tại của HƯƠNG XƯA

- SRS chính thức: `SRS_HOKHANHLINH.docx`, phiên bản 1.0; không sửa tại task workflow.
- Bộ T003 là bản 0.3 và ghi ODT-01–ODT-12 `RESOLVED`; SRS gốc vẫn có OPEN-01–OPEN-06, CP-01–CP-12 còn pending.
- Có báo cáo Requirements và design review; backend design đang `NOT APPROVED`.
- Quyết định category visibility, payment CP-04, featured dishes, menu expansion scope và một số dữ liệu nguồn cần được giữ như gates.
- Workspace hiện là tài liệu, chưa có source/build config/Git repository. Kiểm tra lại trước task triển khai.
- `docs/T003-user-stories-backlog.md` là legacy, không dùng làm baseline thay T003 hiện hành.

Tham chiếu đầy đủ tới nguồn và trạng thái xem [PROJECT_KNOWLEDGE_MAP.md](./PROJECT_KNOWLEDGE_MAP.md).
