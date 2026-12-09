/* Cấu hình ứng dụng. Chỉ cần sửa tệp này, không cần sửa mã ứng dụng.
   Bản dùng nội bộ Sonadezi Long Thành: không tính phí, không có nút Ủng hộ hay bảng giá gói. */
window.APP_CONFIG = {
  // Tài khoản Dùng thử / Nội bộ: không khai báo ở đây. Nhân viên đăng ký trong ứng dụng, quản trị viên duyệt và cấp hạn dùng 1 tháng
  // (xem docs/FIREBASE-SETUP.md, mục "Tài khoản VIP").
  // Cải thiện nhận diện giọng nói
  recognition: {
    // Lọc câu đã chốt có điểm thấp (0 đến 1, mặc định 0). Chỉ bật khi có tạp âm bị nhận thành chữ.
    minConfidence: 0,
    // Tên riêng báo trước (sttPhrases) và từ điển sửa lỗi nghe (glossary): xem thuat-ngu.js.
    // sttBoost: mức ưu tiên tên riêng cho Google Cloud STT, 0 đến 20 (mặc định 10); quá cao dễ nghe nhầm từ thường thành tên riêng.
    sttBoost: 10,
    // Mức ưu tiên tên riêng cho nhận diện của trình duyệt (Chrome máy tính mới hỗ trợ), 0 đến 10
    browserBoost: 5
  },
  // Bảng thuật ngữ dịch Việt – Anh – Trung – Nhật – Hàn (terms): xem thuat-ngu.js.
  // Phòng họp xem chung (quét mã QR để xem chữ gốc + chữ dịch theo thời gian thực).
  // Điền thông tin dự án Firebase của bạn (xem docs/FIREBASE-SETUP.md). Các giá trị này là định danh công khai của ứng dụng web,
  // không phải mật khẩu; bảo mật nằm ở quy tắc Firestore (firebase/firestore.rules). Để trống thì tính năng sẽ không hoạt động.
  firebase: {
    apiKey: 'AIzaSyBDfKXNRsNiAH_MUZJobQqa-BNbqjBf528',
    authDomain: 'sonadezi-phong-hop.firebaseapp.com',
    projectId: 'sonadezi-phong-hop',
    appId: '1:135526117927:web:0fa85a96f1020a993ed402'
  },
  // Quỹ hạn mức chung mỗi tháng của mọi tài khoản Nội bộ (kể cả quản trị viên), mặc định theo mức miễn phí của Google Cloud.
  // Quản trị viên đặt số khác trong mục Quản trị thì số đó được dùng. Hết quỹ: tự quay về dịch cơ bản, giọng thiết bị, nhận dạng của trình duyệt.
  quota: {
    tr: 500000,     // ký tự dịch Google (Cloud Translation miễn phí 500.000 ký tự/tháng)
    tts: 4000000,   // ký tự giọng đọc WaveNet (miễn phí 4 triệu ký tự/tháng)
    sttMin: 60      // phút nhận dạng đám mây (Speech-to-Text V1 miễn phí 60 phút/tháng)
  },
  room: {
    ttlHours: 24,           // phòng tự hết hạn sau số giờ này (1 đến 24)
    liveIntervalMs: 650,    // chu kỳ tối thiểu (ms) khi đẩy bản "đang nói" lên phòng; nhỏ hơn = mượt hơn nhưng tốn lượt ghi
    maxExtraLanguages: 3    // số ngôn ngữ phụ tối đa được dịch thêm cho người xem (mỗi ngôn ngữ phụ tốn thêm chi phí dịch)
  },
};
