# Ứng dụng Dịch Thời Gian Thực (PWA) – Anh / Trung / Việt

## 1. Cấu trúc thư mục

```
translator/
├── index.html           # Giao diện (Tailwind CSS, mobile-first)
├── app.js               # Logic: dịch, nhận diện giọng nói, đọc văn bản, cài đặt PWA
├── styles.css           # CSS Tailwind đã build sẵn (không cần mạng/CDN)
├── tailwind.config.js   # Bảng màu thương hiệu Sonadezi (chỉ cần khi sửa giao diện)
├── input.css
├── config.js            # Cấu hình nhận diện giọng nói, thuật ngữ, Firebase (sửa tệp này, không cần sửa mã)
├── manifest.json        # Khai báo PWA (tên, biểu tượng, màu, chế độ standalone)
├── service-worker.js    # Cache để cài được và chạy khi mạng yếu
├── HUONG-DAN.md         # Tài liệu này
└── icons/
    ├── logo-mark.png / logo-full.png   # Logo công ty
    ├── icon-192.png
    ├── icon-512.png
    ├── icon-512-maskable.png
    └── apple-touch-icon.png
```

Ứng dụng là HTML/CSS/JS thuần, không cần build, nên triển khai chỉ bằng cách tải thư mục lên hosting tĩnh.

## 2. Chạy thử trên máy

PWA và micro chỉ hoạt động trên **HTTPS** hoặc `localhost`:

```bash
cd translator
python3 -m http.server 8080
# mở http://localhost:8080
```

## 3. Triển khai miễn phí

Lưu ý: kho mã hiện có sẵn một ứng dụng khác ở thư mục gốc. Nếu triển khai cả kho, ứng dụng dịch nằm tại `https://<tên-miền>/translator/`. Nếu muốn link riêng, hãy tạo kho GitHub mới và chép nội dung thư mục `translator/` vào gốc kho đó.

### Cách A – Netlify (nhanh nhất, không cần Git)
1. Truy cập https://app.netlify.com/drop và đăng nhập.
2. Kéo thả **thư mục `translator`** vào khung "Drag and drop".
3. Sau vài giây Netlify cấp link dạng `https://ten-ngau-nhien.netlify.app`. Có thể đổi tên tại *Site configuration → Change site name*.

### Cách B – Vercel
1. Đăng nhập https://vercel.com bằng GitHub, chọn *Add New → Project*, chọn kho chứa mã.
2. Mục *Root Directory* chọn `translator` (hoặc để trống nếu đã chép vào gốc kho riêng).
3. *Framework Preset*: **Other**; để trống Build Command và Output Directory; bấm *Deploy*.
4. Nhận link dạng `https://ten-du-an.vercel.app`.

### Cách C – GitHub Pages
1. Đưa mã lên GitHub (nhánh `main`).
2. Vào *Settings → Pages → Build and deployment*: Source = *Deploy from a branch*, chọn nhánh `main`, thư mục `/ (root)`, bấm *Save*.
3. Link: `https://<tài-khoản>.github.io/<tên-kho>/translator/` (hoặc không có `/translator/` nếu đã chép vào gốc kho riêng).

| Tiêu chí | Netlify | Vercel | GitHub Pages |
|---|---|---|---|
| Độ nhanh triển khai | Rất nhanh, kéo thả | Nhanh, cần Git | Trung bình, cần Git |
| Link ngắn, đổi tên | Có | Có | Gắn với tên tài khoản/kho |
| Tự cập nhật khi đẩy mã | Có (nếu nối Git) | Có | Có |
| Độ khó | Thấp nhất | Thấp | Thấp |

## 4. Cài ứng dụng ra màn hình điện thoại

- **Android (Chrome):** mở link, bấm nút **Cài app** trên đầu ứng dụng (hoặc menu ⋮ → *Cài đặt ứng dụng / Thêm vào màn hình chính*).
- **iPhone (Safari):** mở link bằng **Safari** → nút **Chia sẻ** → **Thêm vào Màn hình chính**. iOS không có popup tự động nên ứng dụng hiển thị khung hướng dẫn.

## 5. Cách sử dụng
- Khi mở ứng dụng có màn hình chờ khoảng 3 giây (vòng quỹ đạo xoay quanh logo Sonadezi Long Thành), chạm vào màn hình để vào ngay.
- Người xem quét QR: bật "Đọc bản dịch bằng tai nghe" sẽ hiện mục *Giọng đọc* (thu gọn mặc định) để chọn giọng, tốc độ, độ cao và nghe thử.
- Chọn cặp ngôn ngữ ở thanh trên hoặc bấm nhanh các nhãn *Anh → Việt*, *Trung → Việt*…; nút ⇄ đảo chiều và chuyển luôn bản dịch sang ô gốc.
- Gõ văn bản: bản dịch cập nhật sau khoảng 0,45 giây kể từ lần gõ cuối.
- Bấm micro lớn ở giữa để nói; vừa nói vừa dịch; bấm lần nữa để dừng, ứng dụng tự đọc bản dịch (tắt được bằng ô *Tự động đọc bản dịch*).

## 6. Dịch thuật: MyMemory và Google Cloud

Mặc định dùng **MyMemory** (miễn phí, không cần khóa; khoảng 5.000 ký tự/ngày theo IP, khoảng 50.000 nếu khai báo email trong *Cài đặt*).

Để dùng **Google Cloud Translation** (chất lượng ổn định hơn, tính phí theo ký tự):
1. Tạo dự án tại https://console.cloud.google.com, bật *Cloud Translation API*, bật thanh toán.
2. *APIs & Services → Credentials → Create credentials → API key*.
3. Hạn chế khóa: *Application restrictions = Websites*, thêm tên miền của bạn; *API restrictions* = Cloud Translation API.
4. Trong ứng dụng: biểu tượng bánh răng → *Google Cloud Translation* → dán khóa → *Lưu*.

### Giọng đọc Google Cloud WaveNet (tùy chọn, có giọng nam/nữ ổn định)
Mặc định ứng dụng đọc bằng giọng có sẵn trên thiết bị (miễn phí, nhưng số giọng nam/nữ tùy thiết bị). Muốn giọng giống nhau trên mọi thiết bị:
1. Trong cùng dự án Google Cloud, bật thêm *Cloud Text-to-Speech API* (đã bật thanh toán ở bước trên).
2. Có thể dùng chung khóa Translation (thêm *Cloud Text-to-Speech API* vào phần *API restrictions* của khóa) hoặc tạo khóa riêng.
3. Trong ứng dụng: bánh răng → *Giọng đọc* → *Nguồn giọng đọc* = *Google Cloud WaveNet* → (dán khóa nếu dùng khóa riêng) → chọn giọng nam/nữ → *Nghe thử* → *Lưu*.
4. Chi phí theo bảng giá Google tại thời điểm tra cứu: WaveNet miễn phí 4 triệu ký tự/tháng, sau đó khoảng 4 USD cho 1 triệu ký tự. Vui lòng đối chiếu lại bảng giá hiện hành và đặt cảnh báo ngân sách (Budget alert) trong Google Cloud.
5. Câu đã đọc được lưu tạm trong phiên làm việc để không bị tính phí lại khi bấm *Đọc lại*. Nếu gọi Google lỗi (mạng, khóa, hạn mức), ứng dụng báo lỗi và tự dùng giọng thiết bị.
6. Danh sách giọng được lấy trực tiếp từ Google theo từng ngôn ngữ; nếu Google chưa có giọng WaveNet cho ngôn ngữ nào thì ngôn ngữ đó dùng giọng thiết bị.
7. **Bảng đo giọng đọc Google** (trong ⚙ → Giọng đọc, khi chọn Google Cloud WaveNet): hiển thị số ký tự và số lượt gọi *hôm nay* và *tháng này*, mức đã dùng so với hạn mức miễn phí 4 triệu ký tự/tháng, và ước tính phí vượt hạn mức (đơn giá tham khảo 4 USD cho 1 triệu ký tự, cần đối chiếu lại với Google). Có ô *Giới hạn ký tự mỗi tháng* (mặc định 4.000.000, đặt 0 để không giới hạn): đạt giới hạn thì ứng dụng tự đọc bằng giọng thiết bị và báo một lần khi đạt 80%. Bộ đo chỉ tính các lần gọi Google thành công (câu lấy từ bộ nhớ đệm hoặc lần gọi lỗi không tính), tính riêng trên từng thiết bị và chỉ mang tính tham khảo, không thay số liệu tính phí của Google. Nút *Đặt lại bộ đo* xóa số liệu trên thiết bị này.

