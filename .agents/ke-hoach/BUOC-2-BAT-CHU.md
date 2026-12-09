# Bước 2 – Nâng chất lượng bắt chữ (không dùng dịch vụ có phí)

- Nhánh: nhánh riêng do thread "Nâng chất lượng bắt chữ dịch live" tạo, tách từ `895d5d2` (translator-v89).
- Mục tiêu: giảm rơi chữ, giảm nghe sai tên riêng, giảm cắt vụn, giúp người dùng phát hiện sự cố micro sớm.
- Ràng buộc: không thêm dịch vụ Google Cloud có phí, không đổi tần suất gọi Cloud STT hiện có; JavaScript thuần, không thêm bước build.

## 0. Giới hạn kỹ thuật cần nói rõ

- Nhận diện của trình duyệt (Web Speech API) **không cho app chọn micro hay bật lọc ồn**; trình duyệt tự xử lý. Vì vậy "lọc ồn" trong app chỉ tác động được luồng **Họp song ngữ dùng Cloud STT** (`stt-cloud.js`, tài khoản Nội bộ).
- Trần chất lượng của Web Speech (nhất là Safari iOS, micro xa) không vượt được bằng mã. Cải thiện lớn nhất ngoài mã là **micro tốt đặt gần người nói** – sẽ đưa vào hướng dẫn.
- Mức 1 (PR #52) đã sửa rơi phần đang nói dở khi đọc bản dịch, đổi người nói, phiên tự kết thúc; đã tắt lọc độ tin cậy mặc định.

## 1. Việc làm ngay (không chờ số đo)

### 2.1 Bảng thuật ngữ và từ điển sửa lỗi
- Tách dữ liệu `recognition.glossary` và `terms` khỏi `config.js` sang tệp riêng `translator/thuat-ngu.js` (dễ cập nhật, không đụng cấu hình khác).
- Bổ sung thuật ngữ BĐS công nghiệp Việt – Anh – Trung – Nhật – Hàn: đất công nghiệp, nhà xưởng xây sẵn, phí quản lý, phí hạ tầng, giấy chứng nhận đầu tư, thời hạn thuê, suất đầu tư, hệ số sử dụng đất… Đánh dấu rõ "do trợ lý đề xuất, chờ xác nhận".
- Hỗ trợ sửa lỗi theo **cụm số + đơn vị** (ví dụ "năm mươi héc ta" → "50 ha", "m vuông" → "m²") cho tiếng Việt.
- Kiểm thử `node:test` cho hàm áp từ điển: khớp nguyên cụm, không thay giữa từ, không phân biệt hoa thường, tiếng Việt có dấu.

### 2.2 Trạng thái micro rõ ràng
- Đèn trạng thái trên thanh Họp: Đang nghe (xanh) / Không nghe thấy tiếng (vàng, sau 8 giây im lặng khi đang họp) / Mất kết nối nhận diện (đỏ) / Đang khởi động lại.
- Chỉ dùng thông tin sẵn có (`onaudiostart`, `onspeechstart`, `onerror`, `onend`, mức âm lượng hiện có ở `lvlWarn`). Logic chọn trạng thái viết thành hàm thuần trong `stt-browser.js`, có kiểm thử.
- Thông báo bằng tiếng Việt dễ hiểu, kèm hành động: "Đưa micro lại gần", "Kiểm tra mạng", "Bấm Mở lại micro".

### 2.3 Giảm khoảng hở khi phiên tự khởi động lại
- Hiện chờ 250 ms trước khi mở lại (giãn đến 3 giây khi lỗi). Thử giảm còn ~50 ms khi phiên kết thúc bình thường; giữ giãn cách khi lỗi mạng để tránh vòng lặp.
- Ghi nhật ký thời gian hở thực tế mỗi lần để Bước 1 đo được trước/sau.

### 2.4 Lọc ồn cho Họp song ngữ (Cloud STT, không đổi chi phí)
- Thêm tùy chọn ẩn trong Cài đặt nâng cao: "Xử lý âm thanh micro" = Tự động (hiện tại: bật lọc ồn, tự cân bằng) / Tắt (để Cloud STT tự xử lý).
- Ghi lựa chọn vào nhật ký để so sánh A/B ở tình huống S6 của Bước 1.

## 2. Việc làm sau khi có số đo Bước 1

- Tinh chỉnh mặc định "Tốc độ ngắt câu" (`cutMs`) theo độ vụn câu đo được.
- Bổ sung các cách nghe sai thật vào từ điển từ kết quả đọc danh sách TEN.
- Nếu Safari iOS kém rõ rệt: hiện gợi ý "Nên dùng Chrome" khi mở chế độ Họp trên iPhone.
- Chạy lại bộ đo, ghi số trước/sau vào `.agents/ke-hoach/BAO-CAO-BUOC-2.md`.

## 3. Danh sách tệp ĐÓNG

| Tệp | Việc |
|---|---|
| `translator/app.js` | Chỉ các hàm luồng nghe: `beginSession`, `rec.onend/onerror/onaudiostart`, `onMeetingResult`, `applyGlossary`, phần cập nhật trạng thái micro |
| `translator/stt-browser.js` | Hàm thuần trạng thái micro, sửa cụm số |
| `translator/stt-cloud.js` | Chỉ ràng buộc `getUserMedia` theo tùy chọn 2.4 |
| `translator/config.js` | Khối `recognition`, `terms` (chuyển sang `thuat-ngu.js`) |
| `translator/thuat-ngu.js` (mới) | Dữ liệu thuật ngữ, từ điển |
| `translator/index.html` | Thêm `<script src="thuat-ngu.js">`, phần tử đèn trạng thái, ô tùy chọn 2.4 |
| `translator/service-worker.js` | Tăng `CACHE`, thêm `thuat-ngu.js` vào `CORE` |
| `translator/tests/*` | Kiểm thử mới |
| `translator/HUONG-DAN.md` | Mục "Để bắt chữ tốt": micro, khoảng cách, trình duyệt |

KHÔNG ĐỔI: `src/room.js`, `room.bundle.js`, `firebase/*`, màu/bố cục (thuộc Bước 3), app ở thư mục gốc.
Đèn trạng thái dùng lớp Tailwind sẵn có; nếu cần lớp mới, phối hợp với Bước 3 để build `styles.css` một lần.

## 4. Tiêu chí nghiệm thu

1. `node cong-cu/kiem-tra-dich.js` đạt, số kiểm thử tăng so với 72.
2. Không có lệnh gọi mới tới dịch vụ Google có phí; tần suất gọi Cloud STT không đổi.
3. Trên thiết bị thật: tên riêng đúng (danh sách TEN) tăng so với mốc Bước 1; tỷ lệ rơi chữ không tăng; không lặp câu.
4. Đèn trạng thái chuyển đúng khi: im lặng, tắt mạng, từ chối micro.

## 5. Rủi ro

- Giảm thời gian chờ khởi động lại có thể gây vòng lặp lỗi trên một số máy → giữ giãn cách khi lỗi, có kiểm tra thực tế.
- Từ điển quá rộng có thể thay nhầm từ thường → chỉ khớp nguyên cụm, có kiểm thử phủ định.
