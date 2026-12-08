# Đồ Án I — Nền tảng học lập trình trực tuyến & Chấm bài tự động (CodeForge)

Hệ thống học lập trình theo lộ trình khóa học (kiểu Codelearn) tích hợp máy chấm mã nguồn tự động theo bộ test (kiểu VNOJ).

## Cấu trúc thư mục

- `frontend/` — Ứng dụng giao diện người dùng (React 18 + Vite + TypeScript + Tailwind CSS + Monaco Editor Offline + TanStack Query).
- `backend/` — ASP.NET Core .NET 10 + EF Core + PostgreSQL (`App.sln`: Api / Application / Domain / Infrastructure).
- `deploy/` — `docker-compose.dev.yml` chạy Postgres cho lúc code.

## Khởi chạy Backend

Cần .NET SDK 10 và Docker Desktop. Chạy từ thư mục gốc repo:

```powershell
Copy-Item .env.example .env   # rồi sửa mật khẩu trong .env
docker compose --env-file .env -f deploy/docker-compose.dev.yml up -d
cd backend
dotnet tool restore
dotnet user-secrets --project src/Api set "ConnectionStrings:Default" "<giống ConnectionStrings__Default trong .env>"
dotnet user-secrets --project src/Api set "Jwt:Secret" "<chuỗi ngẫu nhiên tối thiểu 32 ký tự>"
dotnet run --project src/Api
```

API chạy ở `http://localhost:5000` (Swagger: `/swagger`, health: `/health`). Ở môi trường Development, API tự áp migration và nạp dữ liệu mẫu (6 tài khoản, 3 khóa học, 7 bài tập) khi database còn trống. Postgres dev mở ở cổng **5433**.

## Khởi chạy nhanh phần Frontend

```powershell
cd frontend
npm ci
npm run dev
```

Truy cập `http://localhost:5173`. Mặc định ứng dụng bật sẵn **Mock API** có đầy đủ dữ liệu mẫu và bộ chấm mô phỏng để chạy thử độc lập; khi ghép với Backend ASP.NET Core chỉ cần chuyển sang **Live API** trên thanh điều hướng hoặc đặt `VITE_USE_MOCK=false` trong `frontend/.env`.

## Kiểm thử tự động

```powershell
cd frontend
npm test          # Kiểm thử unit và tích hợp giao diện (Vitest)
npm run test:e2e  # Kiểm thử các kịch bản demo trên Chrome (Playwright)
npm run build     # Kiểm tra TypeScript & đóng gói Production
```

Xem [hướng dẫn ghép Live API](frontend/README.md#ghép-với-backend-net-của-đức) để cấu hình proxy và đối chiếu Swagger.