Bộ đếm ký tự: khi dùng Google, ứng dụng đếm số ký tự đã gửi dịch trong ngày và hiện dưới thanh ngôn ngữ (ví dụ "Google hôm nay: 12.345 / 200.000 ký tự"). Đặt giới hạn trong *Cài đặt* (0 = không giới hạn); đạt giới hạn thì tự chuyển sang MyMemory hoặc tạm dừng dịch tùy lựa chọn. Bộ đếm tính riêng trên từng thiết bị, chỉ mang tính tham khảo, không thay số liệu tính phí của Google; nên đặt thêm ngân sách cảnh báo trong Google Cloud (Billing → Budgets & alerts).

Cảnh báo bảo mật: khóa nhập trên trình duyệt chỉ lưu tại thiết bị đó, nhưng nếu dùng chung cho nhiều người thì nên đặt qua máy chủ trung gian (Netlify/Vercel Functions) để không lộ khóa.

## 6b. Tài khoản Miễn phí và VIP
> **Từ bản v86 (dùng nội bộ Sonadezi Long Thành):** tài khoản "VIP" được gọi là **tài khoản Nội bộ**; mọi chỗ ghi "VIP" trong tài liệu này hiểu là "Nội bộ". Nút Ủng hộ, bảng giá gói và phần thanh toán ở màn hình chờ duyệt đã được ẩn (cấu hình `donate`, `plans` trong `config.js` để trống). Quản trị viên duyệt là dùng được, hạn dùng vẫn theo tháng.
>
> **Từ bản v89 (bỏ toàn bộ yếu tố tính phí trên giao diện nhân viên):** tài khoản "Miễn phí" đổi tên thành **bản Dùng thử** (không cần đăng nhập, chức năng giữ nguyên). Đã gỡ hẳn nút và cửa sổ Ủng hộ, bảng giá gói, mục `donate`/`plans` trong `config.js` và phần thanh toán ở màn hình chờ duyệt. Nhân viên không còn thấy chữ "miễn phí", "cần API key" hay ước tính chi phí; bảng "Mức dùng tháng này" chỉ hiện khi quản trị viên có đặt giới hạn cho tài khoản. Các bảng đo, đơn giá và ước tính chi phí Google vẫn giữ trong phần của quản trị viên để kiểm soát ngân sách.
> Bảng quản trị có thêm: nút **Gia hạn +1 tháng cho tất cả**; số **phút nhận dạng đám mây** đã dùng của từng tài khoản; mục **Giới hạn riêng mỗi tháng** trong thẻ từng tài khoản đang hoạt động (dịch, đọc, nhận dạng; nhập 0 để theo mức chung). Giới hạn riêng lớn hơn 0 thì thay cho mức chung của tài khoản đó.
Khi mở ứng dụng lần đầu (hoặc sau khi chọn *Cài đặt → Đổi tài khoản*), ứng dụng hiện màn hình chọn loại tài khoản. Lựa chọn được nhớ trên thiết bị.

| | Miễn phí | VIP |
|---|---|---|
| Nguồn dịch | MyMemory (cố định, không hiện lựa chọn) | Google Cloud Translation (mặc định) hoặc MyMemory |
| Giọng đọc | Chỉ giọng của thiết bị (không có lựa chọn nguồn) | Chọn tự do giữa giọng Google WaveNet (mặc định) và giọng của thiết bị |
| Lưu và xuất đoạn chat | Không (chỉ giữ trong phiên đang mở) | Có |
| Chế độ hội nghị | Không | Có |
| Thời gian dùng | Không giới hạn | Theo tháng, quản trị viên cấp và gia hạn |

Người xem phòng họp qua mã QR không phải chọn tài khoản.

VIP và quản trị viên chọn nguồn giọng đọc ở hai nơi, luôn đồng bộ với nhau: ô **Giọng đọc ra** ngoài màn hình (hai nhóm "Giọng Google WaveNet" và "Giọng của thiết bị", chọn giọng nào là chuyển luôn sang nguồn đó) và mục **Nguồn giọng đọc** trong Cài đặt. Tài khoản thường chỉ thấy danh sách giọng thiết bị.

### Dành cho người dùng VIP
1. Ở màn hình chọn tài khoản, chọn **Đăng ký tài khoản VIP**, nhập họ tên, email và mật khẩu (tối thiểu 8 ký tự).
2. Màn hình **chờ duyệt** hiện email và mã tài khoản để gửi quản trị viên. Chờ quản trị viên cấp quyền (không cần thanh toán).
3. Khi quản trị viên duyệt, màn hình tự cập nhật và bạn vào luôn bản VIP. Có thể bấm **Dùng thử trong lúc chờ duyệt**.
4. *Cài đặt* hiển thị **số ngày còn lại** của gói, ngày hết hạn và mức bạn đã dùng trong tháng. Còn 3 ngày trở xuống, ứng dụng nhắc gia hạn.
5. Hết hạn hoặc bị khóa: ứng dụng tự chuyển về bản Dùng thử. Liên hệ quản trị viên để gia hạn; được gia hạn là tự lên lại bản Nội bộ, không cần đăng nhập lại.
6. Quên mật khẩu: nhập email vào ô đăng nhập rồi bấm **Quên mật khẩu** để nhận thư đặt lại.

### Dành cho quản trị viên
Thiết lập một lần (chi tiết ở `docs/FIREBASE-SETUP.md`, mục "Tài khoản VIP và quản trị"): bật đăng nhập Email/Mật khẩu, dán lại quy tắc bảo mật, rồi cấp quyền quản trị cho tài khoản của bạn bằng **mã tài khoản (UID)** hiển thị trong ứng dụng.

Sau đó, trong *Cài đặt → Quản trị tài khoản và hạn mức*:
- **Duyệt 1 tháng** cho người chờ duyệt; **Gia hạn +1 tháng** (cộng thêm từ ngày hết hạn nếu còn hạn, hoặc từ hôm nay nếu đã hết hạn); **Khóa / Mở khóa**; **Xóa** hồ sơ.
- **Hạn mức Google tháng này:** tổng số ký tự dịch và đọc do các thiết bị VIP báo về, so với hạn mức bạn đặt. Số liệu do thiết bị tự báo nên chỉ mang tính tham khảo; số liệu và chi phí chính xác xem tại Google Cloud Console (Billing, APIs & Services → Quotas).
- **Gói Google Cloud của bạn:** nhập tín dụng dùng thử, tỷ giá, ngày hết hạn và đơn giá; bảng hiển thị tín dụng quy đổi ra đồng, **ước tính đã dùng**, còn lại và số ngày còn lại của gói dùng thử. Ước tính chỉ dựa trên số ký tự các thiết bị VIP báo về và đơn giá bạn nhập (mặc định: 300 USD, đơn giá dịch 20 USD và giọng WaveNet 4 USD cho 1 triệu ký tự, 4 triệu ký tự WaveNet miễn phí mỗi tháng) nên chỉ để tham khảo; hãy đối chiếu đơn giá và tín dụng với Google Cloud Console → Billing. Khi gói dùng thử hết hạn, Google dừng tài nguyên nếu chưa nâng cấp lên tài khoản trả phí, nên cần nâng cấp và đặt Budget alert trước ngày đó.
- **Giới hạn mỗi tài khoản VIP (mỗi tháng):** đặt số ký tự dịch và đọc tối đa cho mỗi VIP. Có công cụ **gợi ý**: nhập số VIP dự kiến, hệ thống chia 80% tín dụng còn lại cho số tháng còn lại của gói rồi quy ra số ký tự mỗi VIP (giả định số ký tự đọc gấp đôi số ký tự dịch), kèm chi phí tối đa nếu mọi VIP dùng hết giới hạn; bấm **Áp dụng gợi ý** rồi **Lưu**. Giới hạn tính theo hồ sơ trên máy chủ (gộp mọi thiết bị của cùng tài khoản). Hết giới hạn, ứng dụng của VIP tự chuyển sang MyMemory (dịch) hoặc giọng thiết bị (đọc); quản trị viên không bị giới hạn. Việc áp dụng do ứng dụng trên thiết bị thực hiện nên chỉ là giới hạn "mềm".
- **Khóa Google dùng chung:** nhập một lần, VIP còn hạn tự nhận khóa này (khóa chỉ được máy chủ trả cho VIP còn hạn và quản trị viên). VIP vẫn có thể tự nhập khóa riêng trong Cài đặt.

