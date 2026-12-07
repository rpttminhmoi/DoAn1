# Kế hoạch 7 ngày: Web dạy code full stack

*Dec 4, 2026 · @Someone*

## 1. Tổng quan

Đến tối thứ Sáu 11/12, nhóm có một web dạy code chạy hoàn chỉnh trên laptop để demo đồ án, không tốn tiền hosting. Người học đi theo lộ trình khóa học kiểu Codelearn, và mỗi bài tập được chấm tự động theo test như VNOJ.

VNOJ là online judge chính thức của VNOI, xây trên nền DMOJ. Mình chỉ học cách nó tổ chức tính năng, không fork code: DMOJ viết bằng Python/Django, còn nhóm làm .NET + React.

### Nguồn tham khảo

| Nguồn tham khảo | Lấy về | Chưa làm tuần này |
|---|---|---|
| VNOJ | Kho bài tập, trang đề, nộp bài chấm theo test, trạng thái AC / WA / TLE / CE, lịch sử nộp, bảng xếp hạng | Contest, tổ chức (trường/CLB), blog, cách tính điểm theo trọng số |
| Codelearn | Khóa học → chương → bài học, bài tập gắn trong bài, thanh tiến độ %, mở khóa bài tiếp theo | Chứng chỉ, thi đấu, gói trả phí |
| Repo của anh (2 file backend công ty cũ) | Cấu trúc thư mục, quy ước đặt tên, cách cấu hình; cách chia layer, xử lý lỗi, auth | Copy nguyên văn code; key, connection string |

### Thế nào là "xong" ngày 11/12 (tester dùng làm kịch bản demo)

1. Người mới đăng ký → chọn khóa → đọc bài → làm bài tập → nộp → thấy kết quả AC/WA trong vài giây.
2. Một tài khoản Author tạo được khóa học, bài học và bài tập kèm bộ test, rồi xuất bản cho người học.
3. Có trang lịch sử nộp bài và bảng xếp hạng.
4. Không còn bug mức Blocker hay Critical trong danh sách của tester.

**Thành viên:** Đức = BE lead, Moi = FE lead, Miz = tester và soạn nội dung.

---

## 2. Phạm vi MVP

P0 phải chạy được trong buổi demo. P1 làm sau khi P0 đã qua test. P2 chỉ làm nếu ngày 6 còn dư giờ. Cuối ngày 4 (thứ Ba 8/12) mà F1–F9 chưa chạy trên bản chung thì bỏ hẳn P2.

| # | Tính năng | Ưu tiên | Chi tiết | Học từ |
|---|---|---|---|---|
| F1 | Đăng ký, đăng nhập | P0 | Email + mật khẩu (hash BCrypt), JWT access token. 3 role Learner / Author / Admin; tài khoản mới mặc định là Learner | |
| F2 | Khóa học → chương → bài học | P0 | Danh sách khóa, trang chi tiết dạng mục lục, nội dung bài học bằng Markdown, video nhúng link YouTube | Codelearn |
| F3 | Bài tập (problem) | P0 | Đề Markdown, giới hạn thời gian / bộ nhớ, ví dụ input-output, độ khó, tag; test ẩn chỉ tác giả và Admin thấy | VNOJ |
| F4 | Trình soạn code | P0 | Monaco Editor, 3 ngôn ngữ C++ / Python / Java, có code mẫu cho từng ngôn ngữ | Codelearn |
| F5 | Chạy thử và Nộp bài | P0 | Run = chạy với input người dùng tự nhập. Submit = chấm toàn bộ test ẩn, lưu lại kết quả | VNOJ |
| F6 | Kết quả chấm | P0 | Verdict tổng và theo từng test: AC, WA, TLE, MLE, RE, CE; thời gian, bộ nhớ, thông báo lỗi biên dịch | VNOJ |
| F7 | Tiến độ học | P0 | Đánh dấu bài đã học; bài tập AC thì tính là xong; % hoàn thành của khóa | Codelearn |
| F8 | Lịch sử nộp bài | P0 | Danh sách bài nộp (của tôi / tất cả), lọc theo bài, xem lại code của chính mình | VNOJ |
| F9 | Bảng xếp hạng | P0 | Xếp theo số bài AC, hòa thì so thời điểm AC cuối | VNOJ |
| F10 | Khu quản lý nội dung | P0 | Author tạo, sửa, xóa khóa / chương / bài học / bài tập của mình; editor Markdown có xem trước; trạng thái Nháp / Xuất bản; nhập test bằng tay hoặc upload .zip. Admin thấy và sửa được tất cả | Codelearn, VNOJ |
| F17 | Cấp quyền Author | P0 | Admin nâng Learner lên Author (hoặc hạ xuống). Không ai tự đăng ký làm Author | |
| F11 | Kho bài tập độc lập | P1 | Trang /problems kiểu VNOJ: lọc theo độ khó, tag, đã giải / chưa giải | VNOJ |
| F12 | Mở khóa tuần tự | P1 | Phải hoàn thành bài trước mới mở bài sau | Codelearn |
| F13 | Hồ sơ người dùng | P1 | Số bài AC, các bài đã giải, ngôn ngữ dùng nhiều nhất | VNOJ |
| F18 | Kiểm tra bằng lời giải mẫu | P1 | Author dán code đáp án, hệ thống chấm với toàn bộ test. Đáp án không AC nghĩa là bộ test đang sai | VNOJ |
| F19 | Đăng ký khóa + Author xem người học | P1 | Learner bấm "Đăng ký khóa"; Author xem danh sách người học trong khóa mình, % tiến độ, bài nộp gần nhất | Codelearn |
| F14 | Thảo luận dưới bài tập | P2 | Bình luận một cấp, không realtime | Codelearn |
| F15 | Lời giải mở sau khi AC | P2 | Author viết editorial; người học chỉ xem được sau khi AC | VNOJ |
| F16 | Gợi ý bằng AI | P2 | Nút "Gợi ý" gọi Gemini API, chỉ cho hướng đi, không đưa code | |

