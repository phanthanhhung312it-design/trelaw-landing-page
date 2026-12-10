# TRELAW – Landing Page Tư vấn Luật

Landing page giới thiệu dịch vụ tư vấn pháp lý, dành cho khách hàng cá nhân và doanh nghiệp đang tìm kiếm đơn vị tư vấn luật.

## Live Demo

[Mở Landing Page TRELAW](https://phanthanhhung312it-design.github.io/trelaw-landing-page/)

GitHub Actions tự động build và deploy khi có commit mới lên nhánh `main`. Nếu Pages chưa được bật tự động, chọn **Settings → Pages → Build and deployment → Source → GitHub Actions**.

## Chức năng chính

- Giới thiệu công ty và các dịch vụ pháp lý.
- Trình bày quy trình tư vấn 4 bước, tiêu chí lựa chọn và hồ sơ luật sư.
- FAQ dạng accordion, form đăng ký tư vấn và thông tin liên hệ.
- Điều hướng đến các section, hiệu ứng xuất hiện khi cuộn và giao diện responsive.
- Chuyển đổi Light/Dark Mode, lưu lựa chọn giao diện trên trình duyệt.

> Form hiện chỉ hiển thị thông báo xác nhận ở frontend, chưa gửi dữ liệu đến backend. Thông tin liên hệ và hồ sơ luật sư đang là dữ liệu mẫu.

## Công nghệ

- React 18, React DOM và JavaScript (ES modules).
- Vite 6 cùng `@vitejs/plugin-react`.
- HTML5 và CSS3.
- `IntersectionObserver` cho hiệu ứng khi cuộn; icon SVG được viết trực tiếp, không dùng thư viện UI/animation bổ sung.
- Docker, Docker Compose và Nginx để build và phục vụ bản production.

## Cấu trúc dự án

```text
.
├── src/
│   ├── main.jsx          # Giao diện React và nội dung landing page
│   └── styles.css        # Giao diện, animation và responsive
├── index.html            # HTML gốc của Vite
├── package.json          # Dependencies và scripts
├── package-lock.json     # Khóa phiên bản dependencies
├── vite.config.js        # Cấu hình Vite và React
├── .github/workflows/
│   └── deploy-pages.yml  # Tự động triển khai lên GitHub Pages
├── Dockerfile            # Build ứng dụng và image Nginx production
├── nginx.conf            # Cấu hình phục vụ static files và SPA routing
├── compose.yaml          # Cấu hình chạy container
├── .dockerignore         # Loại trừ file không cần khi build image
└── .gitignore            # Loại trừ dependencies và file build khỏi Git
```

## Cài đặt và chạy local

Cần cài Node.js và npm.

```bash
git clone https://github.com/phanthanhhung312it-design/trelaw-landing-page.git
cd trelaw-landing-page
npm ci
npm run dev
```

Mở URL được Vite hiển thị trong terminal. Tạo bản production bằng:

```bash
npm run build
```

## Docker

Cần cài Docker Desktop hoặc Docker Engine có Docker Compose.

```bash
docker compose build
docker compose up -d
```

Trang được phục vụ tại [http://localhost:8080](http://localhost:8080). Dừng và gỡ container cùng network bằng:

```bash
docker compose down
```

## Responsive

Giao diện thích ứng với Desktop, Tablet và Mobile: điều hướng và lưới nội dung thay đổi theo kích thước màn hình, form và các section được bố trí lại để tránh tràn ngang.
