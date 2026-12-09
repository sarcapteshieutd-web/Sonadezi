# Bước 1 – Đo hiện trạng bắt chữ và giao diện

- Nhánh: `claude/project-thread-prxii1`, tách từ `895d5d2` (translator-v89).
- Mục tiêu: có SỐ ĐO thay cho cảm nhận, để Bước 2 và 3 sửa đúng chỗ và chứng minh được mức cải thiện.
- Không sửa mã app. Không tăng `CACHE`.

## 1. Đo bắt chữ

### 1.1 Bộ văn bản đọc thử (`cong-cu/do-bat-chu/kich-ban/*.txt`)

| Mã | Ngôn ngữ | Nội dung | Độ dài |
|---|---|---|---|
| VI-1 | Việt | Giới thiệu KCN Long Thành: vị trí, diện tích, hạ tầng, khoảng cách sân bay Long Thành, cảng Cái Mép Thị Vải | ~150 từ |
| VI-2 | Việt | Trao đổi giá thuê đất, phí quản lý, thời hạn thuê, tiến độ bàn giao; nhiều con số | ~150 từ |
| VI-3 | Việt | Câu hỏi đáp ngắn kiểu họp (10 câu, 3–10 từ/câu) | ~80 từ |
| EN-1 | Anh | Nhà đầu tư hỏi về điện, nước, xử lý nước thải, ưu đãi thuế, thủ tục IRC/ERC | ~150 từ |
| ZH-1 | Trung | Nội dung tương tự EN-1 | ~250 ký tự |
| TEN | Việt + Anh | Danh sách 30 tên riêng đọc trong câu (Sonadezi, Long Phước 1, Châu Đức, Nhơn Trạch…) | 30 câu |

Văn bản tiếng Anh, Trung do trợ lý soạn; người có chuyên môn nên xem lại trước khi dùng làm chuẩn.

### 1.2 Tình huống thử

| Mã | Thiết bị, trình duyệt | Môi trường | Chế độ app |
|---|---|---|---|
| S1 | Android Chrome | Phòng họp nhỏ, nói cách 0,5 m | Họp, một ngôn ngữ |
| S2 | Android Chrome | Phòng họp, cách 2 m, có điều hòa | Họp, một ngôn ngữ |
| S3 | iPhone Safari | Như S1 | Họp, một ngôn ngữ |
| S4 | Laptop Chrome + micro rời (nếu có) | Như S2 | Hội nghị |
| S5 | Laptop Chrome | Hội trường, lấy tiếng qua loa | Hội nghị |
| S6 | Android Chrome | Như S1, tài khoản Nội bộ | Họp song ngữ (Cloud STT) |

Mỗi tình huống đọc VI-1, VI-3, TEN và một văn bản ngoại ngữ. Thời gian dự kiến 45 phút cho toàn bộ.

### 1.3 Thu kết quả

- Sau mỗi lượt, dùng nút xuất biên bản/sao chép sẵn có của app để lấy văn bản nghe được; sao chép thêm "Nhật ký nghe/đọc" trong Cài đặt.
- Lưu vào `cong-cu/do-bat-chu/ket-qua/<S>-<mã>.txt` và `<S>-<mã>.log`.

### 1.4 Công cụ chấm điểm `cong-cu/do-bat-chu.js` (Node, không phụ thuộc)

- Đầu vào: văn bản chuẩn + văn bản app nghe được.
- Chỉ số:
  - **WER** (tỷ lệ lỗi theo từ) cho Việt/Anh; **CER** (theo ký tự) cho Trung/Nhật/Hàn.
  - **Tỷ lệ rơi chữ**: phần trăm từ chuẩn không xuất hiện.
  - **Tên riêng đúng**: số tên trong danh sách TEN nhận đúng / 30.
  - **Độ vụn câu**: số tin nhắn app tạo ra / số câu chuẩn.
  - **Số lần phiên tự khởi động lại** và **lỗi** (đếm từ nhật ký).
- Chuẩn hóa trước khi so: chữ thường, bỏ dấu câu, giữ dấu tiếng Việt.
- Logic thuần xuất qua `module.exports`, có kiểm thử `node:test` trong `cong-cu/do-bat-chu.test.js`.
- Lệnh: `node cong-cu/do-bat-chu.js cong-cu/do-bat-chu/` → in bảng tổng hợp và ghi `BAO-CAO-DO.md`.

## 2. Rà soát giao diện

- Chụp ảnh tự động (Playwright, chế độ khách, không đăng nhập thật) ở 3 khổ: điện thoại 390×844, máy tính bảng 820×1180, máy tính 1440×900. Màn hình: chờ, đăng nhập/đăng ký, màn chính Hội thoại, thanh Họp + tùy chọn, Cài đặt, màn hình chiếu phụ đề, báo cáo sau họp.
- Lập bảng đánh giá cho từng màn hình:
  - Nhận diện: màu, phông Be Vietnam Pro, logo, đồng bộ giữa các màn.
  - Dễ dùng: số thao tác từ mở app đến bắt đầu họp; chữ quá nhỏ (< 14 px trên điện thoại); vùng chạm < 44 px; tương phản màu (WCAG AA).
  - Nội dung còn sót: thuật ngữ kỹ thuật, giá cước, chữ tiếng Anh chưa Việt hóa (ví dụ: ghi chú Cloud Text-to-Speech trong Cài đặt có nhắc bảng giá).
- Kết quả: `translator/docs/RA-SOAT-GIAO-DIEN.md` kèm ảnh.

## 3. Báo cáo và bàn giao

`.agents/ke-hoach/BAO-CAO-BUOC-1.md` gồm:
1. Bảng số đo theo tình huống (mốc trước khi sửa).
2. 5 nguyên nhân bắt chữ kém lớn nhất, đối chiếu với nhật ký.
3. Danh sách việc giao diện xếp theo ưu tiên (Cao/Trung bình/Thấp).
4. Đề xuất điều chỉnh phạm vi Bước 2 và 3.

## 4. Danh sách tệp ĐÓNG

`cong-cu/do-bat-chu.js`, `cong-cu/do-bat-chu.test.js`, `cong-cu/do-bat-chu/**`, `translator/docs/RA-SOAT-GIAO-DIEN.md`, `translator/docs/anh-ra-soat/**`, `.agents/ke-hoach/*`. Nếu `cong-cu/kiem-tra-dich.js` cần chạy thêm kiểm thử mới thì được sửa tối thiểu.

## 5. Tiêu chí nghiệm thu

1. `node cong-cu/kiem-tra-dich.js` đạt; kiểm thử của công cụ chấm điểm đạt.
2. Công cụ chạy được với bộ kết quả mẫu và ra đúng WER trên ví dụ tính tay.
3. Có ảnh rà soát đủ 3 khổ màn hình và bảng đánh giá.
4. Báo cáo có số đo của ít nhất S1, S3 và S5 (cần người dùng đọc thử).

## 6. Phụ thuộc người dùng

- Đọc thử trên thiết bị thật (mục 1.2). Trợ lý chuẩn bị sẵn kịch bản in được và hướng dẫn từng bước.
- Nếu chưa đọc thử được, Bước 1 vẫn giao công cụ và rà soát giao diện; phần số đo bổ sung sau.