**Cắt khỏi tuần này:** contest có đồng hồ, thanh toán, chứng chỉ, xác thực email, đăng nhập Google, upload video, chat realtime, tổ chức / lớp học.

### Phân quyền

Dùng tên trung tính, vì người học code không chỉ là học sinh và người viết bài cũng không nhất thiết làm nghề dạy.

| Role | Hiện trên giao diện | Được làm gì | Trở thành bằng cách |
|---|---|---|---|
| Learner | Người học | Xem khóa đã xuất bản, học, làm bài, nộp code, xem tiến độ và bài nộp của mình | Tự đăng ký |
| Author | Tác giả | Mọi quyền của Learner. Thêm: tạo và sửa khóa học, bài học, bài tập của mình; xem bài nộp trong bài tập của mình | Admin cấp quyền |
| Admin | Quản trị | Mọi quyền. Thêm: sửa hoặc ẩn nội dung của bất kỳ ai, cấp và thu quyền Author | Tạo sẵn bằng script seed |

Trong code: cột `OwnerId` trên `Courses` và `Problems`, và một policy `CanEditContent` (là chủ hoặc là Admin) gắn vào mọi endpoint `/api/manage/*`. Author và Admin dùng chung một giao diện quản lý; Author chỉ thấy nội dung của mình, Admin thấy tất cả. Nhờ vậy không phải làm hai trang.

---

## 3. Kiến trúc hệ thống

Mọi thành phần chạy trên một laptop bằng Docker Desktop, không cần VPS hay Judge0. API không bao giờ tự chạy code của người học: worker tạo một container riêng, bị khóa chặt, cho mỗi lần chấm, chấm xong là xóa.

### Sơ đồ: code người học chỉ chạy trong container dùng một lần, không chạy trong API

```mermaid
flowchart LR
    B["<b>Trình duyệt</b><br/>Khóa học, bài học, quản lý<br/>Monaco: Run / Submit<br/>Hỏi kết quả mỗi giây"]

    subgraph L["Laptop · Docker Desktop (docker compose)"]
        direction TB
        FE["<b>Frontend</b><br/>trang React, gọi /api sang API"]
        API["<b>ASP.NET Core API</b><br/>Auth JWT, khóa học, bài tập<br/>Lưu bài nộp: Pending<br/>Đẩy id bài nộp vào hàng đợi"]
        DB[("<b>PostgreSQL</b><br/>Users, Courses, Lessons<br/>Problems, TestCases<br/>Submissions, Progress")]
        W["<b>Worker chấm bài</b><br/>BackgroundService + Channel<br/>Tạo container qua Docker API<br/>So output, ghi verdict vào DB"]
        C["<b>Container chấm</b><br/>gcc / python / java<br/>Không mạng, RAM 256 MB<br/>Xóa ngay sau khi chấm"]

        FE --> API
        API <--> DB
        API -- "hàng đợi" --> W
        W --> DB
        W <--> C
    end

    B -- "localhost / LAN" --> FE
```

### Luồng Submit (chấm toàn bộ test)

