# Kịch bản thử bắt chữ trên thiết bị thật (bản v90)

Mục đích: kiểm tra các thay đổi của bản `translator-v90` (bảng thuật ngữ 5 ngôn ngữ, trạng thái micro, chốt câu dự phòng, tùy chọn "Xử lý âm thanh micro") và thu cách app nghe sai tên riêng để bổ sung vào `translator/thuat-ngu.js`.

Thời gian: khoảng 20–30 phút cho một thiết bị. Bộ đo đầy đủ (WER, tỷ lệ rơi chữ) do kịch bản Bước 1 (`.agents/ke-hoach/BUOC-1-DO-HIEN-TRANG.md`) đảm nhận; tài liệu này chỉ là bài thử nhanh.

> Số liệu trong đoạn mẫu là **số minh họa** để thử đọc số và đơn vị, không phải số liệu chính thức của dự án.

## 1. Chuẩn bị

1. Mở app, bấm làm mới trang 2 lần để chắc chắn đang chạy bản mới (Cài đặt → kiểm tra không còn báo có bản cập nhật).
2. Cài đặt → **Chế độ họp**:
   - "Tự chốt câu sau khi im lặng": để **Tắt** (để thử chốt dự phòng 4 giây).
   - "Xử lý âm thanh micro": để **Tự động** cho lượt A.
3. Đặt điện thoại hoặc micro cách người đọc khoảng 1 m. Ghi lại: thiết bị, trình duyệt, phòng.
4. Sau mỗi lượt: Cài đặt → "Chẩn đoán micro" → **Sao chép nhật ký**, dán vào tệp ghi chép kèm mã lượt.

## 2. Đoạn mẫu

### VI – Tiếng Việt (chế độ Họp, nghe tiếng Việt, dịch sang tiếng Anh)

> Xin chào quý khách. Tôi là đại diện Công ty Cổ phần Sonadezi Long Thành. Khu công nghiệp Long Thành nằm cạnh Quốc lộ 51, cách sân bay quốc tế Long Thành khoảng 15 cây số và cách cảng Cái Mép – Thị Vải khoảng 40 cây số.
>
> Hiện chúng tôi còn khoảng 12 héc ta đất công nghiệp đã có hạ tầng, đơn giá thuê khoảng 120 đô la một mét vuông cho cả thời hạn thuê, phí quản lý 0,5 đô la một mét vuông mỗi năm.
>
> Nhà xưởng xây sẵn có diện tích từ 2.000 mét vuông đến 10.000 mét vuông, trạm biến áp 110 ki lô vôn, công suất 63 mê ga oát. Ngoài ra Sonadezi Châu Đức và Cụm công nghiệp Long Phước 1 cũng đang mời gọi nhà đầu tư.

Kết quả mong đợi: chữ hiện "m²", "ha", "USD", "kV", "MW", "km"; tên "Sonadezi Long Thành", "Châu Đức", "Long Phước 1", "Cái Mép – Thị Vải" đúng chính tả; bản dịch tiếng Anh dùng "Long Thanh Industrial Park", "rental rate", "management fee", "ready-built factory".

### EN – Tiếng Anh (khách nói, nghe tiếng Anh, dịch sang tiếng Việt)

> Good morning. We are looking for a ready-built factory of about five thousand square meters in Long Thanh Industrial Park. What is the rental rate and the management fee? How long is the lease term, and when can you hand over the site? We also need the investment registration certificate within three months.

Kết quả mong đợi: bản dịch tiếng Việt có "KCN Long Thành"/"Khu công nghiệp Long Thành", "đơn giá thuê", "phí quản lý", "thời hạn thuê", "bàn giao mặt bằng", "giấy chứng nhận đăng ký đầu tư".

### ZH – Tiếng Trung (khách nói, nghe tiếng Trung, dịch sang tiếng Việt)

> 你好。我们想在隆城工业区租一个五千平方米的标准厂房。租金单价是多少？管理费怎么收？租期多长？什么时候可以场地交付？我们还需要办理投资登记证。

