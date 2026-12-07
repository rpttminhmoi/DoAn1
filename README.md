# Đồ Án I — Nền tảng học lập trình trực tuyến & Chấm bài tự động (CodeForge)

Hệ thống học lập trình theo lộ trình khóa học (kiểu Codelearn) tích hợp máy chấm mã nguồn tự động theo bộ test (kiểu VNOJ).

## Cấu trúc thư mục

- `frontend/` — Ứng dụng giao diện người dùng (React 18 + Vite + TypeScript + Tailwind CSS + Monaco Editor Offline + TanStack Query).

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