1. Người học bấm Submit, frontend gọi `POST /api/submissions`.
2. API lưu bài nộp ở trạng thái Pending, đẩy id vào hàng đợi rồi trả id ngay, không chờ chấm.
3. Worker lấy id, tạo một container theo ngôn ngữ (`gcc:14`, `python:3.12-slim`, `eclipse-temurin:21-jdk`), chép code + toàn bộ test + script chấm vào.
4. Container biên dịch một lần, chạy lần lượt từng test với timeout. Không có mạng, RAM 256 MB, tối đa 64 tiến trình.
5. Worker đọc kết quả, so output với đáp án (bỏ khoảng trắng cuối dòng), lưu kết quả từng test và verdict tổng, chuyển sang Done, rồi xóa container.
6. Frontend gọi `GET /api/submissions/{id}` mỗi giây, đến khi Done thì hiện bảng kết quả.

### Luồng Run (chạy thử)

Đi đường ngắn hơn: API tạo container chạy với input người học tự nhập, chờ kết quả rồi trả về, không ghi vào DB.

> **Cái giá của cách miễn phí này:** mỗi lần chấm chậm hơn Judge0 khoảng 1–2 giây vì phải mở container. API có quyền điều khiển Docker, tức gần như toàn quyền trên máy, nên chỉ dùng trên laptop để demo, không mở công khai lên Internet.

### Chạy ở đâu (miễn phí)

Cả hệ thống nằm trong một file `docker-compose.yml`. Ai có Docker Desktop thì `git pull` rồi `docker compose up` là chạy đủ: Postgres, API (kèm worker chấm) và frontend. Bản chung là nhánh `main` chạy theo cách này trên máy Miz để test.

| | Lúc code | Bản chung (Miz test) | Demo |
|---|---|---|---|
| Chạy ở | Máy từng người. Postgres bằng Docker; API chạy `dotnet run`, frontend chạy `npm run dev` để sửa code thấy ngay | Máy Miz, `docker compose up` từ nhánh main mỗi tối | Laptop của Đức, `docker compose up` |
| Database | Postgres trong Docker, dữ liệu thử, xóa tạo lại thoải mái | Như bên trái, nạp seed + nội dung demo | Nội dung demo đã soạn sẵn |
| Dữ liệu ban đầu | Migration EF Core + script seed, nằm trong git | Tự chạy khi API khởi động | Như bên trái |
| Người khác truy cập | Không cần | Không cần | Cùng Wi-Fi: IP LAN của laptop. Khác mạng: Cloudflare Tunnel bản nhanh, chỉ bật lúc demo |
| Chi phí | 0đ | 0đ | 0đ |

- Không gửi file database cho nhau. Cấu trúc bảng đi qua migration, dữ liệu mẫu đi qua seed, nên ba máy luôn giống nhau.
- Máy cần: Windows 10/11 bật ảo hóa trong BIOS, WSL2, Docker Desktop, tối thiểu 8 GB RAM (16 GB thoải mái hơn).
- Tải sẵn image một lần để lần chấm đầu không bị chậm: `postgres:17`, `gcc:14`, `python:3.12-slim`, `eclipse-temurin:21-jdk`.
- Link Cloudflare Tunnel: ai có link đều nộp được code chạy trên laptop, nên chỉ bật trong buổi demo rồi tắt.
- Muốn đưa lên mạng thật sau này: thuê VPS Linux và đổi sang Judge0. Nhờ interface `IJudgeClient`, phần còn lại của code giữ nguyên.

---

## 4. Stack và công cụ AI

Backend dùng .NET vì Đức đã quen; chỗ mới là frontend và phần chấm code. Vì vậy Antigravity được giao phần UI, còn Claude Code lo backend và logic chấm.

| Lớp | Chọn | Ghi chú |
|---|---|---|
| Frontend | React + Vite + TypeScript, Tailwind CSS + shadcn/ui, React Router, TanStack Query | shadcn/ui có sẵn form, bảng, dialog nên không phải tự vẽ UI |
| Code editor | `@monaco-editor/react` | Chính là editor của VS Code |
| Hiển thị bài học | react-markdown + remark-gfm + highlight code | Đề bài và bài học đều viết Markdown |
| Backend | ASP.NET Core Web API trên .NET 10 (LTS), EF Core, JWT Bearer, FluentValidation, Swagger | Controller → Service → DbContext, không có lớp Repository (giống dự án cũ). .NET 8 đã hết hỗ trợ từ 10/11/2026 |
| Database | PostgreSQL chạy Docker | |
| Chấm code | `DockerJudgeClient`: mỗi lần chấm tạo một container gcc / python / java qua thư viện Docker.DotNet | Miễn phí, chạy được trên Docker Desktop Windows. Judge0 cần Linux có cgroup v1 nên không chạy trên WSL |
| Hàng đợi chấm | `BackgroundService` + `Channel` của .NET | Chưa cần Redis hay RabbitMQ |
| Kết quả realtime | Frontend hỏi lại (polling) mỗi giây | SignalR để sau |
| Chạy và demo | Một file Docker Compose trên laptop; Cloudflare Tunnel bản nhanh khi cần cho người khác vào | 0đ, không cần VPS |

