# Đồ Án I — Nền tảng học lập trình trực tuyến & Chấm bài tự động (CodeForge)

Hệ thống học lập trình theo lộ trình khóa học (kiểu Codelearn) tích hợp máy chấm mã nguồn tự động theo bộ test (kiểu VNOJ).

## Cấu trúc thư mục

- `frontend/` — Ứng dụng giao diện người dùng (React 18 + Vite + TypeScript + Tailwind CSS + Monaco Editor Offline + TanStack Query).
- `ke-hoach-7-ngay-web-day-code.md` — Tài liệu đặc tả kiến trúc, phạm vi tính năng (F1–F19), thiết kế CSDL & API contract.

## Khởi chạy nhanh phần Frontend

```powershell
cd frontend
npm install
npm run dev
```

Truy cập `http://localhost:5173`. Mặc định ứng dụng bật sẵn **Mock API** có đầy đủ dữ liệu mẫu và bộ chấm mô phỏng để chạy thử độc lập; khi ghép với Backend ASP.NET Core chỉ cần chuyển sang **Live API** trên thanh điều hướng hoặc đặt `VITE_USE_MOCK=false` trong `frontend/.env`.

## Kiểm thử tự động

```powershell
cd frontend
npm test          # 22 bài Unit, Security RBAC & UI Integration Test (Vitest)
npm run test:e2e  # 4 kịch bản E2E trên trình duyệt Chrome thật (Playwright)
npm run build     # Kiểm tra TypeScript & đóng gói Production
```
