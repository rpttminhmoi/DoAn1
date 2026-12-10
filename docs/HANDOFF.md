# Handoff: Đồ án web dạy code

Cập nhật: 12:45 thứ Ba 08/12/2026 (Ngày 4). Người viết: Đức (soạn cùng Claude).

Đọc file này trước khi bắt đầu một phiên làm việc mới, dù là người hay AI agent. Thứ tự đọc tiếp theo: `AGENTS.md` → `docs/CONVENTIONS.md` → `CONTEXT.md`.

---

## 1. Dự án là gì

- Web full stack dạy code, làm **đồ án môn học**. Chạy trên laptop để demo, **không tốn tiền hosting**.
- Người học đi theo khóa học kiểu **Codelearn**. Bài tập được chấm tự động theo test như **VNOJ**.
- **Hạn demo: thứ Sáu 11/12/2026.** Từ thứ Năm 10/12 ngừng thêm tính năng, chỉ sửa bug.
- Kế hoạch đầy đủ (phạm vi, kiến trúc, API, timeline, rủi ro): tài liệu Claude Doc **"Kế hoạch 7 ngày: Web dạy code full stack"**
  https://claude.ai/artifact/QgiUjtBjE4i4Gi6SQakZvR

| Người | Vai trò | Công cụ AI chính | Phụ trách |
| --- | --- | --- | --- |
| Đức | BE lead + hạ tầng | Claude Code (+ VS Code) | `backend/`, `docker-compose.yml`, `deploy/` |
| Moi | FE lead | Antigravity | `frontend/` |
| Miz | Tester + soạn nội dung | Antigravity + Gemini | `docs/test-plan.md`, `frontend/e2e/`, nội dung demo |

## 2. Các quyết định đã chốt

Muốn đổi điểm nào thì báo cả nhóm và sửa file này cùng tài liệu liên quan.

| # | Quyết định | Lý do |
| --- | --- | --- |
| D1 | Backend ASP.NET Core trên **.NET 10 (LTS)**, EF Core, PostgreSQL | Đức quen .NET; .NET 8 hết hỗ trợ từ 10/11/2026 |
| D2 | Frontend React + Vite + TypeScript, Tailwind, TanStack Query, Monaco (component tự viết, không dùng shadcn/ui) | Moi đã làm xong theo cách này |
| D13 | **Hợp đồng API = `frontend/src/api/client.ts` + `frontend/src/types/api.ts`** | Frontend xong trước backend |
| D3 | **Chấm code bằng container Docker dùng một lần** (`DockerJudgeClient` + Docker.DotNet), **không dùng Judge0** | Judge0 cần Linux có cgroup v1, không chạy trên Windows/WSL; cách này miễn phí, chạy được trên Docker Desktop |
| D4 | Không VPS. Cả hệ thống chạy bằng `docker compose up` trên laptop; khi cần thì Cloudflare Tunnel bản nhanh | Đồ án, không cần tốn tiền |
| D5 | 3 role: **Learner** (Người học), **Author** (Tác giả), **Admin** (Quản trị) | Tên trung tính, không ngầm ý học sinh / giáo viên |
| D6 | Author chỉ sửa nội dung có `OwnerId` là mình; Admin sửa tất cả và cấp quyền Author | Theo kiểu policy trong repo `digital-sat` |
| D7 | Kiến trúc 4 project Api / Application / Domain / Infrastructure; Controller → Service → DbContext, **không Repository** | Giống dự án .NET cũ của Đức |
| D8 | API kiểu REST `/api/...`, JSON camelCase, trả thẳng DTO, lỗi theo `ProblemDetails` | Swagger sinh client TypeScript gọn |
| D9 | Không AutoMapper; FluentValidation cho dữ liệu đầu vào; một `GlobalExceptionHandler` | Đơn giản, ít phụ thuộc |
| D10 | Quy tắc cho AI agent nằm trong `AGENTS.md`; `CLAUDE.md` chỉ chứa `@AGENTS.md` | Claude Code và Antigravity dùng chung một bộ |
| D11 | Agent **không tự commit / push**; người đọc diff rồi mới commit | Tránh code không ai hiểu |
| D12 | **API contract chốt trước 12h trưa thứ Bảy 05/12** | Để Moi code frontend song song theo Swagger |

