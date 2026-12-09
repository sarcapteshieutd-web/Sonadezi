# Hướng dẫn đọc thử để đo chất lượng bắt chữ

Mục đích: lấy số đo mốc (trước khi sửa) để so với sau khi sửa ở Bước 2. Thời gian: khoảng 45 phút, 1–2 người.

## 1. Chuẩn bị

- Thiết bị: 1 điện thoại Android (Chrome), 1 iPhone (Safari), 1 laptop (Chrome), micro rời nếu có.
- Đăng nhập app bằng tài khoản **Nội bộ** (bản Dùng thử không xuất được đoạn chat).
- Mở Cài đặt, ghi lại các tùy chọn đang bật (Tốc độ ngắt câu, Dịch dần…) để lần đo sau giữ nguyên.
- In hoặc mở sẵn các văn bản trong thư mục `kich-ban/`.

## 2. Tình huống

| Mã | Thiết bị | Môi trường | Chế độ | Văn bản đọc |
|---|---|---|---|---|
| S1 | Android Chrome | Phòng họp nhỏ, nói cách 0,5 m | Họp, Việt → Anh | VI-1, VI-3, TEN |
| S2 | Android Chrome | Phòng họp, cách 2 m, bật điều hòa | Họp, Việt → Anh | VI-1, VI-3 |
| S3 | iPhone Safari | Như S1 | Họp, Việt → Anh | VI-1, VI-3, TEN |
| S4 | Laptop Chrome (+ micro rời) | Như S2 | Hội nghị, Việt → Anh | VI-2 |
| S5 | Laptop Chrome | Hội trường, lấy tiếng qua loa | Hội nghị, Việt → Anh | VI-1 |
| S6 | Android Chrome | Như S1 | Họp song ngữ Việt ↔ Anh | EN-1 (người thứ 2), VI-3 |
| S7 | Android Chrome | Như S1 | Họp, Trung → Việt | ZH-1 (nếu có người đọc tiếng Trung) |

Ưu tiên tối thiểu: **S1, S3, S5**.

## 3. Cách đọc mỗi lượt

1. Bấm biểu tượng thùng rác để xóa đoạn chat cũ.
2. Bắt đầu chế độ theo bảng, đọc văn bản với tốc độ nói chuyện bình thường, ngắt nghỉ tự nhiên giữa các câu. **Không đọc lại** khi app nghe sai.
3. Dừng họp. Bấm **Lưu đoạn chat → Tệp .txt**.
4. Đổi tên tệp thành `<TÌNH-HUỐNG>-<VĂN-BẢN>.txt`, ví dụ `S1-VI-1.txt`.
5. Vào Cài đặt → **Sao chép nhật ký**, dán vào tệp `S1-VI-1.log` (cùng tên, đuôi .log). Nhật ký chỉ giữ 60 dòng gần nhất nên cần sao chép ngay sau mỗi lượt.
6. Ghi chú bất thường (mất mạng, có người nói chen…) vào `ket-qua/GHI-CHU.txt`.

## 4. Gửi kết quả

Gửi toàn bộ tệp `.txt` và `.log` trong thư mục `ket-qua/` cho trợ lý (tải lên luồng trao đổi). Trợ lý chạy:

```
node cong-cu/do-bat-chu.js
```

để ra `BAO-CAO-DO.md`.

## 5. Lưu ý khi đọc số liệu

- Số liệu trong văn bản đọc thử chỉ là ví dụ để đo, không phải số liệu chính thức của công ty.
- Công cụ chưa quy đổi số đọc bằng chữ và số viết bằng chữ số ("bốn mươi" và "40" bị tính là khác nhau). Vì vậy tỷ lệ lỗi tuyệt đối có thể cao hơn thực tế; giá trị chính là **so sánh trước và sau khi sửa** trên cùng văn bản, cùng tình huống.
- Văn bản tiếng Anh, tiếng Trung do trợ lý soạn; nên nhờ người có chuyên môn xem lại.
