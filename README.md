# Cảm nghiệm Chúa Thánh Thần - Next.js Academic Website

Website trình bày báo cáo thần học theo cấu trúc học thuật, tối ưu khả năng đọc dài, điều hướng bằng TOC, và đối chiếu trích dẫn theo mã nguồn.

## 1. Mục tiêu dự án

- Trình bày nội dung chuyên khảo rõ ràng, dễ theo dõi trên desktop/mobile.
- Giữ văn bản tiếng Việt đúng mã hóa UTF-8, chống lỗi mojibake tái diễn.
- Bảo toàn liên kết giữa TOC, section, citation marker và mục tham chiếu.
- Đảm bảo trải nghiệm đọc học thuật: typography ổn định, bố cục rộng có kiểm soát.

## 2. Công nghệ

- Next.js 14 (App Router)
- React 18 + TypeScript
- Tailwind CSS
- next/font (Be Vietnam Pro + Noto Serif)
- Script kiểm tra nội dung custom bằng Node.js (`.mjs`)

## 3. Cấu trúc thư mục

```text
app/
  layout.tsx                 # Root layout, metadata, skip-link, font variables
  page.tsx                   # Trang chính, layout TOC + nội dung
  globals.css                # Design tokens, typography, interaction styles

components/
  Layout/
    Sidebar.tsx              # TOC desktop sticky
    MobileNav.tsx            # TOC mobile drawer
    navItems.ts              # Danh sách mục lục nguồn chuẩn
  Sections/
    Introduction.tsx
    Part1Foundation.tsx
    Part2Grace.tsx
    Part3SevenGifts.tsx
    Part4Fruits.tsx
    Part5Prayer.tsx
    Part6Mystery.tsx
    Part7Testimonies.tsx
    Part8DataContext.tsx
    Conclusion.tsx
    References.tsx           # Danh mục nguồn với id ref-N
  Shared/
    CitationEnhancer.tsx     # Tự động chuyển dấu câu + số thành marker [N]
    DataTable.tsx
    Reveal.tsx
    ScrollToTop.tsx
    ScriptureQuote.tsx
    SectionHeading.tsx

scripts/
  dev-always.ps1             # Giữ dev server chạy liên tục (auto-restart)
  check-encoding.mjs         # Phát hiện lỗi encoding tiếng Việt
  check-content-integrity.mjs# Kiểm tra TOC/section/ref/citation
```

## 4. Luồng hiển thị nội dung

1. `app/page.tsx` render toàn bộ section theo thứ tự nghiên cứu.
2. `Sidebar.tsx` và `MobileNav.tsx` dùng `navItems.ts` để tạo TOC.
3. `CitationEnhancer.tsx` quét `.prose-body`, tự gắn marker `[N]` trỏ tới `#ref-N`.
4. `References.tsx` là nguồn chuẩn tham chiếu để script integrity đối chiếu.

## 5. Scripts và cách dùng

Cài dependencies:

```bash
npm install
```

Chạy dev nhanh (local 3000):

```bash
npm run dev
```

Chạy dev một lần (không vòng lặp restart):

```bash
npm run dev:once -- --hostname localhost --port 3000
```

Chạy dev nền tự duy trì (Windows):

```bash
npm run dev:always
```

Build production:

```bash
npm run build
npm run start
```

Lint + guard:

```bash
npm run lint
```

Chạy guard độc lập:

```bash
npm run check:encoding
npm run check:content
```

## 6. Chất lượng và guard nội dung

### 6.1 `check:encoding`

- Quét `app/**`, `components/**`, `README.md`.
- Dò pattern mixed mojibake, fail nếu phát hiện file có thể repair.

### 6.2 `check:content`

- Fail nếu TOC id không có section tương ứng.
- Fail nếu section id không có trong TOC.
- Fail nếu trùng `ref` id trong `References.tsx`.
- Fail nếu citation marker `[N]` không có `ref-N` tương ứng.