**Phạm vi P0** (phải có lúc demo):
- F1 Auth và 3 role
- F2 Khóa học → chương → bài học
- F3 Bài tập
- F4 Monaco editor (C++ / Python / Java)
- F5 Run và Submit
- F6 Kết quả từng test
- F7 Tiến độ
- F8 Lịch sử nộp bài
- F9 Bảng xếp hạng
- F10 Khu quản lý nội dung cho Author / Admin
- F17 Cấp quyền Author

P1, P2 và những phần đã cắt: xem mục 2 của tài liệu kế hoạch.

## 3. Trạng thái hiện tại

Cập nhật 08/12/2026 (Ngày 4). Repo: https://github.com/rpttminhmoi/DoAn1 (public, nhánh `main`).

**Frontend: xong** (Moi, commit ngày 07/12):
- Đủ P0 + P1 + P2. 33 test Vitest pass, `npm run build` chạy được, có CI GitHub Actions.
- Hai chế độ: **Mock** (mặc định, có dữ liệu mẫu và **bộ chấm giả chạy trong trình duyệt**) và **Live** (gọi backend thật qua `/api`).
- Dữ liệu mẫu trong `frontend/src/api/seedData.ts`: 6 tài khoản (vd `admin@bkcode.vn` / `Admin@123`), 3 khóa học, 7 bài tập, 27 test.
- Cấu trúc thực tế khác mục 4 của CONVENTIONS: `pages/` thay cho `features/`, component tự viết thay cho shadcn/ui, type viết tay thay cho type sinh từ Swagger. **Giữ nguyên, không refactor trong đồ án.**

**Backend: phần lõi xong** (Đức, nhánh `feat/be-core`, ngày 08/12, chưa commit), chạy được trên Postgres local:
- F1 Auth và 3 role, F2 khóa học → chương → bài học, F3 phần đọc bài tập, F7 tiến độ (đọc + đánh dấu hoàn thành).
- 9 endpoint khớp `client.ts`: `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`, `GET /api/courses`, `GET /api/courses/{slug}`, `GET /api/lessons/{id}`, `POST /api/lessons/{id}/complete`, `GET /api/problems`, `GET /api/problems/{code}`. Đã gọi thử từng endpoint trên `http://localhost:5000`, kể cả các trường hợp sai quyền (401 / 403 / 404 / 409).
- `dotnet build` 0 warning, `dotnet test` 21/21 pass. Migration `InitialCreate` tạo đủ 10 bảng (có sẵn `submissions`, `submission_test_results` cho phần chấm).
- Seed chuyển từ `seedData.ts`: 6 tài khoản, 3 khóa, 6 chương, 8 bài học, 7 bài tập, 27 test, mật khẩu đã hash. Ở môi trường Development, API tự áp migration và seed khi DB trống.
- Cách chạy: mục "Khởi chạy Backend" trong `README.md`. Bí mật để trong `.env` và `dotnet user-secrets`, danh sách key ở `.env.example`.
- Chưa có: chấm bài, `/api/run`, `/api/submissions`, leaderboard, `/api/manage/*`, `/api/admin/*`, P1, `docker-compose.yml` cả hệ thống.

**Điểm khác kế hoạch / khác Mock (frontend và test cần biết):**
- **Id là Guid**, không còn `u-admin`, `l-cpp-1`... Seed dùng Guid cố định theo tiền tố: `1…` user, `2…` khóa, `3…` chương, `4…` bài học, `5…` bài tập, `6…` test. Ví dụ `l-cpp-1` = `40000000-0000-0000-0000-000000000001`.
- **Postgres dev ở cổng 5433** (`deploy/docker-compose.dev.yml`), vì 5432 trên máy Đức đã có Postgres cài sẵn.
- **Tool manifest ở `backend/dotnet-tools.json`** (không phải `.config/`). Chạy `dotnet tool restore` trong `backend/` để có `dotnet-ef`.
- Khóa chưa xuất bản và bài tập ẩn trả **404** (Mock trả 403), theo CONVENTIONS.
- `POST /api/lessons/{id}/complete` với bài có gắn bài tập **không ghi tiến độ**, trả `{ completed: false }` cho tới khi có bài nộp AC (theo CONTEXT). Bài không gắn bài tập thì ghi như Mock.
- Lọc tag ở `GET /api/problems` so khớp chính xác (frontend gửi từ danh sách cố định). `commentCount` luôn 0 vì P2 chưa có backend.