**Giọng đọc của VIP và quản trị viên:** trong Cài đặt có cả hai danh sách, **Giọng của thiết bị** (các giọng có sẵn trên máy, chọn theo sở thích) và **Giọng Google WaveNet**; chọn giọng ở danh sách nào thì ứng dụng dùng nguồn đó, hoặc đổi trực tiếp ở ô *Đang dùng nguồn giọng đọc*. Ô "Giọng đọc ra" ngoài màn hình cũng có hai nhóm như vậy. Tài khoản thường chỉ có giọng của thiết bị.

**Hết giới hạn ký tự trong tháng:** với VIP và quản trị viên, khi hết giới hạn ký tự của tháng, ứng dụng **mặc định tự chuyển về bản miễn phí**: dịch bằng MyMemory và đọc bằng giọng của thiết bị, kèm thông báo. Khi quản trị viên cấp thêm giới hạn (ở bảng quản trị), máy VIP nhận ngay trong vài giây, không cần tải lại, rồi dùng lại Google và có thông báo. Sang tháng mới, bộ đếm tự về 0. Riêng quản trị viên có dấu tick **"Hết giới hạn ký tự trong tháng thì tự chuyển về bản miễn phí"** (mặc định bật, áp dụng cho cả dịch và đọc); bỏ tick thì hết giới hạn sẽ dừng dịch hoặc dừng đọc bằng Google thay vì tự chuyển. VIP thường luôn tự chuyển về bản miễn phí, không có tùy chọn này.

**Bộ đếm ký tự trong Cài đặt:**
- **VIP thường** chỉ thấy bảng **"Mức dùng tháng này"**: số ký tự đã dùng so với giới hạn dịch và giới hạn đọc do quản trị viên đặt (tính theo hồ sơ trên máy chủ, gộp mọi thiết bị). VIP không thấy đơn giá, hạn mức miễn phí, ước tính phí, ô giới hạn riêng hay nút đặt lại bộ đo; giới hạn riêng tại máy không còn áp dụng, chỉ theo mức quản trị viên đặt.
- **Quản trị viên** có hai bảng đo cùng kiểu, một cho **Google Cloud Translation** và một cho **giọng WaveNet**: số ký tự và lượt gọi hôm nay và tháng này, hạn mức, ước tính phí, ô *Giới hạn ký tự mỗi tháng* và nút *Đặt lại bộ đo*. Giới hạn dịch tại máy của quản trị viên nay tính theo **tháng** (trước đây theo ngày; giá trị theo ngày cũ không còn dùng, mặc định 0 = không giới hạn). Đơn giá ước tính dịch là 20 USD cho 1 triệu ký tự (tham khảo, chưa trừ ưu đãi miễn phí nếu có).

**Ô nhập khóa API:** chỉ **quản trị viên** thấy và nhập được "Google Cloud Translation API key" và "API key Text-to-Speech". Tài khoản VIP thường **không thấy** hai ô này và luôn dùng khóa dùng chung do quản trị viên cấp; khóa tự nhập trước đây trên máy VIP (nếu có) bị bỏ qua và xóa khi lưu Cài đặt. Khóa dùng chung chỉ nằm trong bộ nhớ khi đang dùng, không hiện trên giao diện và không lưu vào máy.

**Giới hạn cần biết về an toàn:**
- Ẩn ô nhập khóa chỉ ngăn việc sao chép thông thường. Khi ứng dụng gọi Google, khóa vẫn nằm trong yêu cầu gửi đi từ trình duyệt của VIP, nên người rành kỹ thuật vẫn có thể thấy qua công cụ dành cho nhà phát triển (tab Network). Muốn chặn hẳn phải để máy chủ trung gian giữ khóa và gọi Google thay (ví dụ Firebase Cloud Functions, cần nâng dự án lên gói Blaze); khi đó khóa không bao giờ đến trình duyệt.
- Việc **cấp khóa Google** được máy chủ kiểm soát thật sự theo trạng thái và hạn dùng, nhưng khi VIP đã nhận khóa thì khóa nằm trong trình duyệt của họ, nên người có kỹ thuật vẫn có thể lấy ra. Hãy giới hạn khóa theo tên miền và theo API, đặt ngân sách cảnh báo, và **đổi khóa định kỳ** (đặc biệt khi có người hết hạn).
- Các tính năng cục bộ (xuất chat, chế độ hội nghị) được khóa ở giao diện và trong mã ứng dụng, nhưng chạy trên trình duyệt nên người rành kỹ thuật có thể vượt qua; chúng không tốn chi phí Google.
- Số liệu sử dụng và nhật ký hồ sơ (email, họ tên, hạn dùng) được lưu trên Firebase; hãy đối chiếu quy định bảo mật dữ liệu của công ty.

## 7. Giới hạn cần biết
- **Nhận diện giọng nói** phụ thuộc trình duyệt: Chrome Android hoạt động tốt; Safari iOS (14.5 trở lên) hỗ trợ nhưng ổn định kém hơn, có thể ngắt sau thời gian im lặng. Firefox không hỗ trợ.
- Trong ứng dụng đã cài trên iOS (chế độ standalone), nhận diện giọng nói có thể không khả dụng tùy phiên bản iOS; khi đó hãy dùng Safari. Tôi chưa kiểm thử trên thiết bị iOS thực tế nên không thể khẳng định.
- **Đọc văn bản** cần thiết bị có giọng đọc tiếng tương ứng (cài thêm trong cài đặt hệ thống nếu thiếu, nhất là tiếng Trung/Việt).
- Cần mạng để dịch và (trên Chrome) để nhận diện giọng nói; service worker chỉ giúp mở giao diện khi mất mạng.
- Khi cập nhật mã, tăng số phiên bản `CACHE` trong `service-worker.js` (ví dụ `translator-v2`) để thiết bị nhận bản mới.

## 8. Sửa giao diện
Nếu thay đổi class Tailwind trong `index.html` hoặc `app.js`, build lại CSS bằng Node.js:
```bash
npx tailwindcss@3 -c tailwind.config.js -i input.css -o styles.css --minify
```
Sau đó tăng số phiên bản `CACHE` trong `service-worker.js`.

## 9. Lưu đoạn chat
- Hội thoại tự được lưu trên thiết bị (tối đa 300 lượt gần nhất) nên tải lại trang vẫn còn; nút thùng rác xóa toàn bộ.
- Nút **tải xuống** ở đầu trang mở hộp thoại lưu tệp: **.txt** (đọc nhanh) hoặc **.csv** (mở bằng Excel, đủ cột thời gian, ngôn ngữ, văn bản gốc và bản dịch). Trên điện thoại có thêm nút **Chia sẻ** (gửi qua Zalo, email…).
- Dữ liệu chỉ nằm trên thiết bị người dùng, không gửi lên máy chủ nào ngoài dịch vụ dịch (MyMemory/Google).
- Nút **Sao chép lời nhắc tóm tắt bằng Claude**: tải tệp **.txt** của đoạn chat, bấm nút này để sao chép lời nhắc, rồi mở Claude (nút *Mở Claude*), đính kèm tệp và dán lời nhắc để nhận tóm tắt và sơ đồ cây Mermaid theo chủ đề; dán mã Mermaid vào mermaid.live để xem sơ đồ. Cách này không gọi API nên không phát sinh chi phí API; đoạn chat chỉ rời thiết bị khi bạn tự đính kèm vào Claude.

