# Lộ trình tối ưu App dịch Sonadezi Long Thành (12/2026)

- Yêu cầu của anh/chị Sarcaptes (09/12/2026): đi sâu phát triển và tối ưu app trước, tập trung 2 vấn đề:
  (1) tính hữu dụng, dịch live bắt chữ tốt nhất có thể; (2) giao diện gắn với nhận diện công ty, chuyên nghiệp, dễ dùng.
- Định hướng đã chốt: app dùng nội bộ công ty, không tính phí, ưu tiên trải nghiệm; KHÔNG dùng thêm dịch vụ Google Cloud có phí (không làm "Mức 2"); giữ Cài đặt/Tùy chọn; cuộc họp thường khoảng 1 giờ.
- Mốc xuất phát: nhánh phát hành `claude/realtime-translation-app-68o1ik` tại `895d5d2` (bản `translator-v89`), `node cong-cu/kiem-tra-dich.js` → DAT, 72/72 kiểm thử đơn vị.

## 1. Ba bước, ba nhánh làm song song

| Bước | Nhánh | Kịch bản chi tiết | Đầu ra |
|---|---|---|---|
| 1. Đo hiện trạng | `claude/project-thread-prxii1` (thread "Lập kế hoạch đưa app dịch vào sử dụng") | `.agents/ke-hoach/BUOC-1-DO-HIEN-TRANG.md` | Bộ kịch bản đọc thử, công cụ chấm điểm bắt chữ, báo cáo đo + danh sách việc ưu tiên |
| 2. Nâng chất lượng bắt chữ | Nhánh riêng của thread "Nâng chất lượng bắt chữ dịch live" | `.agents/ke-hoach/BUOC-2-BAT-CHU.md` | PR sửa luồng nghe, bảng thuật ngữ thật, trạng thái micro rõ ràng |
| 3. Làm mới giao diện | Nhánh riêng của thread "Làm mới giao diện theo nhận diện Sonadezi" | `.agents/ke-hoach/BUOC-3-GIAO-DIEN.md` | Bản mẫu giao diện để duyệt, sau đó PR áp dụng |

Mỗi nhánh tách từ `895d5d2` và có PR riêng vào nhánh phát hành. Người dùng tự xem và gộp.

## 2. Quy tắc làm song song (tránh xung đột)

1. **Phân vùng tệp.** Mỗi bước chỉ sửa tệp trong danh sách ĐÓNG của mình.
   - Bước 1: `cong-cu/*` (tệp mới), `.agents/ke-hoach/*`, `translator/docs/*` (tệp mới). Không sửa mã app.
   - Bước 2: các hàm luồng nghe trong `translator/app.js`, `translator/stt-browser.js`, `translator/stt-cloud.js` (chỉ phần ràng buộc micro), `translator/config.js` (khối `recognition`, `terms`), kiểm thử tương ứng.
   - Bước 3: `translator/index.html`, `ui.css`, `input.css`, `tailwind.config.js`, `styles.css`, `icons/*`, `manifest.json`, và các hàm dựng giao diện trong `app.js` (không đụng hàm luồng nghe).
2. **`app.js` dùng chung.** Bước 2 và 3 cùng sửa `app.js` nhưng khác vùng hàm. Ai gộp sau thì rebase lên nhánh phát hành mới nhất và chạy lại kiểm tra.
3. **Số `CACHE`.** Mỗi PR tăng `CACHE` khi sửa tệp CORE. PR gộp sau rebase và tăng thêm 1 (v90, v91…), không dùng trùng số.
4. **Phụ thuộc.** Bước 2 và 3 bắt đầu ngay với các việc không cần số đo; phần tinh chỉnh theo số đo chờ báo cáo Bước 1 (ghi rõ trong từng kịch bản).
5. Mọi PR chạy `node cong-cu/kiem-tra-dich.js` đạt trước khi gửi duyệt.

## 3. Việc cần người dùng hỗ trợ

| Việc | Cho bước | Ghi chú |
|---|---|---|
| Đọc thử theo kịch bản trên thiết bị thật (điện thoại, laptop, phòng họp, hội trường) | 1 | Khoảng 45 phút; trợ lý không có micro và thiết bị thật |
| Danh sách tên riêng, thuật ngữ, cách app đang nghe sai | 2 | Tên KCN, dự án, đối tác, lãnh đạo; tên tiếng Trung chính thức |
| Tài liệu nhận diện thương hiệu (bộ màu, phông, logo gốc dạng vector) | 3 | Nếu chưa có, dùng bộ màu và logo đang có trong app |
| Duyệt bản mẫu giao diện trước khi sửa mã | 3 | |
| Publish quy tắc Firestore của PR #49 (tồn đọng) | Chung | Firebase Console → Firestore → Rules → Publish |