**Hạn chế đã biết** (đã chấp nhận, không làm migration trước demo):
- **Thay bộ test làm mất chi tiết của bài nộp cũ.** Chỉ xảy ra khi bộ test thật sự thay đổi: upload `.zip`, hoặc lưu bài tập với `testCases` khác bộ hiện có (so theo thứ tự `input`, `expectedOutput`, `isSample`, sau khi đổi CRLF thành LF và bỏ khoảng trắng cuối). Lưu lại đúng bộ test cũ thì giữ nguyên test và Id. Khi thay, toàn bộ test cũ bị xóa; FK `submission_test_results → test_cases` là cascade, nên các bài nộp cũ mất kết quả từng test; verdict, số test đạt, thời gian và bộ nhớ của bài nộp vẫn còn.
- **`GET /api/manage/problems` trả nội dung mọi test của mọi bài** (`allTestCases`), vì form sửa bài ở frontend cần. Bài có bộ test lớn (tối đa 20 MB) làm danh sách nặng theo. Muốn sửa thì phải tách endpoint lấy test của một bài, tức là đổi hợp đồng API.

**Hợp đồng API (quan trọng nhất):** vì frontend xong trước, backend phải khớp đúng 100% với:
- `frontend/src/api/client.ts`: đường dẫn, method, header `Authorization: Bearer <token>`.
- `frontend/src/types/api.ts`: tên trường (camelCase), kiểu dữ liệu, giá trị enum dạng chuỗi (`"Learner"`, `"AC"`, `"Pending"`...).

Backend cần trả về dữ liệu đúng hình dạng frontend đang chờ. Không sửa frontend cho khớp với backend, trừ khi frontend sai rõ ràng.

## 4. Việc tiếp theo

Mốc "F1–F9 chạy được ở chế độ Live" lùi sang **tối thứ Tư 09/12**.

| Ngày | Đức (backend) | Moi (frontend) | Miz (test + nội dung) |
| --- | --- | --- | --- |
| T3 08/12 | ~~Khung .NET 10, DB, Auth, API khóa học / bài học / tiến độ / đọc bài tập, seed~~ **xong**. Còn lại: commit nhánh `feat/be-core`, cùng Moi thử đăng nhập + xem khóa học ở chế độ Live | Ngừng thêm tính năng. Dockerfile frontend (Nginx, chuyển `/api` sang backend). Trang P1 hiển thị lỗi nhẹ nhàng khi backend trả 404. Thử chế độ Live với backend thật | Soạn thêm 8 bài cho đủ 15, có lời giải mẫu, chạy thử bằng `docker run gcc:14`. Test giao diện trên Mock. **Sửa `frontend/e2e/codeforge.spec.ts:37`**: đang chờ URL `/lessons/l-cpp-1`, ở chế độ Live id là Guid nên test sẽ fail |
| T4 09/12 | `DockerJudgeClient`, `/api/run`, `/api/submissions`, worker (AC thì ghi `LessonProgress`), lịch sử, xếp hạng. Tối: F1–F9 Live | Ghép Live, sửa chỗ lệch hợp đồng (xem "Điểm khác kế hoạch" ở mục 3) | Bộ Postman theo `client.ts`; test verdict và code độc trên Live |
| T5 10/12 | API quản lý (F10, F17), upload test .zip, bản tối thiểu cho endpoint P1 mà trang đang gọi, `docker-compose.yml` cả hệ thống. 21h ngừng thêm tính năng | Ghép trang quản lý, sửa bug | Test hồi quy, Playwright luồng chính trên Live |
| T6 11/12 | Sáng sửa bug, tập demo 2 lần | Như bên trái | Chạy kịch bản demo |

**Khi demo Live:** đặt `VITE_ENABLE_P2=false`, không làm backend cho P2. Nếu tối thứ Năm phần quản lý chưa ghép xong thì nạp nội dung bằng seed, phần quản lý demo bằng Mock và **nói rõ với thầy** đó là bản giao diện.

**Không bao giờ demo phần chấm bằng chế độ Mock** rồi nói là chấm thật.

## 5. Prompt cho Claude Code

### Hôm nay: phần lõi backend (nhánh `feat/be-core`)