## 10. Nút Ủng hộ và gói sử dụng (đã gỡ từ bản v89)
Bản nội bộ không tính phí nên nút Ủng hộ, cửa sổ ủng hộ và bảng giá gói đã được gỡ khỏi mã. Phần dưới đây chỉ giữ để tham khảo nếu sau này cần bán gói.

Hạn chế quan trọng: ứng dụng chỉ chạy trên trình duyệt, không có máy chủ, nên **không thể tự xác nhận thanh toán, cấp hay khóa gói**. Các nút chỉ chuyển người dùng sang trang thanh toán của bạn. Nếu cần bán gói thật (chỉ người đã trả tiền mới dùng được), phải bổ sung máy chủ có đăng nhập và cổng thanh toán (ví dụ PayOS, Stripe) và dịch vụ dịch trả phí; việc này cần thiết kế riêng.

## 11. Chế độ họp
Nút **Chế độ họp** (góc phải phía dưới) chỉ cần bấm một lần: ứng dụng tự nghe liên tục, mỗi câu nói xong được dịch và đưa lên khung chat (bong bóng bên trái), **không đọc bản dịch**, không cần chạm lại. Bấm **Dừng họp** (hoặc nút micro) để kết thúc; sau đó dùng nút tải xuống để lưu biên bản `.txt`/`.csv`.

Giới hạn:
- Nghe theo **một ngôn ngữ nguồn** tại một thời điểm; nếu người nói đổi ngôn ngữ, bấm ⇄ hoặc chọn lại ngôn ngữ (chế độ họp vẫn tiếp tục).
- Chỉ ghi **chữ**, không lưu tệp âm thanh.
- Trình duyệt ngừng nghe khi tắt màn hình hoặc chuyển sang ứng dụng khác; ứng dụng xin giữ màn hình sáng (nếu thiết bị hỗ trợ) nhưng nên để ứng dụng ở phía trước, cắm sạc nếu họp lâu.
- Nhận diện giọng nói của trình duyệt cần mạng và độ chính xác giảm khi nhiều người nói chồng, ở xa micro hoặc ồn.

## 12. Cải thiện độ chính xác nhận diện giọng nói
Từ bản v90, tên riêng và từ điển nằm trong `thuat-ngu.js`; `config.js` chỉ giữ các mức điều chỉnh.

Trong `config.js`, mục `recognition`:
- `minConfidence` (0–1, mặc định 0): chỉ tăng (ví dụ `0.3`) nếu tạp âm thường bị nhận thành chữ. Khi bật lọc, Hội thoại bỏ câu có điểm thấp. Họp, Hội nghị và Biên bản chỉ bỏ câu có điểm thấp và dưới 3 từ (dưới 4 ký tự nếu ngôn ngữ viết liền).
- `sttBoost` (0–20, mặc định 10): mức ưu tiên tên riêng cho Google Cloud STT (Họp song ngữ).
- `browserBoost` (0–10, mặc định 5): mức ưu tiên tên riêng cho nhận diện của trình duyệt. Chỉ Chrome/Edge máy tính bản mới hỗ trợ; trình duyệt nào báo không hỗ trợ thì app tự bỏ qua và nghe bình thường.

Trong `thuat-ngu.js`:
- `glossary`: từ điển sửa lỗi nghe, gặp cách nghe sai (`variants`) thì thay bằng từ đúng (`to`); khớp nguyên cụm từ, không phân biệt hoa/thường. Phần lớn cách nghe sai có sẵn là dự đoán: ghi lại chữ app nghe sai thực tế (xem `docs/KICH-BAN-THU-BAT-CHU.md`, mục 5) rồi bổ sung.
- `sttPhrases`: tên riêng tiếng Việt báo trước cho bộ nhận diện. Họp song ngữ còn báo trước tên riêng ở ngôn ngữ của khách (các dòng `ten: 1` trong `terms`).
- Khi nghe tiếng Việt, app tự viết gọn số + đơn vị: "5000 mét vuông" → "5000 m²", "12 héc ta" → "12 ha", "120 đô la" → "120 USD", "110 ki lô vôn" → "110 kV", "15 cây số" → "15 km". Chỉ đổi khi đơn vị đứng ngay sau chữ số.

Cách này chỉ sửa chữ sau khi nhận diện, không cải thiện chất lượng thu âm gốc. Cải thiện lớn nhất vẫn là micro tốt đặt gần người nói (dưới 1 m) và phòng yên tĩnh.

**Xử lý âm thanh micro (Cài đặt → Chế độ họp):** "Tự động" (mặc định: lọc ồn, tự chỉnh âm lượng) hoặc "Thu thô" (tắt hai bộ lọc). Có tác dụng với Họp song ngữ và với Chrome/Edge máy tính bản 135 trở lên; điện thoại khi họp một ngôn ngữ do trình duyệt tự mở micro nên không đổi được. Dùng để so sánh A/B theo `docs/KICH-BAN-THU-BAT-CHU.md`, mục 4.

**Thanh trạng thái micro (thanh Họp):** xanh "Đang nghe…" khi đang nhận được chữ; xanh "Sẵn sàng nói" khi chờ; vàng "Chưa nghe thấy tiếng nói" sau 15 giây không nhận được chữ (họp một ngôn ngữ); cam "Mạng yếu"/"Mất mạng"; đỏ khi micro bị ngắt. Khi tắt "Tự chốt câu", app vẫn tự chốt phần đang nói nếu chữ đứng yên 4 giây mà trình duyệt chưa chốt (nhật ký ghi "chốt dự phòng").

## 13. Bảng thuật ngữ dịch và chế độ màn hình lớn
- **`terms` trong `thuat-ngu.js`:** khoảng 90 cụm (tên công ty, KCN, địa danh, thuật ngữ BĐS công nghiệp, thuê đất, hạ tầng, bảo trì) theo năm cột `vi`, `en`, `zh`, `ja`, `ko`. Khi câu nói chứa cụm ở ngôn ngữ nguồn, bản dịch dùng đúng cụm ở ngôn ngữ đích. Ô để trống thì bỏ qua cặp ngôn ngữ đó. Nếu dịch vụ dịch làm mất ký hiệu thay thế, app tự quay về dịch bình thường.
- **Cột Trung, Nhật, Hàn và phần lớn thuật ngữ do trợ lý AI đề xuất, chưa được chuyên gia xác nhận.** Phải do Pháp chế hoặc phiên dịch kiểm tra trước khi dùng cho thương thảo hợp đồng; nếu công ty đã có tên tiếng Trung/Nhật/Hàn chính thức (hồ sơ, danh thiếp), hãy thay vào.
- **Màn hình lớn:** nút phóng to ở góc phải khung chat, phóng chữ 1,5 lần, ẩn ô nhập và thanh chọn ngôn ngữ, vào toàn màn hình nếu trình duyệt cho phép; bấm lại hoặc nhấn Esc để thoát. Dùng khi chiếu khung chat lên TV hoặc máy chiếu trong phòng họp.

## 14. Họp luân phiên hai ngôn ngữ
Trong **Chế độ họp**, thanh đỏ hiển thị rõ **ngôn ngữ đang nghe**. Có hai cách đổi người nói:
- **Tự đổi sau mỗi lượt** (ô tích trong ⚙ Tùy chọn của thanh họp, mặc định **tắt**): khi bật, sau mỗi câu đã chốt app chuyển sang ngôn ngữ còn lại, giả định hai bên nói xen kẽ từng câu. Để tắt thì một người nói nhiều câu liền không bị đổi ngôn ngữ nghe giữa chừng; đổi người nói bằng nút ⇄ hoặc phím Space.
- **Đổi tay:** bấm ⇄ hoặc nhấn phím **Space** (khi con trỏ không nằm trong ô nhập). Dùng khi một bên nói hai lượt liên tiếp hoặc app đổi sai.

Bong bóng của bên đầu tiên nói nằm bên phải, bên còn lại nằm bên trái. Mỗi câu được dịch theo đúng chiều của lượt nói đó, kể cả khi ngôn ngữ đã đổi trước lúc dịch xong.

Giới hạn: app không tự nhận biết ngôn ngữ người nói; nếu để sai ngôn ngữ, câu sẽ bị nghe sai. Mỗi lần đổi, bộ nghe khởi động lại nên có thể mất vài từ đầu của lượt kế tiếp. Muốn nhận diện ngôn ngữ tự động cần chuyển sang dịch vụ nhận diện giọng nói trả phí.