### Chia việc giữa các công cụ AI

| Công cụ | Ai dùng | Giao việc gì | Không giao |
|---|---|---|---|
| Claude Code | Đức (chính), Moi khi sửa bug ngày 5–6 | Entity, migration, CRUD, DTO; DockerJudgeClient và script chấm; unit test xUnit; refactor nhiều file | Tự quyết cấu hình bảo mật mà không ai review |
| Antigravity (Gemini) | Moi (chính), Miz | Sinh trang React từ mô tả; dùng agent điều khiển trình duyệt để tự bấm thử giao diện, chụp màn hình; viết test Playwright | Sửa code backend, để tránh hai agent cùng sửa một chỗ |
| Gemini (chat) | Miz | Nháp nội dung khóa học, đề bài, bộ test; sinh input biên | Chốt đáp án: lời giải mẫu phải chạy qua hệ thống chấm mới dùng |

### Quy tắc chung cho cả hai công cụ

1. Một file `docs/CONVENTIONS.md` (cấu trúc thư mục, cách đặt tên, format response, lệnh build/test). `CLAUDE.md` chỉ chứa một dòng `@AGENTS.md`. File `AGENTS.md` giữ quy tắc chung cho mọi agent (Claude Code, Antigravity) và trỏ về `CONVENTIONS.md` và `CONTEXT.md`. Cách làm này lấy từ repo digital-sat.
2. Mỗi tính năng làm trên một branch, cho agent lập kế hoạch trước (plan mode), đọc diff rồi mới commit.
3. Người merge phải giải thích được đoạn code đó làm gì. Không hiểu thì hỏi agent cho đến khi hiểu, hoặc viết lại.
4. Không dán key, mật khẩu hay connection string thật vào prompt. Dùng `.env` (không commit) và `.env.example`.
5. Khối "LỊCH SỬ THAY ĐỔI" ở đầu file: nếu nhóm muốn giữ, ghi quy tắc vào `CONVENTIONS.md`. Lưu ý khối này hay gây conflict khi hai người sửa cùng file, mà `git log` đã ghi lại thay đổi rồi.

---

## 5. Thiết kế dữ liệu và API contract

Hai bảng dưới đây phải chốt trước 12h trưa thứ Bảy 5/12. Từ lúc đó Moi code frontend theo Swagger, không đợi backend xong.

### Bảng dữ liệu

| Bảng | Cột chính | Ghi chú |
|---|---|---|
| Users | Id, Email (unique), PasswordHash, DisplayName, Role, CreatedAt | Role: Learner / Author / Admin |
| Courses | Id, OwnerId, Slug (unique), Title, Description, Level, ThumbnailUrl, Status, OrderIndex | OwnerId = Author tạo khóa. Status: Draft / Published |
| Chapters | Id, CourseId, Title, OrderIndex | |
| Lessons | Id, ChapterId, Title, ContentMarkdown, VideoUrl, ProblemId (có thể null), OrderIndex | Bài học có thể gắn một bài tập |
| Problems | Id, OwnerId, Code (unique, vd SUM2), Title, StatementMarkdown, Difficulty, TimeLimitMs, MemoryLimitKb, Tags, IsPublic | OwnerId = Author tạo bài. Tags lưu mảng text |
| TestCases | Id, ProblemId, Input, ExpectedOutput, IsSample, OrderIndex | Test sample hiện trong đề; test ẩn chỉ tác giả bài và Admin xem được |
| Submissions | Id, UserId, ProblemId, Language, SourceCode, Status, Verdict, PassedCount, TotalCount, MaxTimeMs, MaxMemoryKb, CompileOutput, CreatedAt | Status: Pending / Judging / Done |
| SubmissionTestResults | Id, SubmissionId, TestCaseId, Verdict, TimeMs, MemoryKb | Kết quả từng test |
| LessonProgress | UserId, LessonId, CompletedAt | Khóa chính ghép (UserId, LessonId) |
| Enrollments | UserId, CourseId, EnrolledAt | P1 (F19). Khóa chính ghép (UserId, CourseId) |

Verdict dùng chung một enum: AC, WA, TLE, MLE, RE, CE, IE (lỗi hệ thống chấm). Verdict tổng của bài nộp là verdict của test sai đầu tiên, hoặc AC nếu qua hết.

### API