Mở Claude Code ở **thư mục gốc repo**, bấm Shift+Tab để vào plan mode. **Không chạy `/init`**, vì lệnh đó ghi đè `CLAUDE.md`.

```
Đọc AGENTS.md, docs/CONVENTIONS.md, CONTEXT.md, docs/HANDOFF.md.
Frontend đã xong và là nguồn sự thật cho API:
- frontend/src/api/client.ts: đường dẫn, method, cách gửi JWT
- frontend/src/types/api.ts: tên trường, kiểu dữ liệu, enum
Backend phải khớp đúng hai file này.

Task hôm nay, làm trong backend/ theo CONVENTIONS mục 2–3:
1. Khung solution .NET 10, AppDbContext Postgres, entity theo kế hoạch mục 5.
2. Auth: POST /api/auth/register, POST /api/auth/login, GET /api/auth/me, trả AuthResponse { accessToken, user }.
3. GET /api/courses, GET /api/courses/{slug}, GET /api/lessons/{id}, POST /api/lessons/{id}/complete,
   GET /api/problems, GET /api/problems/{code} (chỉ trả test sample).
4. Seed: chuyển dữ liệu trong frontend/src/api/seedData.ts (users, courses, chapters, lessons,
   problems, tests) thành seed của backend, mật khẩu được hash.
5. deploy/docker-compose.dev.yml chạy Postgres; API chạy ở http://localhost:5000
   (frontend proxy tới địa chỉ này).
Chưa làm phần chấm bài và trang quản lý. Lập kế hoạch trước, chờ tôi duyệt.
Xong thì chạy dotnet build và dotnet test, liệt kê endpoint nào đã khớp với client.ts.
```

### Ngày mai: phần chấm bài (nhánh `feat/be-judge`)

```
Đọc AGENTS.md, CONTEXT.md, docs/CONVENTIONS.md mục 3.10, docs/HANDOFF.md.
Làm DockerJudgeClient (Docker.DotNet) và deploy/judge/run.sh cho cpp, python, java;
JudgeQueue + JudgeWorker; POST /api/run, POST /api/submissions, GET /api/submissions/{id},
GET /api/submissions, GET /api/leaderboard. Khớp RunCodeResponse, SubmissionCreatedResponse,
SubmissionSummary... trong frontend/src/types/api.ts.
Viết unit test cho OutputComparer và VerdictAggregator. Lập kế hoạch trước, chờ tôi duyệt.
```

## 6. Lưu ý quan trọng

- **Không đưa bất kỳ file nào từ dự án công ty cũ (TaxNet, ShopNet, CRM) vào repo nhóm.** Bản nén đã gửi có connection string, mật khẩu DB, JWT secret, license key và private key thật. Chỉ học cách tổ chức code. Không gửi bản nén đó cho ai khác.
- **Không mở API ra Internet** ngoài buổi demo: API điều khiển được Docker, tức gần như toàn quyền trên máy.
- **Judge0 không chạy trên Windows/WSL.** Đừng mất thời gian thử lại. Sau này lên VPS Linux thì mới đổi, nhờ `IJudgeClient`.
- Hai agent không cùng sửa một thư mục cùng lúc. Claude Code sửa `backend/`, Antigravity sửa `frontend/`.

## 7. Câu hỏi còn mở

- [x] Tên dự án: frontend đang dùng **CodeForge**. Backend đặt namespace theo tên này hoặc giữ `App`.
- [ ] Có bắt agent ghi khối "LỊCH SỬ THAY ĐỔI" ở đầu mỗi file code không? Chưa đưa vào `AGENTS.md` vì dễ conflict khi 3 người cùng sửa; nếu chọn có thì thêm một dòng.
- [ ] Giờ standup cố định mỗi sáng.
- [ ] Máy nào làm máy demo: mặc định laptop của Đức. Cần ít nhất 8 GB RAM, nên có 16 GB.

## 8. Cập nhật file này thế nào

Sau mỗi buổi làm, người vừa làm sửa mục 3 (trạng thái), mục 4 (việc tiếp theo) và mục 7 (câu hỏi còn mở) cho đúng hiện tại. **Ghi đè lên nội dung cũ, không viết nối thêm.** Lịch sử đã có trong git log. Quyết định mới thì thêm một dòng vào bảng ở mục 2.