## 15. Đọc bản dịch trong Chế độ họp (micro hội nghị vừa thu vừa phát)
Trong Chế độ họp, tích **"Đọc bản dịch ra loa"** để mỗi bản dịch được đọc ra đầu ra âm thanh của laptop:
- Bản dịch được **xếp hàng và đọc lần lượt**, không cắt nhau. Hàng chờ chỉ giữ **3 bản dịch mới nhất**; các câu quá cũ bị bỏ qua phần đọc (chữ vẫn hiện đầy đủ trên khung chat).
- Khi đang đọc, app **tạm dừng nghe** (hiện nhãn "Đang đọc · micro tạm nghỉ") để không thu lại tiếng dịch, đọc xong tự nghe lại. **Lời nói trong lúc đang đọc sẽ không được ghi nhận**, nên cần người nói chờ bản dịch đọc xong.
- Dùng micro hội nghị làm cả **đầu vào lẫn đầu ra mặc định** của laptop (Windows: Cài đặt → Hệ thống → Âm thanh), cắm USB.
- Giọng đọc mặc định là giọng có sẵn trên laptop (hoặc Google Cloud WaveNet nếu đã bật), chọn và chỉnh trong ⚙ → Giọng đọc.
- Với thương thảo hợp đồng nên **tắt** tùy chọn này và chỉ đọc chữ trên màn hình để không mất lời nói.

## 16. Phòng họp xem chung bằng mã QR
Chủ phòng bấm biểu tượng mã QR ở góc khung chat → **Tạo phòng họp**; người trong phòng quét mã để xem chữ gốc và chữ dịch theo thời gian thực, tự chọn ngôn ngữ hiển thị (chỉ đọc). Cần thiết lập Firebase một lần; xem hướng dẫn chi tiết, quy tắc bảo mật, TTL, chi phí và quyền riêng tư tại **`docs/FIREBASE-SETUP.md`**.

## 17. Giảm độ trễ trong Chế độ họp
Độ trễ từ lúc người nói dứt câu đến lúc có bản dịch gồm: (1) trình duyệt xác nhận kết thúc câu, (2) gọi dịch, (3) hiển thị và đọc. Các tùy chọn trong ⚙ → **Chế độ họp: giảm độ trễ** (mặc định đều tắt):
- **Dịch tăng dần:** khi đang nói, cứ khoảng 6 từ ổn định (giữ lại 3 từ cuối vì trình duyệt còn có thể sửa) app dịch ngay một cụm và hiện bản dịch tạm; khi chốt câu chỉ dịch phần đuôi còn lại. Tổng số ký tự gửi dịch xấp xỉ bằng dịch cả câu. Đổi lại, dịch theo cụm kém ngữ cảnh nên có thể kém chính xác hơn, nhất là khi trật tự từ khác nhau.
- **Tự chốt câu sau khi im lặng (0,7 / 1 / 1,5 giây):** app chốt câu sớm, không chờ trình duyệt. Nếu trình duyệt sau đó báo thêm phần cuối, phần thêm hiện thành bong bóng riêng; nếu người nói ngừng giữa ý, câu bị cắt đôi.
- **Hiện độ trễ trên từng bong bóng:** hiển thị số giây từ lúc chữ ngừng thay đổi (xấp xỉ lúc dứt câu) đến khi có bản dịch, để đo và so sánh các cấu hình trên thiết bị thật.

Ngữ cảnh nạp sẵn (từ điển sửa lỗi nghe sai và bảng thuật ngữ trong `config.js`) đã có từ trước. Muốn độ trễ thấp hơn nữa cần nhận diện giọng nói dạng luồng từ dịch vụ trả phí qua máy chủ trung gian.

## 18. Chế độ hai ô trái/phải và giao diện laptop
- **Hai ô ngang cấp nhau** (nút hình hai cột trên thanh công cụ khung chat; mặc định bật trên laptop): ô trái hiển thị cuộc họp bằng ngôn ngữ của **bên bạn** (ngôn ngữ nguồn khi chọn cặp ngôn ngữ), ô phải bằng ngôn ngữ **bên kia**. Mỗi lượt nói là một hàng, hai ô thẳng hàng. Ô của người đang nói có viền xanh và nhãn "Nói", ô còn lại là "Bản dịch". Mỗi bên chỉ nhìn ô của mình và đọc theo đúng thứ tự cuộc trò chuyện. Mỗi ô có nút đọc lại và sao chép. Dòng đang nói ở cuối cũng chia hai ô.
- **Giao diện laptop** (màn hình rộng từ 1024 px): khung nội dung dùng hết chiều rộng, cỡ chữ và khoảng cách tự phóng to theo kích thước cửa sổ (tối đa khoảng 1,4 lần), thanh chọn ngôn ngữ, thanh chế độ họp và nút công cụ nằm chung một hàng, ô nhập và micro nằm chung một hàng phía dưới để dành tối đa chiều cao cho nội dung.
- **A− / A+:** chỉnh cỡ chữ thêm theo ý bạn, lưu trên thiết bị.
- Chế độ màn hình lớn (chiếu TV) vẫn dùng được và phóng chữ lớn hơn nữa.
- Trên điện thoại, chế độ hai ô mặc định tắt vì màn hình hẹp; có thể bật bằng nút hai cột.

Xóa dữ liệu phòng: khi kết thúc phòng, chọn **Kết thúc và xóa nội dung ngay** (xóa toàn bộ tin nhắn, người xem và phòng khỏi Firebase, không hoàn tác) hoặc **Kết thúc, giữ nội dung đến khi hết hạn**. TTL tự động của Firestore chỉ dùng được khi dự án bật thanh toán (xem `docs/FIREBASE-SETUP.md`, mục 4).

## 19. Dịch chạy theo khi đang nói (mặc định bật)
Trong Chế độ họp, bản dịch hiện dần cùng lúc với chữ đang nói, không còn đợi dứt câu mới dịch cả câu:
- Cứ khoảng 4 từ ổn định, app dịch một cụm và giữ cố định; phần đuôi (các từ cuối còn có thể bị trình duyệt sửa) được dịch lại tối đa mỗi 0,4 giây và hiện kèm dấu "…".
- Khi dứt câu, app **dùng lại** các cụm đã dịch và bản dịch phần đuôi; chỉ dịch thêm nếu phần đuôi cuối cùng khác với bản đã dịch. Vì vậy bong bóng chốt hiện gần như ngay và không còn cảnh "gộp lại rồi dịch lại".
- Đổi lại: chi phí dịch tăng (thử nghiệm giả lập cho thấy khoảng 2 lần số ký tự; ước tính thực tế 2–4 lần), nhất là với Google Cloud Translation; MyMemory sẽ hết hạn mức nhanh hơn. Bản dịch tạm có thể đổi khi người nói nói thêm, và dịch theo cụm có thể kém chính xác hơn dịch cả câu.
- Tắt ở ⚙ → Chế độ họp: giảm độ trễ → bỏ chọn "Dịch chạy theo khi đang nói".

## 20. Giảm độ trễ phòng họp và nghe bản dịch bằng tai nghe
**Giảm độ trễ cho người xem:**
- Bản "đang nói": người xem thấy ngay chữ chủ phòng đang nói (khung nét đứt, nhãn "Đang nói…"), cập nhật tối đa mỗi 0,8 giây (`room.liveIntervalMs` trong `config.js`), tự ẩn khi câu được chốt. Chỉ ghi khi có người xem và nội dung thay đổi.
- Ngôn ngữ phụ được dịch **song song** và ghi **một lần** thay vì lần lượt từng ngôn ngữ.
- Hộp "Phòng họp" hiện độ trễ ghi lên máy chủ gần nhất để kiểm tra.
- Bản "đang nói" của ngôn ngữ phụ hiển thị theo bản dịch của chủ phòng; bản dịch riêng chỉ có sau khi câu được chốt.
- **Bắt buộc:** dán lại `firebase/firestore.rules` vào Firebase Console và bấm Publish (xem docs/FIREBASE-SETUP.md).