| Method | Đường dẫn | Việc làm | Quyền | Tính năng |
|---|---|---|---|---|
| POST | `/api/auth/register` | Đăng ký (role Learner), trả JWT | Ai cũng gọi được | F1 |
| POST | `/api/auth/login` | Đăng nhập, trả JWT | Ai cũng gọi được | F1 |
| GET | `/api/auth/me` | Thông tin và role của người đang đăng nhập | Đã đăng nhập | F1 |
| GET | `/api/courses` | Danh sách khóa đã xuất bản | Ai cũng gọi được | F2 |
| GET | `/api/courses/{slug}` | Khóa + chương + bài học, kèm tiến độ nếu đã đăng nhập | Ai cũng gọi được | F2, F7 |
| GET | `/api/lessons/{id}` | Nội dung bài học | Đã đăng nhập | F2 |
| POST | `/api/lessons/{id}/complete` | Đánh dấu đã học | Đã đăng nhập | F7 |
| GET | `/api/problems?difficulty=&tag=&page=` | Kho bài tập, có phân trang | Ai cũng gọi được | F3, F11 |
| GET | `/api/problems/{code}` | Đề bài + test sample | Ai cũng gọi được | F3 |
| POST | `/api/run` | Chạy thử với input tự nhập, trả output ngay | Đã đăng nhập | F5 |
| POST | `/api/submissions` | Nộp bài, trả `{id, status: Pending}` | Đã đăng nhập | F5 |
| GET | `/api/submissions/{id}` | Trạng thái + kết quả từng test (frontend gọi lại mỗi giây) | Chủ bài nộp, tác giả bài tập, hoặc Admin | F6 |
| GET | `/api/submissions?problem=&user=&page=` | Lịch sử nộp bài, không kèm source code | Đã đăng nhập | F8 |
| GET | `/api/leaderboard?page=` | Bảng xếp hạng | Ai cũng gọi được | F9 |
| GET, POST, PUT, DELETE | `/api/manage/courses`, `/chapters`, `/lessons`, `/problems` | Quản lý nội dung; Author chỉ thấy và sửa của mình | Author, Admin | F10 |
| POST | `/api/manage/courses/{id}/publish` | Chuyển Nháp ↔ Xuất bản | Chủ khóa hoặc Admin | F10 |
| POST | `/api/manage/problems/{id}/tests` | Upload test dạng .zip (1.in, 1.out, …) | Chủ bài hoặc Admin | F10 |
| PUT | `/api/admin/users/{id}/role` | Cấp hoặc thu quyền Author | Admin | F17 |
| POST | `/api/manage/problems/{id}/validate` | Chấm lời giải mẫu với toàn bộ test | Chủ bài hoặc Admin | F18 (P1) |
| POST | `/api/courses/{slug}/enroll` | Đăng ký khóa | Đã đăng nhập | F19 (P1) |
| GET | `/api/manage/courses/{id}/learners` | Người học trong khóa + tiến độ | Chủ khóa hoặc Admin | F19 (P1) |

**Quy ước response:** lỗi trả theo chuẩn ProblemDetails. Danh sách có phân trang trả `{ items, total, page, pageSize }`. Thời gian dùng UTC, định dạng ISO 8601.

---

## 6. Phân việc

Mỗi module có đúng một người chịu trách nhiệm. Người kia review PR, còn Miz kiểm tra theo kịch bản. Khác với CRM chỉ có backend, lần này có thêm ba điểm nối dễ vỡ: API contract giữa FE và BE, CORS và lưu token ở trình duyệt, chạy cả hệ thống bằng một lệnh `docker compose up`. Cả ba được xử lý từ ngày 1–2.

| Người | Vai trò | Phụ trách | Công cụ AI chính |
|---|---|---|---|
| Đức | BE lead + hạ tầng | Solution .NET, database, auth, API khóa học / bài tập / nộp bài, DockerJudgeClient + worker chấm, API quản lý nội dung, Docker Compose cho cả hệ thống | Claude Code |
| Moi | FE lead | Dựng Vite, layout, routing, lưu token, trang đăng nhập, khóa học, bài học, trang bài tập có Monaco + Run / Submit + kết quả, lịch sử nộp, bảng xếp hạng, trang quản lý nội dung | Antigravity |
| Miz | QA + nội dung | Test plan, kịch bản test, báo bug, bộ test API (Postman hoặc Bruno), test Playwright, thử code độc vào hệ thống chấm, soạn nội dung demo, chạy bản chung mỗi tối | Antigravity + Gemini |

### Ai làm gì theo tính năng

