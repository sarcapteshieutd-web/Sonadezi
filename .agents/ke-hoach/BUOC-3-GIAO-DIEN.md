# Bước 3 – Làm mới giao diện theo nhận diện Sonadezi Long Thành

- Nhánh: nhánh riêng do thread "Làm mới giao diện theo nhận diện Sonadezi" tạo, tách từ `895d5d2` (translator-v89).
- Mục tiêu: giao diện chuyên nghiệp, mang hình ảnh công ty, người mới dùng lần đầu bắt đầu họp được trong 3 thao tác.
- Ràng buộc: JavaScript/CSS thuần + Tailwind đã có; không thêm framework; không đổi logic nghe/dịch (thuộc Bước 2).

## 1. Giai đoạn A – Bản mẫu để duyệt (không sửa mã app)

1. **Chuẩn hóa bộ nhận diện trong app** (`translator/docs/NHAN-DIEN.md`):
   - Màu: xanh thương hiệu hiện có `brand-600 #0d4792`, `brand-700 #0a3a78`, `brand-900 #072a58`; bổ sung màu nhấn và màu trạng thái (xanh lá/vàng/đỏ) đạt tương phản WCAG AA.
   - Phông: Be Vietnam Pro (đã có 400–700). Thang cỡ chữ: 12/14/16/20/24/32.
   - Logo: `logo-full.png`, `logo-mark.png`; quy tắc khoảng trống, nền sáng/tối.
   - Bo góc, đổ bóng, khoảng cách theo lưới 4 px; bộ biểu tượng nét thống nhất.
   - Nếu người dùng gửi tài liệu nhận diện chính thức, thay toàn bộ theo tài liệu đó.
2. **Bản mẫu HTML tĩnh** (Artifact để xem trên điện thoại và máy tính) cho 5 màn hình:
   - Màn chính tối giản: chọn cặp ngôn ngữ 1 chạm (cờ + tên), 3 thẻ chế độ lớn (Trò chuyện / Họp / Biên bản), nút bắt đầu lớn.
   - Màn đang họp: đèn trạng thái micro, đồng hồ, khung hội thoại hai cột (nguyên văn – bản dịch), nút dừng rõ ràng; tùy chọn ít dùng gom vào một ngăn.
   - Màn hình chiếu phụ đề: nền tối thương hiệu, logo nhỏ góc, chữ lớn, 2 dòng song ngữ.
   - Báo cáo/biên bản sau họp: đầu trang có logo, tên cuộc họp, thời gian, người tham dự; bản in/PDF đẹp để gửi khách.
   - Màn đăng nhập và màn chờ: giữ hiệu ứng logo hiện có, rút gọn chữ.
3. Gửi người dùng duyệt; ghi lại góp ý vào `translator/docs/NHAN-DIEN.md`.

## 2. Giai đoạn B – Áp dụng (sau khi duyệt)

1. Cập nhật `tailwind.config.js` (màu, cỡ chữ), `input.css`, `ui.css`; build lại `styles.css` theo lệnh trong CLAUDE.md.
2. Sắp lại `index.html` theo bản mẫu; giữ nguyên `id` mà `app.js` đang dùng, hoặc đổi đồng thời ở hàm dựng giao diện.
3. Rà và Việt hóa toàn bộ chữ trên giao diện nhân viên; gỡ chữ còn nhắc bảng giá/thanh toán (ví dụ ghi chú Cloud Text-to-Speech trong Cài đặt) khỏi giao diện nhân viên, chỉ để ở phần Quản trị.
4. Biên bản sau họp: mẫu in (`@media print`) có logo, đầu trang, chân trang "Sonadezi Long Thành – Tài liệu nội bộ".
5. Kiểm tra khả năng tiếp cận: vùng chạm ≥ 44 px, nhãn `aria-label`, tương phản AA, hỗ trợ `prefers-reduced-motion` (đã có ở màn chờ).
6. Cập nhật `manifest.json` (màu `theme_color`, tên ngắn) nếu bộ nhận diện thay đổi.
7. Tăng `CACHE`.

## 3. Danh sách tệp ĐÓNG

`translator/index.html`, `ui.css`, `input.css`, `tailwind.config.js`, `styles.css`, `icons/*`, `manifest.json`, `fonts.css`, `service-worker.js` (chỉ `CACHE`), `report.js` (chỉ phần dựng HTML báo cáo, giữ kiểm thử đạt), `captions.js` (chỉ phần trình bày), các hàm dựng giao diện trong `app.js` (không đụng hàm luồng nghe của Bước 2), `translator/docs/NHAN-DIEN.md`.
KHÔNG ĐỔI: `src/room.js`, `room.bundle.js`, `firebase/*`, `stt-*.js`, app ở thư mục gốc.

## 4. Tiêu chí nghiệm thu

1. Người dùng đã duyệt bản mẫu trước khi sửa mã.
2. `node cong-cu/kiem-tra-dich.js` đạt.
3. Ảnh chụp trước/sau ở 3 khổ màn hình (dùng công cụ chụp của Bước 1).
4. Từ mở app đến bắt đầu họp ≤ 3 thao tác (đã đăng nhập).
5. Không còn chữ về giá cước trên giao diện nhân viên; không có chữ tiếng Anh chưa Việt hóa ngoài tên ngôn ngữ.
6. Thử trên Android Chrome, iPhone Safari, máy tính Chrome: không vỡ bố cục, micro và phòng họp vẫn hoạt động.

## 5. Phụ thuộc

- Tài liệu nhận diện chính thức của công ty (nếu có).
- Danh sách ưu tiên giao diện từ báo cáo Bước 1 (không bắt buộc để bắt đầu Giai đoạn A).