**Nghe bằng tai nghe trên điện thoại:** người xem mở liên kết phòng, chọn ngôn ngữ, cắm tai nghe và bật "Đọc bản dịch bằng tai nghe".
- Chỉ đọc bản dịch của câu mới; bỏ qua lời cùng ngôn ngữ của chính người xem; không đọc lại tin cũ khi mới vào.
- Tối đa 3 câu chờ đọc; câu chưa có bản dịch quá khoảng 6 giây sẽ bị bỏ qua.
- Cần giữ màn hình sáng và trang đang mở; tôi chưa kiểm chứng trên điện thoại thật khi khóa màn hình (nhiều trình duyệt tạm dừng đọc ở nền).

## 21. Phòng họp hai laptop (đã gỡ)
Chế độ hai laptop đã được gỡ hẳn khỏi ứng dụng và khỏi quy tắc Firestore (bản v83). Dùng chế độ **Họp** với ô *Song ngữ* (tự nhận ngôn ngữ từng câu), và nếu cần màn hình thứ hai thì mở liên kết phòng họp trên máy đó rồi bấm **CC** (màn hình chiếu phụ đề).

## 22. Chế độ hội nghị (nghe bản dịch bằng tai nghe hoặc loa)
Dùng khi bạn đi dự hội nghị, người trình bày nói ngoại ngữ và bạn muốn nghe bản dịch liên tục bằng tai nghe.
1. Chọn ngôn ngữ nguồn là ngôn ngữ người nói (ví dụ Tiếng Anh) và ngôn ngữ đích của bạn (ví dụ Tiếng Việt).
2. Cắm hoặc ghép tai nghe (hoặc loa) với thiết bị, và chọn nó làm thiết bị phát âm thanh mặc định của hệ thống. Trình duyệt không tự chọn được thiết bị phát.
3. Bấm nút **🎧 Hội nghị** ở góc dưới bên phải (bật nhanh, không cần vào Chế độ họp). Bấm lại để dừng. Cũng có thể tích ô "Chế độ hội nghị" trong thanh Chế độ họp.
- Khác với chế độ họp thường: micro **không tắt** khi app đọc bản dịch, nên không mất lời người nói. Ngôn ngữ cố định, không tự đảo lượt.
- Nếu bản dịch dồn lại, app giữ tối đa 2 câu mới nhất và đọc nhanh hơn khoảng 25% để bắt kịp; câu cũ hơn có thể bị bỏ qua.
- Dùng **tai nghe** để tiếng đọc không lọt vào micro. Nếu phát ra loa ngoài, tiếng đọc có thể bị micro thu lại và dịch nhầm.
- Micro đặt gần nguồn âm (gần loa hội trường hoặc lấy tín hiệu từ bàn trộn âm thanh) cho kết quả tốt nhất. Chưa đo độ trễ thực tế tại hội nghị.

## 23. Họp song ngữ: tự nhận ngôn ngữ từng câu (nhận dạng đám mây)
Dùng khi hai bên nói xen kẽ tiếng Việt và một ngoại ngữ (Anh, Trung, Nhật hoặc Hàn) mà không muốn bấm đổi người nói. Chỉ dành cho tài khoản **VIP và quản trị viên**.
1. Chọn cặp ngôn ngữ gồm tiếng Việt và một ngoại ngữ (ví dụ Tiếng Việt và Tiếng Nhật), rồi bấm **Chế độ họp**.
2. Trong thanh chế độ họp, tích ô **Song ngữ: tự nhận ngôn ngữ từng câu (nhận dạng đám mây)**. Có thể chọn micro (ví dụ loa họp EMEET M0 Plus) trong danh sách bên cạnh; lựa chọn được nhớ cho lần sau.
3. Mỗi câu hiện sau khi người nói ngắt hơi: ngoại ngữ nằm cột trái, tiếng Việt cột phải; câu được dịch sang ngôn ngữ còn lại. Không có chữ hiện dần khi đang nói.
- Không dùng cùng **Chế độ hội nghị** (hội nghị vẫn dùng nhận dạng của trình duyệt, một ngôn ngữ cố định). Cặp ngôn ngữ không chứa tiếng Việt thì không dùng được.
- Khi bật **Đọc bản dịch ra loa**, micro tạm nghỉ lúc ứng dụng đọc rồi tự nghe lại.
- **Tốc độ hiện chữ:** nhận dạng đám mây không có chữ hiện dần; mỗi câu chỉ hiện sau khi người nói ngắt hơi, rồi mới gửi lên Google và dịch. Ô chọn **Tốc độ ngắt câu** cạnh ô Song ngữ cho phép đổi: *Nhanh* (ngắt sau 0,4 giây, đoạn tối đa 8 giây), *Cân bằng* (0,55 giây, 12 giây, mặc định), *Chính xác* (0,8 giây, 25 giây). Nhanh hiện chữ sớm hơn nhưng dễ cắt giữa câu khi người nói ngập ngừng; Chính xác ít cắt nhầm nhưng chữ hiện muộn hơn. Người nói liền một mạch nhiều câu dài thì nên chọn Nhanh.
- Tùy chọn **Dịch chạy theo khi đang nói** (trong Cài đặt) chỉ có tác dụng với nhận dạng của trình duyệt, **không** áp dụng cho nhận dạng đám mây vì không có chữ hiện dần để dịch trước.
- Muốn biết độ trễ thật: bật **Hiện độ trễ** trong Cài đặt. Nhãn ⏱ trên bản dịch đo từ lúc người nói ngừng đến lúc bản dịch hiện ra (gồm chờ ngắt câu, gửi âm thanh, nhận dạng và dịch).
- Mỗi phút âm thanh gửi đi **có tính phí** theo bảng giá Google Cloud Speech-to-Text; ứng dụng chỉ gửi đoạn có tiếng nói. Mức đã dùng hiển thị ngay trên thanh chế độ họp.
- Hết hạn mức tháng do quản trị viên đặt: theo cấu hình, ứng dụng **quay về nhận dạng của trình duyệt** (miễn phí, một ngôn ngữ, đổi bằng nút ⇄) hoặc **cho dùng tiếp** (có thể phát sinh thêm chi phí).
- Đã kiểm thử bằng micro và dịch vụ giả lập; **chưa đo** độ chính xác nhận dạng, độ chính xác phát hiện ngôn ngữ và độ trễ thực tế với khóa Google thật và loa EMEET. Hãy dùng nút **Thử 5 giây** (mục dưới) cho từng cặp ngôn ngữ trước buổi họp quan trọng. Nếu một cặp nhận dạng kém, dùng luồng cũ (nhận dạng trình duyệt và nút ⇄) cho cặp đó.

### Thiết lập cho quản trị viên
1. Trong Google Cloud Console, bật **Cloud Speech-to-Text API** trên cùng dự án với khóa dùng chung, và thêm dịch vụ này vào mục **API restrictions** của khóa.
2. Dán lại toàn bộ `firebase/firestore.rules` vào Firebase Console và bấm **Publish** (có thêm các trường `sttLimit`, `userStt`, `sttOver`, `sttPrice`). Chưa dán thì bảng quản trị báo "Không đủ quyền" khi lưu.
3. Mở **Cài đặt → Quản trị tài khoản và hạn mức**: đặt hạn mức nhận dạng đám mây (phút mỗi tháng) và hạn mức mỗi VIP, chọn hành vi khi hết hạn mức, nhập đơn giá mỗi phút (mặc định 0,016 USD **chưa được xác minh**, hãy đối chiếu với trang giá của Google).
4. Dùng **Thử 5 giây** cho từng cặp (Anh, Trung, Nhật, Hàn với Việt): nói một câu, đọc chữ nhận được và ngôn ngữ phát hiện. Lỗi 403 nghĩa là dịch vụ chưa bật hoặc khóa chưa cho phép Speech-to-Text. Tiếng Trung có thể cần mã `cmn-Hans-CN` thay cho `zh-CN`: nếu kết quả kém, sửa bảng `CODES` trong `stt-cloud.js`.
- Chế độ "Cho dùng tiếp" **không có trần chi phí**: hãy đặt cảnh báo ngân sách (Budget alert) trong Google Cloud Billing.
- Hạn mức tổng chỉ được áp cho chính quản trị viên; số phút của toàn hệ thống hiển thị ở thước đo "Google Speech-to-Text (phút)" để theo dõi. Số liệu do thiết bị tự báo nên chỉ để tham khảo; số liệu và tiền thật xem trên Google Cloud Console.