| Tính năng | Backend (Đức) | Frontend (Moi) | Kiểm tra (Miz) |
|---|---|---|---|
| F1 Auth | Register / login / me, hash mật khẩu, JWT, 3 role, policy CanEditContent | Trang đăng ký / đăng nhập, lưu token, chặn route cần đăng nhập, ẩn menu Quản lý với Learner | Sai mật khẩu, email trùng, token hết hạn, Learner gọi /api/manage, Author sửa khóa của người khác |
| F2, F7 Khóa học, tiến độ | API khóa / chương / bài, tính % hoàn thành | Trang danh sách khóa, mục lục, trang bài học Markdown + video, thanh tiến độ | % đúng sau khi học / AC; khóa Nháp không hiện với Learner |
| F3–F6 Bài tập, chấm | API đề, Run, Submit, worker chấm, DockerJudgeClient, so output, tổng hợp verdict | Trang đề + Monaco, chọn ngôn ngữ, nút Run / Submit, polling, bảng kết quả từng test | Mỗi loại verdict có 1 bài mẫu; code độc (vòng lặp vô hạn, fork bomb, gọi mạng, đọc file hệ thống, in output cực lớn) |
| F8, F9 Lịch sử, xếp hạng | API có phân trang, chặn xem code người khác | Bảng lịch sử, trang xem code, bảng xếp hạng | Người A không xem được code của người B; xếp hạng đúng khi hòa điểm |
| F10, F17 Quản lý nội dung, cấp quyền | CRUD /api/manage theo OwnerId, xuất bản, upload test .zip, API cấp quyền Author | Một trang quản lý dùng chung cho Author và Admin: form khóa / bài học, editor Markdown có xem trước, form bài tập + upload test; trang Admin cấp quyền | Đăng ký Learner → Admin cấp Author → tạo khóa từ đầu đến xuất bản → Learner khác học được |
| Nội dung demo | Script seed (kèm tài khoản Admin và Author mẫu) | | 2 khóa (C++ cơ bản, Python cơ bản), khoảng 10 bài học, 15 bài tập, mỗi bài có lời giải mẫu và 5–10 test; nhập bằng tài khoản Author |

Ngày 5–6 không chia theo FE / BE nữa: bug thuộc module của ai thì người đó sửa, ai rảnh thì nhận bug còn lại. Đức nên đọc code React của Moi từ ngày 2 để lúc đó có thể sửa cả hai phía.

---

## 7. Timeline 4/12 – 11/12

Ngày 0 là tối nay. Luồng học và chấm bài phải chạy trên bản chung vào cuối ngày 4 (thứ Ba 8/12). Từ ngày 6 (thứ Năm 10/12) chỉ sửa bug, không thêm tính năng.

### Biểu đồ tổng quan

*Luồng học và chấm xong ngày 4; ba ngày cuối cho quản lý nội dung, sửa bug, demo. Mỗi cột là một ngày, từ tối thứ Sáu 4/12 đến thứ Sáu 11/12.*

Các thanh chồng lên nhau giữa hai người là chỗ phải ghép FE với BE; hôm đó nên ngồi cùng nhau hoặc call.

```mermaid
gantt
    title Luồng học và chấm xong ngày 4; ba ngày cuối cho quản lý nội dung, sửa bug, demo
    dateFormat YYYY-MM-DD
    axisFormat %d/%m
    section Đức · Backend + deploy
    Repo, thử chấm trong Docker        :2026-12-04, 1d
    DB, Auth, chốt Swagger             :2026-12-05, 1d
    API khóa học, tiến độ, compose     :2026-12-06, 1d
    Run, Submit, worker chấm           :2026-12-07, 2d
    API quản lý nội dung, phân quyền   :2026-12-08, 2d
    Sửa bug, tập chạy demo             :2026-12-10, 2d
    section Moi · Frontend
    Vite, Tailwind, shadcn, layout     :2026-12-04, 2d
    Đăng nhập, khóa học, bài học       :2026-12-05, 2d
    Trang bài tập, Monaco, kết quả     :2026-12-07, 2d
    Lịch sử nộp, xếp hạng, hồ sơ       :2026-12-08, 2d
    Trang quản lý nội dung             :2026-12-09, 1d
    Sửa bug, responsive                :2026-12-10, 2d
    section Miz · Test + nội dung
    Test plan, kịch bản test           :2026-12-04, 2d
    Test API và auth (Postman)         :2026-12-06, 1d
    Soạn 2 khóa, 15 bài + test         :2026-12-06, 2d
    Test chấm, thử code độc            :2026-12-08, 2d
    Playwright E2E, hồi quy            :2026-12-09, 2d
    Chạy thử kịch bản demo             :2026-12-11, 1d
    section Mốc chung
    Chốt API contract (12h)            :milestone, 2026-12-05, 0d
    Bản chung đầu tiên (21h)           :milestone, 2026-12-06, 0d
    Luồng học + chấm chạy trên bản chung :milestone, 2026-12-08, 0d
    Ngừng thêm tính năng               :milestone, 2026-12-10, 0d
    Demo                               :milestone, 2026-12-11, 0d
```

### Việc từng ngày