Kết quả mong đợi: bản dịch tiếng Việt có "Khu công nghiệp Long Thành", "nhà xưởng xây sẵn", "đơn giá thuê", "phí quản lý", "thời hạn thuê", "bàn giao mặt bằng", "giấy chứng nhận đăng ký đầu tư".

> Văn bản tiếng Anh và tiếng Trung do trợ lý soạn; nên nhờ người thạo tiếng đọc giúp để giọng tự nhiên.

## 3. Các lượt thử

| Mã | Thao tác | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| K1 | Đọc đoạn VI liền mạch | Thanh trạng thái hiện **"Đang nghe…"** (xanh, nhấp nháy) khi đang nói; số + đơn vị hiển thị đúng | |
| K2 | Đọc đoạn EN với cặp en→vi | Thuật ngữ trong bản dịch khớp bảng thuật ngữ | |
| K3 | Đọc đoạn ZH với cặp zh→vi | Như K2 | |
| K4 | Im lặng 20 giây giữa cuộc họp | Thanh trạng thái chuyển **vàng "Chưa nghe thấy tiếng nói"**; nói lại thì về xanh; không hiện dải cảnh báo đỏ "Chưa nghe thấy giọng nói" | |
| K5 | Tắt Wi-Fi/4G 10 giây rồi bật lại | Thanh trạng thái **cam "Mất mạng"/"Mạng yếu"**, sau khi có mạng tự về xanh, không phải bấm gì | |
| K6 | Nói một câu dài, dừng giữa câu khoảng 5 giây | Phần đã nói được tự chốt thành một tin (nhật ký có dòng "chốt dự phòng"); không lặp câu khi nói tiếp | |
| K7 | Nói liên tục hơn 60 giây | Nhật ký có dòng "micro đã bật (hở … ms)"; số ms nhỏ (mong đợi dưới 300 ms); không mất đoạn ở chỗ nối | |
| K8 | Chrome/Edge trên máy tính: xem dòng đầu nhật ký | "mở phiên nghe (vi-VN, báo trước N tên riêng)". Nếu có dòng "trình duyệt không hỗ trợ báo trước tên riêng" thì trình duyệt chưa có tính năng này, app vẫn nghe bình thường | |

## 4. So sánh A/B "Xử lý âm thanh micro"

Áp dụng cho **Họp song ngữ** (tài khoản Nội bộ, mọi thiết bị) và **Chrome/Edge trên máy tính** (họp một ngôn ngữ). Trên điện thoại khi họp một ngôn ngữ, tùy chọn không có tác dụng (trình duyệt tự mở micro).

1. Lượt A: "Tự động". Đọc đoạn VI ở khoảng cách 2 m, có bật điều hòa/quạt.
2. Lượt B: Cài đặt → "Xử lý âm thanh micro" = **Thu thô** → Lưu. Đọc lại đúng đoạn VI, cùng vị trí.
   Nhật ký phải có dòng "đổi xử lý âm thanh micro: raw" và (máy tính) "micro thu thô: đã tắt lọc ồn…".
3. So sánh: số từ sai, số tên riêng sai, có câu bị mất không.

| Lượt | Thiết bị | Từ sai / tổng | Tên riêng sai | Câu bị mất | Ghi chú |
|---|---|---|---|---|---|
| A – Tự động | | | | | |
| B – Thu thô | | | | | |

Nếu B tốt hơn rõ ràng trên nhiều thiết bị, có thể đổi mặc định sang "Thu thô". Nếu không khác biệt, giữ "Tự động".

## 5. Ghi cách app nghe sai để bổ sung từ điển

Khi thấy tên riêng bị nghe sai, ghi lại **đúng chữ app hiển thị**:

| Từ đúng | App nghe thành | Ngôn ngữ nói | Thiết bị |
|---|---|---|---|
| Sonadezi | (ví dụ) so na đê di | Việt | Android Chrome |
| | | | |

Gửi bảng này cho trợ lý hoặc tự thêm vào `translator/thuat-ngu.js`, mục `glossary`: thêm chữ nghe sai vào `variants` của mục tương ứng (viết thường, không cần dấu câu). Tên tiếng Trung/Nhật/Hàn chính thức của công ty (nếu có trên hồ sơ, danh thiếp) thì sửa ở mục `terms`.