## 24. Nhật ký nghe/đọc để chẩn đoán lỗi micro
Ứng dụng ghi lại 60 sự kiện gần nhất (giờ, mở phiên nghe, micro đã bật, lỗi nghe, đọc bản dịch, đọc xong hay **hết giờ chờ**, bật lại micro, nghe được gì). Xem và sao chép ở **Cài đặt → Nhật ký nghe/đọc → Sao chép nhật ký**. Khi có sự cố đáng chú ý (lỗi nghe, đọc hết giờ chờ, lỗi khi đọc), thanh họp hiện một dòng cảnh báo ngắn khoảng 10 giây. Nếu micro không nghe lại sau khi đọc bản dịch, hãy sao chép nhật ký này gửi người hỗ trợ.

## 25. Thanh tín hiệu và tô sáng chữ đang đọc (Chế độ họp, hội nghị, song ngữ)
Trong lúc họp, một **thanh tín hiệu** nằm ngay trên khung chat (cũng hiện ở màn hình lớn) cho biết lúc nào được nói:
- 🟢 **Sẵn sàng nói**: micro đang nghe.
- 🟡 **Đang xử lý bản dịch…**: câu vừa nói đang được nhận dạng/dịch.
- 🔵 **Đang đọc bản dịch · micro tạm nghỉ, chưa nói được** (họp thường), hoặc **micro vẫn nghe** (chế độ hội nghị).
- 🔴 **Micro chưa nghe · đang mở lại…**: phiên nghe đã dừng; nếu thanh này đỏ kéo dài, hãy bấm Dừng họp rồi bật lại.

Khi đọc bản dịch, **chữ trong bong bóng bản dịch đang đọc được tô sáng**: phần đã đọc mờ đi, từ đang đọc tô vàng; đọc xong thì trả về chữ bình thường.
- Giọng thiết bị: tô theo từng từ nếu trình duyệt báo vị trí; nếu không, tô ước lượng theo thời gian.
- Giọng Google WaveNet: tô theo tỷ lệ thời gian đã phát (xấp xỉ, không khớp từng từ).
- Nếu việc đọc bị lỗi giữa chừng, ứng dụng vẫn tự bật lại micro để nghe tiếp (trước đây có thể bị kẹt).

## 26. Thanh họp gọn và nút ⚙ Tùy chọn
Thanh họp chỉ còn một hàng: **giờ ghi · Đang nghe: (ngôn ngữ) · thanh tín hiệu · ⚙ Tùy chọn · Dừng**, để khung chat bắt đầu cao hơn và xem được nhiều bản dịch hơn. Bấm **⚙ Tùy chọn** để mở các ô ít đổi khi họp: *Tự đổi sau mỗi lượt, Song ngữ (kèm chọn micro và tốc độ ngắt câu), Đọc bản dịch ra loa, Chế độ hội nghị* và hướng dẫn đổi người nói. Bảng tùy chọn thả xuống nổi phía trên khung chat (không ép khung chat), tự đóng khi bấm ra ngoài hoặc nhấn Esc, và luôn đóng khi mở lại ứng dụng.

## 27. Micro bị ngắt giữa cuộc họp (lỗi audio-capture)
Trên một số thiết bị (đặc biệt iPad), trình duyệt đôi khi báo lỗi `audio-capture` (micro bị ngắt thoáng qua). Trước đây lỗi này làm **cả cuộc họp tự dừng** nên câu sau không được dịch. Nay ứng dụng giữ nguyên cuộc họp, thanh tín hiệu chuyển 🔴 **Micro bị ngắt · đang thử mở lại…** và tự mở lại micro với khoảng chờ tăng dần (0,4 → 0,8 → 1,6 → 3 giây). Sau **6 lần liên tiếp** không mở lại được, ứng dụng dừng thử nhưng **vẫn giữ cuộc họp** và hiện nút **Mở lại micro** trên thanh tín hiệu. Bấm nút này để nghe tiếp mà không mất các bản dịch đã có. Nếu lỗi lặp lại thường xuyên, hãy sao chép **Nhật ký nghe/đọc** (mục 24) để chẩn đoán.

## 28. Hai laptop đặt đối diện (đã gỡ)
Xem mục 21.

## 29. Báo cáo phòng họp, xem lại toàn văn và tóm tắt sau họp
**Báo cáo (chủ phòng):** mở **Phòng họp xem chung** → bấm **Xem báo cáo phòng họp** để thấy lượt người xem, thời lượng, số câu, số ngôn ngữ người xem chọn (kèm tỷ lệ). Bấm **Tải báo cáo (CSV)** để lưu và mở bằng Excel. Khi bấm kết thúc phòng, báo cáo được chốt trước khi đóng/xóa và vẫn hiện ở cùng cửa sổ (mục "Phòng vừa kết thúc") để tải về.
- "Lượt người xem" là số phiên ẩn danh đã vào phòng; một người mở lại trình duyệt có thể được tính thêm. Ứng dụng chưa đo thời gian xem của từng người.
- Báo cáo và nội dung phòng chỉ tồn tại đến khi phòng hết hạn (tối đa 24 giờ): hãy tải ngay sau họp.

**Người xem sau họp:** khi chủ phòng chọn *Kết thúc, giữ nội dung đến khi hết hạn*, người xem thấy thông báo "Cuộc họp đã kết thúc" kèm giờ được xem lại, và nút **Tải toàn văn (.txt)** bằng ngôn ngữ họ đang chọn (kèm bản tóm tắt nếu có). Chọn *Kết thúc và xóa nội dung* thì người xem không xem lại được.

**Tóm tắt (chủ phòng):** trong **Phòng họp xem chung**, ô **Tóm tắt gửi người tham dự**: tạo bản tóm tắt bằng Claude (nút "Sao chép lời nhắc tóm tắt bằng Claude" ở Lưu đoạn chat, đính kèm tệp .txt), dán kết quả, chọn ngôn ngữ của bản tóm tắt, bấm **Đăng tóm tắt cho người xem**. Người xem thấy thẻ "Tóm tắt cuộc họp" ở đầu khung chat, tự dịch sang ngôn ngữ của họ (dịch bằng bộ dịch của ứng dụng). Có thể đăng cả sau khi đã kết thúc phòng (nếu giữ nội dung) và đăng lại để thay bản cũ.
- Ứng dụng **không gọi AI tự động** nên không phát sinh chi phí và không gửi nội dung họp cho bên thứ ba.
- Cần dán lại quy tắc Firestore mới (xem `docs/FIREBASE-SETUP.md` mục 9.6).

### Kịch bản họp (bản v87)
Khi đang ở chế độ Họp, thanh họp có dòng **Kịch bản** với ba nút; bấm một nút là đặt sẵn cả bộ tùy chọn:
- **Tiếp khách:** dịch hai chiều và đọc bản dịch ra loa.
- **Ghi cuộc họp:** thu liên tục, tiếng Việt chỉ ghi lại, ngoại ngữ được dịch sang tiếng Việt, không đọc ra loa.
- **Tai nghe** (tài khoản Nội bộ): nghe bản dịch bằng tai nghe, micro không tắt khi đọc.

Hai kịch bản đầu tự bật "Song ngữ: tự nhận ngôn ngữ từng câu" nếu tài khoản dùng được; nếu không, ứng dụng báo lý do và vẫn nghe một ngôn ngữ (đổi người nói bằng ⇄ hoặc phím Space). Vẫn chỉnh từng tùy chọn được ở **⚙ Tùy chọn**; khi các tùy chọn không khớp kịch bản nào, dòng Kịch bản ghi "Tùy chỉnh riêng". Ô chọn tốc độ ngắt câu chỉ còn hiện với quản trị viên. Dòng Kịch bản không hiện khi Ghi biên bản.