| Ngày | Đức (BE) | Moi (FE) | Miz (QA + nội dung) | Cuối ngày phải có |
|---|---|---|---|---|
| 0 · T6 4/12 (tối) | Repo + 4 file quy ước; tải image; chạy tay `docker run gcc:14` biên dịch Hello World; dựng khung backend | Cài đặt; dựng khung Vite, Tailwind, shadcn/ui, Monaco | Cài Docker Desktop; khung test plan; chọn chủ đề nội dung | Biên dịch được code trong container |
| 1 · T7 5/12 | Schema + migration; Auth (register, login, me) + 3 role; Swagger đủ mọi endpoint (có thể trả dữ liệu giả) | Layout, routing, trang đăng nhập / đăng ký; sinh client TypeScript từ Swagger | 20 kịch bản test F1–F10; bộ Postman cho Auth | API contract chốt lúc 12h |
| 2 · CN 6/12 | API khóa học, chương, bài học, tiến độ; script seed; Docker Compose cho cả hệ thống | Trang danh sách khóa, mục lục, bài học Markdown + video | Chạy bản chung lần đầu, test Auth; bắt đầu soạn khóa 1 | Bản chung đầu tiên: đăng nhập + xem khóa học |
| 3 · T2 7/12 | DockerJudgeClient + script chấm; POST /run, POST /submissions, worker chấm | Trang bài tập: đề, Monaco, chọn ngôn ngữ, nút Run | Test API khóa học; soạn bài tập + test | Run chạy được trên bản chung |
| 4 · T3 8/12 | Đủ verdict TLE / MLE / RE / CE; API lịch sử nộp, xếp hạng; bắt đầu API quản lý nội dung | Submit + polling + bảng kết quả; lịch sử nộp, xếp hạng | Test từng loại verdict; thử code độc | F1–F9 chạy trên bản chung |
| 5 · T4 9/12 | API quản lý nội dung (OwnerId, xuất bản) + upload test .zip + API cấp quyền; sửa bug Critical; P1 nếu kịp | Trang quản lý nội dung (editor Markdown, form bài tập), trang cấp quyền; P1 nếu kịp | Playwright cho luồng chính; nhập nội dung bằng tài khoản Author | Author tạo và xuất bản được khóa + bài tập |
| 6 · T5 10/12 | Ngừng thêm tính năng. Sửa bug; tập chạy demo trên laptop, thử Cloudflare Tunnel | Sửa bug, responsive, trạng thái loading và lỗi | Test hồi quy toàn bộ; chốt danh sách bug còn lại | Bản demo, không còn Blocker |
| 7 · T6 11/12 | Dự phòng, sửa bug cuối | Dự phòng, sửa bug cuối | Chạy thử kịch bản demo 2 lần | Demo |

---

## 8. Quy trình làm việc

Nhánh `main` luôn chạy được bằng `docker compose up`. Mỗi tối Miz pull `main` về và chạy bản chung trên máy mình để test, không test trên máy người đang code.

### Repo và git

- Monorepo trên GitHub: `backend/`, `frontend/`, `deploy/` (Docker Compose, script chấm), `docs/` (CONVENTIONS, test plan).
- Branch theo tính năng: `feat/be-auth`, `feat/fe-problem-page`, `fix/submit-timeout`. Mở PR vào `main`, người còn lại review, squash merge.
- Commit theo kiểu `feat: ...`, `fix: ...`, `test: ...` để đọc lịch sử cho nhanh.
- Bật branch protection cho `main`: cấm push thẳng, cần 1 approve.
- GitHub Actions tối thiểu (miễn phí với repo private trong hạn mức): build backend + chạy xUnit, build frontend. PR đỏ thì không merge.

### Nhịp mỗi ngày

| Giờ | Việc | Ai |
|---|---|---|
| 9:00 | Standup 10 phút: hôm qua xong gì, hôm nay làm gì, đang kẹt gì | Cả nhóm |
| Cả ngày | Code trên branch, PR nhỏ, review trong vòng 2 giờ | Đức, Moi |
| 21:00 | Merge các PR đã duyệt vào main | Đức |
| 21:30 | Pull main, `docker compose up --build`, chạy kịch bản test, ghi bug | Miz |
| 23:00 | Đọc bug, xếp vào việc ngày mai | Đức, Moi |

Giờ cụ thể đổi theo lịch học của nhóm, miễn giữ đủ vòng: code → merge → test trên bản chung → xếp bug.

### Bug và việc

- Dùng GitHub Issues + GitHub Projects, cột: Todo, Doing, Review, Done.
- Mỗi bug gồm: các bước tái hiện, kết quả mong đợi, kết quả thực tế, ảnh chụp hoặc response, mức độ.
- Mức độ: **Blocker** (không demo được), **Critical** (sai kết quả chấm, lộ dữ liệu), **Major** (tính năng lỗi nhưng có cách đi vòng), **Minor** (giao diện, chính tả).
- Blocker và Critical sửa ngay trong ngày. Minor để sang ngày 6.

