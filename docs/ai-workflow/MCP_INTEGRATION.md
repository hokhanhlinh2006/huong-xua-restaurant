# MCP Integration – đánh giá tích hợp công cụ

MCP (Model Context Protocol) là giao thức kết nối Agent với công cụ/nguồn dữ liệu. Có công cụ trong phiên làm việc không đồng nghĩa đã cấu hình MCP Server cho dự án.

## 1. Hiện trạng đã kiểm tra

Trong phiên Copilot hiện tại, tool catalog có một số thao tác GitHub MCP như tìm/đọc repository, issues, pull requests, commits/branches, Actions và Copilot Spaces. Tuy nhiên:

- Workspace không phải Git repository và chưa có remote/repository đã xác định.
- Không thấy cấu hình MCP server trong workspace; tool catalog không cung cấp thao tác tổng quát để xác nhận trạng thái server/credentials.
- Chưa xác nhận Filesystem, PostgreSQL hoặc Playwright MCP server nào đang được kết nối.
- Các công cụ workspace/browser của phiên làm việc không phải bằng chứng rằng các MCP server tương ứng đã cài trong Antigravity.

Vì vậy chỉ báo cáo năng lực đã thấy trong tool catalog; không tuyên bố server nào đã kết nối/kiểm thử. Không cài server hay thay config trong nhiệm vụ này.

## 2. Tích hợp có thể xem xét

| Tích hợp | Mục đích/quyền cần | Lợi ích | Rủi ro/kiểm soát | Cần cho MVP? / thời điểm |
|---|---|---|---|---|
| Filesystem/workspace | Đọc/ghi đúng thư mục dự án; hạn chế quyền xóa/ghi ngoài workspace | Agent đọc spec và sửa file có kiểm soát | Prompt injection trong file, ghi đè/xóa; review path, backup/version control, xác nhận trước bulk/destructive ops | Đang có native workspace tools; MCP riêng chưa cần. |
| GitHub | Đọc repo/issue/PR; quyền tạo comment/PR theo nhu cầu, write chỉ khi được owner cho phép | Trace task, review diff, CI status | Token scope rộng, push/merge nhầm, data leak; least privilege, branch protection, không cấp admin | Hữu ích sau khi có repo remote; hiện chưa có repository local. |
| PostgreSQL | Chỉ kết nối test DB, read-only cho inspection; migration role tách biệt | Kiểm tra schema/fixtures và dữ liệu test thực tế | Lộ PII, sửa/xóa dữ liệu, production exposure; deny production by default, allowlist DB/schema, transactions/read-only, không cấp quyền DDL tự do | Không cần cho workflow docs; cân nhắc sau Database Design approval và có test DB. |
| Playwright/browser | Chạy browser test trên local/test app; không truy cập tài khoản production | E2E và kiểm chứng UI/role | Cookie/PII, thao tác thật, test phá dữ liệu; synthetic accounts, isolated environment, không gửi form production | Công cụ QA cần khi FE có; MCP riêng chưa được xác nhận, không cần cài ngay. |
| Browser/technical docs | Đọc tài liệu kỹ thuật chính thức hoặc nội dung được cho phép | Kiểm tra API/version hiện tại | Nội dung web không đáng tin hoặc prompt injection; dùng nguồn chính thức, không gửi code/secrets ra ngoài | Có thể dùng web tool khi cần; không yêu cầu MCP riêng trong MVP. |

## 3. Least Privilege và phê duyệt

- Chỉ cấp tool/quyền cần cho task; ưu tiên read-only, scope theo repo/schema/test environment.
- Không đưa password/API key/session cookie vào prompt, source, log, issue hoặc file chia sẻ.
- Không kết nối DB production toàn quyền; không cho Agent tự xóa/migrate production.
- Migration chỉ chạy sau review và trên DB cô lập được cấp phép.
- Không cấp thao tác merge, release hoặc deploy tự động; mọi production deploy cần owner.
- Trước khi bật server: owner duyệt mục đích, scope, data flow, credential storage, audit và phương án revoke.

## 4. Kế hoạch đề xuất

Hiện tại tiếp tục dùng công cụ workspace sẵn có, không cài MCP. Sau khi GitHub repo được tạo, owner có thể cấp quyền đọc PR/Actions; write permissions chỉ theo nhu cầu cụ thể. PostgreSQL MCP chỉ xem xét cho test DB sau khi schema được duyệt. Playwright dùng trong test environment sau khi frontend tồn tại. Xem lại quyền khi đổi môi trường, token hoặc scope.
