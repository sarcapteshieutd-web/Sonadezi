# Rà soát giao diện App dịch – mốc trước khi làm mới (translator-v89)

- Thời điểm: 09/12/2026. Chụp tự động bằng Playwright (Chromium) ở chế độ Dùng thử, không đăng nhập; 3 khổ: điện thoại 390×844 (`dt-`), máy tính bảng 820×1180 (`mtb-`), máy tính 1440×900 (`mt-`).
- Ảnh trong `anh-ra-soat/`: `*-1-cong` (màn chọn tài khoản), `*-2-man-chinh`, `*-3-hop`, `*-4-cai-dat`, `*-5-phu-de`.
- Giới hạn: máy chụp không có micro nên màn Họp luôn báo "Micro bị ngắt"; chưa chụp được giao diện tài khoản Nội bộ, phòng họp QR, báo cáo sau họp, khu Quản trị (cần đăng nhập). Các màn này cần người dùng chụp bổ sung hoặc đánh giá ở Bước 3.

## 1. Điểm mạnh hiện có

- Đã dùng màu thương hiệu (xanh `#0d4792` / `#0a3a78`), phông Be Vietnam Pro, logo Sonadezi Long Thành trên thanh đầu, màn chờ, màn trống.
- Bố cục đáp ứng: máy tính hiển thị hai cột song ngữ; điện thoại một cột.
- Nút micro lớn, dễ thấy; nút đổi chiều ngôn ngữ nổi bật.

## 2. Vấn đề phát hiện (xếp theo ưu tiên)

| # | Ưu tiên | Màn | Vấn đề | Đề xuất cho Bước 3 |
|---|---|---|---|---|
| 1 | Cao | Chọn tài khoản (`dt-1-cong`) | Nêu tên nhà cung cấp kỹ thuật (MyMemory, Google Cloud Translation, Google WaveNet) – nhân viên không cần biết, trông thiếu chuyên nghiệp | Mô tả theo lợi ích: "Dịch nhanh", "Lưu biên bản", "Chế độ hội nghị" |
| 2 | Cao | Chọn tài khoản | Tiêu đề "Chọn loại tài khoản" hiện khung viền đen (vòng focus) ngay khi mở | Chỉ hiện vòng focus khi dùng bàn phím (`:focus-visible`) |
| 3 | Cao | Màn chính, Họp | Hàng nút biểu tượng (Aa, ◫, QR, CC, ⛶; trên máy tính thêm 🔍, ≡, A−, A+) không có chữ, người mới khó hiểu | Gom vào menu "Hiển thị" có nhãn chữ; giữ 2–3 nút hay dùng nhất |
| 4 | Cao | Màn Họp (`dt-3-hop`) | Khi họp vẫn hiện lời chào màn trống ("Bấm micro…") và có 2 nút micro/gửi; trạng thái micro là khung đỏ lớn chiếm chỗ | Trong họp: ẩn lời chào, dùng đèn trạng thái gọn (phối hợp thread bắt chữ) |
| 5 | Trung bình | Màn chính | Thông báo "Đang dùng bản Dùng thử" che lên ô chọn ngôn ngữ | Đặt thông báo ở cuối màn hình hoặc nhãn cố định nhỏ trên thanh đầu |
| 6 | Trung bình | Cài đặt (`dt-4-cai-dat`) | Còn nhắc MyMemory, "hạn mức 5.000 lên 50.000 ký tự/ngày"; ghi chú Cloud Text-to-Speech có giá cước (`#noteTts`) | Gỡ chữ kỹ thuật và giá cước khỏi giao diện nhân viên, chỉ giữ ở Quản trị |
| 7 | Trung bình | Phụ đề chiếu (`*-5-phu-de`) | Nền đen trơn, không có dấu hiệu thương hiệu; chữ chờ màu xám nhạt khó thấy trên máy chiếu | Nền xanh thẫm thương hiệu, logo nhỏ ở góc, chữ trạng thái rõ hơn |
| 8 | Trung bình | Máy tính (`mt-2-man-chinh`) | Thanh ngôn ngữ và thanh chế độ lệch hàng, nhiều khoảng trắng; nút micro lệch khỏi trục giữa | Căn lại lưới: thanh chọn ngôn ngữ + chế độ một hàng, micro chính giữa |
| 9 | Thấp | Màn chính | Logo màn trống hơi nhạt, chữ gợi ý cỡ nhỏ (12–13 px trên điện thoại) | Cỡ chữ tối thiểu 14 px trên điện thoại |
| 10 | Thấp | Chung | Chưa có biểu tượng/nhãn cho ngôn ngữ (cờ hoặc mã EN/ZH/JA/KO) | Thêm mã ngôn ngữ để chọn nhanh |

## 3. Số thao tác để bắt đầu họp (tài khoản đã đăng nhập)

Hiện tại: chọn ngôn ngữ nguồn (1) → chọn ngôn ngữ đích (2) → bấm "Họp" (3) → (tùy chọn) chọn kịch bản họp (4). Đạt mục tiêu ≤ 3 thao tác nếu ngôn ngữ đã nhớ từ lần trước; cần kiểm tra thêm việc app có nhớ cặp ngôn ngữ hay không.
