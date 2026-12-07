# CodeForge Frontend (Phần của Moi — FE Lead)

Frontend ứng dụng **Học lập trình trực tuyến & Chấm code tự động** bám sát 100% thiết kế ở Mục 4 & Mục 5 trong `ke-hoach-7-ngay-web-day-code.md` (đầy đủ P0 + P1).

## 1. Chạy trên máy phát triển

```powershell
cd frontend
npm install
npm run dev
```

Mở trình duyệt tại `http://localhost:5173`.
*(Trình soạn thảo Monaco Editor đã được đóng gói chạy local 100% offline, không phụ thuộc mạng hay CDN khi đi demo đồ án).*

## 2. Chạy bộ kiểm thử tự động (Vitest + Playwright E2E)

```powershell
# Unit & Component Integration Tests (22 bài test bao phủ F1–F13, F17–F19, phân quyền RBAC & Judge)
npm test

# E2E Browser Tests trên Chrome thật (4 kịch bản Demo chính + Upload .zip + Responsive Mobile)
npm run test:e2e

# Đóng gói bản Production (TypeScript + Vite)
npm run build
```

## 3. Hai chế độ API (Mock API & Live ASP.NET Core API)

- **Mặc định (`Mock API`)**: Chạy độc lập ngay trên trình duyệt mà chưa cần Backend của Đức, có sẵn:
  - 3 tài khoản mẫu đăng nhập 1-click ở `/login`:
    - **Learner**: `learner@bkcode.vn` / `Learner@123`
    - **Author**: `author@bkcode.vn` / `Author@123`
    - **Admin**: `admin@bkcode.vn` / `Admin@123`
  - 2 khóa học đã xuất bản + 1 khóa học Nháp, 7 bài tập đủ độ khó, bộ test mẫu & ẩn, mô phỏng bất đồng bộ `Pending -> Judging -> Done` cho polling mỗi 1 giây và parser `.zip` (`1.in`/`1.out`).
- **Khi ghép với Backend .NET của Đức (`Live API`)**:
  - Bấm nút **Mock API / Live API** ngay trên thanh Navbar, hoặc đặt `VITE_USE_MOCK=false` trong `.env`.
  - Mọi request `/api/*` tự động gắn header `Authorization: Bearer <token>` và proxy sang `http://localhost:5000` (cấu hình trong `vite.config.ts`) hoặc qua Nginx trong `Dockerfile`.