### Một việc được coi là xong khi

1. Chạy được trên máy và CI xanh.
2. Swagger đã cập nhật nếu đổi API.
3. Có unit test cho logic (chấm bài, tính tiến độ, phân quyền), hoặc đã qua kịch bản test tay của T.
4. PR đã được người kia approve.

### Vòng làm việc với agent cho mỗi tính năng

1. Tạo branch, mở Claude Code (hoặc Antigravity) trong thư mục tương ứng.
2. Prompt gồm: mã tính năng (vd F5), dòng API liên quan ở mục 5, tiêu chí xong.
3. Yêu cầu nó lập kế hoạch trước; sửa kế hoạch nếu sai hướng.
4. Cho code, tự chạy build và test, tự sửa lỗi.
5. Đọc diff, chạy thử tay, commit, mở PR.

---

## 9. Rủi ro và phương án dự phòng

Rủi ro lớn nhất vẫn là phần chấm code, nên bước chạy code trong container được thử ngay tối nay.

| Rủi ro | Dấu hiệu sớm | Phương án |
|---|---|---|
| Docker Desktop không chạy trên máy (chưa bật ảo hóa, lỗi WSL2) | Tối nay chưa chạy được `docker run gcc:14` | Bật ảo hóa trong BIOS, chạy `wsl --install`; vẫn lỗi thì dùng máy thành viên khác làm máy demo. Cách chấm nằm sau `IJudgeClient` nên đổi không ảnh hưởng code khác |
| Code người dùng phá máy | Miz thử code độc làm treo máy hoặc đọc được file | Container không mạng, RAM 256 MB, tối đa 64 tiến trình, giới hạn thời gian và dung lượng output; xóa sau mỗi lần chấm |
| Laptop chậm khi chấm | Một bài nộp mất hơn 5 giây | Tải sẵn image; chạy mọi test trong cùng một container; worker chấm tối đa 2 bài cùng lúc |
| Frontend chậm vì mới làm full stack | Hết ngày 3 (7/12) trang bài tập chưa bấm Run được | Dùng component shadcn/ui có sẵn; trang quản lý rút về form đơn giản; Đức nhận trang cấp quyền |
| FE và BE lệch nhau | Lỗi 400 / 404 / CORS khi ghép | Chốt Swagger ngày 1, sinh client TypeScript từ Swagger, ghép thử từ ngày 2 |
| AI sinh code không ai hiểu | PR hàng nghìn dòng, review cho qua | PR dưới khoảng 400 dòng; người merge phải giải thích được |
| Thiếu nội dung lúc demo | Ngày 4 chưa có đề và test | Miz soạn nội dung từ ngày 2, song song với test |
| Hỏng đúng lúc demo | Đến ngày 6 mới chạy cả hệ thống lần đầu | Chạy bản chung từ tối ngày 2; tập demo ngày 6 trên đúng laptop sẽ dùng |
| Bận lịch học trên trường | Một người mất cả ngày | Ngày 7 là ngày dự phòng; cắt P1 trước, không đụng P0 |
| Hết lượt dùng công cụ AI | Agent báo hết quota | Hai công cụ thay nhau; việc nhỏ thì tự code |
| Lộ bí mật công ty cũ | Repo chứa code hoặc key của công ty | Chỉ học cách tổ chức, không commit file nào từ dự án cũ vào repo nhóm |

---

## 10. Checklist tối nay (thứ Sáu 4/12)

- [ ] Gửi tài liệu này cho Moi và Miz, chốt giờ standup
- [ ] Cả nhóm: cài đặt theo danh sách Đức gửi trong nhóm chat
- [ ] Đức: tạo repo GitHub, mời 2 bạn, chép 4 file quy ước vào, bật branch protection cho main
- [ ] Đức: tải 4 image, biên dịch và chạy Hello World C++ trong container `gcc:14` (việc quan trọng nhất tối nay)
- [ ] Đức: dựng khung backend bằng Claude Code
- [ ] Moi: dựng khung frontend bằng Antigravity
- [ ] Miz: cài Docker Desktop, viết khung test plan và 20 kịch bản test cho F1–F10, chọn chủ đề 2 khóa học và 15 bài tập
- [ ] Tạo GitHub Project và nhập F1–F19 thành issue (có thể để sáng mai)

---

## Nguồn

- VNOJ – VNOI Online Judge
- Mã nguồn VNOJ (fork của DMOJ)
- Google Antigravity – giới thiệu từ Google
- Antigravity 2.0: app, CLI, SDK
- Repo tham khảo digital-sat
- .NET 8 và .NET 9 hết hỗ trợ ngày 10/11/2026 (Microsoft)