### Tùy chọn họp: tiếng Việt chỉ ghi lại, cảnh báo mức âm và hạn mức
- **Tiếng Việt chỉ ghi lại, không dịch** (bảng tùy chọn trên thanh họp): câu tiếng Việt chỉ được ghi chữ, không dịch và không đọc ra loa; câu ngoại ngữ vẫn được dịch sang tiếng Việt. Nên dùng cùng "Song ngữ: tự nhận ngôn ngữ từng câu" để ứng dụng nghe được cả hai tiếng liên tục. Khi bật, bản dịch không được đọc ra loa.
- **Cảnh báo mức âm thấp** (chỉ khi dùng nhận dạng đám mây): micro thu tiếng rất nhỏ liên tục 30 giây thì thanh họp hiện một dòng màu vàng, không phát tiếng; dòng này tự ẩn khi có tiếng trở lại.
- **Cảnh báo hạn mức**: khi bắt đầu nghe bằng nhận dạng đám mây mà hạn mức còn dưới 60 phút, và một lần khi còn dưới 10 phút, ứng dụng hiện thông báo ngắn (không phát tiếng).

## 30. Ghi biên bản (chỉ ghi chữ tiếng Việt, không dịch)
Chế độ riêng, độc lập với Chế độ họp, Hội nghị và Phòng họp chia sẻ. Dùng khi họp với khách hàng Việt Nam và cần biên bản chuyên nghiệp sau cuộc họp.
1. Bấm **📝 Ghi biên bản** (góc dưới bên phải). Nhập **tiêu đề**, **khách hàng/đơn vị** và **thành phần tham dự** (mỗi người một dòng, nên ghi họ tên - chức vụ - đơn vị) rồi bấm **Bắt đầu ghi**. Các trường đều không bắt buộc; khách hàng và thành phần tham dự được nhớ cho lần sau.
2. Chữ tiếng Việt chạy liên tục theo giờ. Không dịch, không đọc ra loa, không đẩy lên phòng họp chung.
3. Bấm **Dừng** khi kết thúc. Hộp **Tóm tắt biên bản** hiện ra: bấm **Sao chép lời nhắc**, mở Claude hoặc ChatGPT, dán và gửi. Có thể tải lời nhắc về dạng .txt. Tài khoản VIP mở lại được lời nhắc của buổi gần nhất ở hộp Lưu đoạn chat, nút "Lời nhắc tóm tắt biên bản gần nhất".
- **Cuộc họp có phiên dịch** (tài khoản VIP hoặc quản trị viên, cần khóa Google dùng chung): ở bảng nhập thông tin, đánh dấu ô "Cuộc họp có phiên dịch". Ứng dụng ghi chữ cả tiếng Việt và ngoại ngữ đang chọn (Anh, Trung, Nhật, Hàn) bằng nhận dạng Google Cloud, không dịch, mỗi câu kèm nhãn ngôn ngữ. Lời nhắc yêu cầu lấy câu tiếng Việt làm nội dung chính, dùng câu ngoại ngữ để đối chiếu và lập thêm mục VIII "Điểm lệch giữa lời gốc và lời phiên dịch". Thời gian ghi được tính vào hạn mức nhận dạng đám mây. Ô chọn bị khóa kèm lý do khi chưa đủ điều kiện.
- Lời nhắc có sẵn vai trò thư ký, thông tin cuộc họp, quy tắc "không suy đoán, thiếu thì ghi Chưa ghi nhận, số liệu nghi sai đánh dấu cần xác nhận lại" và cấu trúc biên bản 7 phần (thông tin chung, tóm tắt điều hành, thảo luận chính, đã thống nhất, tồn đọng, công việc tiếp theo, điểm cần kiểm tra lại).
- Chi phí: nhận diện giọng nói của trình duyệt không tính phí và chế độ này không gọi dịch vụ dịch. Phần tóm tắt thực hiện trên tài khoản Claude/ChatGPT của bạn, theo gói bạn đang dùng.
- Giới hạn: bản ghi không phân biệt người nói và có thể sai tên riêng, số liệu; bạn cần rà soát trước khi ban hành. Không lưu file âm thanh. Cần mạng, để ứng dụng ở phía trước và giữ màn hình sáng. Bản Dùng thử không lưu đoạn chat nên cần lấy lời nhắc ngay sau khi dừng.
- Bản ghi sẽ được gửi sang dịch vụ AI mà bạn dán vào; cân nhắc tính bảo mật của cuộc họp trước khi dùng.

## Thay đổi giao diện bản v80
- **Chế độ còn 3 tab:** Hội thoại, Họp, Biên bản. "Hội nghị" không còn là tab riêng: vào **Họp → ⚙ Tùy chọn → Nghe bản dịch bằng tai nghe** (chỉ tài khoản VIP).
- **Điện thoại:** các nút Tìm, Xem gọn, Giảm/Tăng cỡ chữ nằm trong nút **Aa** trên thanh công cụ. Màn hình rộng vẫn hiện đủ các nút.
- **Đã gỡ chế độ hai laptop** (xem mục 21).

## Thay đổi bản v81
- **Tự đổi chiều khi gõ:** nếu gõ văn bản bằng ngôn ngữ đích (ví dụ gõ tiếng Việt có dấu khi đang chọn Anh → Việt), ứng dụng tự đảo chiều dịch và giữ nguyên chữ đang gõ. Chỉ áp dụng ở chế độ Hội thoại, khi không bật micro. Tiếng Việt gõ không dấu và các ngôn ngữ chữ Latin khác (Pháp, Đức…) không tự nhận được; khi đó bấm ⇄ như cũ. Logic nằm ở `lang-guess.js`.
- **Cảnh báo hạn mức dịch miễn phí:** khi dịch bằng MyMemory, ứng dụng đếm ước tính số ký tự đã gửi trong ngày trên thiết bị này. Từ 80% hạn mức (5.000 ký tự, hoặc 50.000 nếu đã khai báo email trong Cài đặt) sẽ hiện dòng cảnh báo dưới thanh ngôn ngữ; khi MyMemory báo hết hạn mức thì hiện thông báo rõ ràng. MyMemory tính hạn mức theo địa chỉ mạng, nên nhiều máy dùng chung mạng văn phòng có thể hết sớm hơn con số ước tính.

## Thay đổi bản v82: Màn hình chiếu phụ đề
- Nút **CC** trên thanh công cụ mở màn hình chiếu: nền đen, chữ trắng to căn giữa. Mỗi câu đã chốt hiện bản dịch thành một đoạn, câu cũ cuộn dần lên; dòng cuối màu xám có nhãn ngôn ngữ, ví dụ `(vi)`, là câu đang nói.
- Cách dùng khi hội nghị: nối laptop với máy chiếu hoặc TV, vào **Họp**, bấm **CC**. Góc trên phải có nút **A−/A+** (cỡ chữ phụ đề, được nhớ cho lần sau) và **Thoát**; phím Esc cũng thoát. Thoát màn hình chiếu không dừng cuộc họp.
- **Máy thứ hai làm màn chiếu:** tạo phòng họp (nút mã QR), mở liên kết phòng trên máy nối máy chiếu, chọn *Ngôn ngữ hiển thị*, rồi bấm **CC**. Máy đó hiện phụ đề theo ngôn ngữ đã chọn.
- Chế độ Biên bản (không dịch) hiện chữ gốc. Câu chưa dịch được cũng hiện chữ gốc.
- iPhone không có toàn màn hình thật: phụ đề vẫn phủ kín trang trong trình duyệt.
- Logic dựng dòng nằm ở `captions.js` (có kiểm thử `tests/captions.test.js`).

## Thay đổi bản v83: gỡ hẳn chế độ hai laptop
- Đã xóa toàn bộ mã của chế độ hai laptop trong `app.js`, `src/room.js` (đã build lại `room.bundle.js`) và các quy tắc `cohosts`, `secret`, `live/co` trong `firebase/firestore.rules`.
- **Cần làm một lần:** dán lại nội dung `firebase/firestore.rules` vào Firebase Console → Firestore → Rules rồi bấm **Publish**. Chưa Publish thì ứng dụng vẫn chạy bình thường; Publish để đóng hẳn các đường ghi của máy thứ hai.