## 7. Accessibility và UX hiện có

- TOC desktop sticky + active state theo viewport.
- Mobile drawer đóng bằng click nền hoặc phím `Esc`.
- Body scroll lock khi mở drawer mobile.
- `skip-link` để chuyển nhanh đến nội dung chính.
- Focus ring rõ cho thành phần tương tác quan trọng.

## 8. Quy ước nội dung

- Mỗi section phải có `id` duy nhất.
- Mọi citation trong nội dung phải có nguồn tương ứng trong `References.tsx`.
- Không hardcode tham chiếu kiểu không tồn tại trong danh mục nguồn.
- Ưu tiên UTF-8, tránh copy/paste từ nguồn gây lỗi mã hóa.

## 9. Troubleshooting

### 9.1 Lỗi `Cannot find module './666.js'`

Nguyên nhân thường gặp: cache `.next` lệch chunk trong quá trình hot reload dài.

Khắc phục:

1. Dừng dev server.
2. Xóa thư mục `.next`.
3. Chạy lại `npm run dev` hoặc `npm run dev:always`.

### 9.2 Lỗi `spawn EPERM` khi chạy dev

Nguyên nhân: môi trường sandbox/permission chặn Next.js spawn process con.

Khắc phục:

- Chạy terminal với quyền phù hợp.
- Nếu dùng môi trường hạn chế, chạy lệnh ngoài sandbox.

### 9.3 Lỗi quyền ghi `.next/cache/eslint`

Khắc phục:

- Dừng mọi tiến trình `next dev`.
- Xóa `.next` rồi chạy lại.
- Nếu cần, mở terminal quyền cao để reset ACL thư mục dự án.

## 10. Checklist trước khi bàn giao

```bash
npm run check:encoding
npm run check:content
npm run lint
npm run build
```

Nếu tất cả pass, dự án ở trạng thái sẵn sàng chạy và review nội dung.

## 11. Ghi chú vận hành

- Dự án tối ưu cho tiếng Việt và cấu trúc học thuật dài.
- Khi chỉnh nội dung section hoặc references, luôn chạy lại `check:content`.
- Khi thay đổi văn bản nhiều, luôn chạy `check:encoding` trước khi commit.

## 12. GitHub repository

Repository mục tiêu:

```text
https://github.com/tuananhhusc/Cam-Nghiem-Ve-Chua-Thanh-Than-Trong-Doi-Song-Duc-Tin-Kito-Giao.git
```

Thiết lập local và push lần đầu:

```bash
git init
git branch -M main
git remote add origin https://github.com/tuananhhusc/Cam-Nghiem-Ve-Chua-Thanh-Than-Trong-Doi-Song-Duc-Tin-Kito-Giao.git
git add .
git commit -m "Initial project setup and quality tooling"
git push -u origin main
```

## 13. Deploy GitHub Pages

Dự án đã có workflow tự động tại:

```text
.github/workflows/deploy-pages.yml
```

Workflow sẽ chạy khi push lên `main`, build static site (`out/`) và deploy lên GitHub Pages.

### 13.1 Cấu hình cần bật trên GitHub

1. Vào `Settings` của repo.
2. Mở mục `Pages`.
3. Ở `Build and deployment`, chọn `Source = GitHub Actions`.
4. Push lên `main` để workflow chạy deploy.

### 13.2 URL sau khi deploy

Thông thường trang sẽ ở dạng:

```text
https://tuananhhusc.github.io/Cam-Nghiem-Ve-Chua-Thanh-Than-Trong-Doi-Song-Duc-Tin-Kito-Giao/
```

Lưu ý:

- `next.config.mjs` đã cấu hình `output: "export"` và tự set `basePath/assetPrefix` khi chạy trên GitHub Actions.
- Nếu đổi tên repository, cần cập nhật lại hằng `repoName` trong `next.config.mjs`.
