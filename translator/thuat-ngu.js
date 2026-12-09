/* Bảng thuật ngữ và từ điển sửa lỗi nghe cho app dịch Sonadezi Long Thành.
   Tách khỏi config.js để dễ cập nhật: chỉ cần sửa tệp này khi bổ sung tên riêng hay thuật ngữ.

   Có 3 nhóm dữ liệu:
   1. sttPhrases: tên riêng tiếng Việt báo trước cho bộ nhận diện (Google Cloud STT khi họp song ngữ;
      Chrome máy tính mới khi họp một ngôn ngữ, nếu trình duyệt hỗ trợ).
   2. glossary: từ điển sửa lỗi nghe. Gặp một trong "variants" thì thay bằng "to" (nói tiếng Anh thì dùng "en" nếu có).
      Khớp nguyên cụm, không phân biệt hoa/thường. Các cách nghe sai hiện có phần lớn là DỰ ĐOÁN:
      hãy bổ sung cách nghe sai thật (xem translator/docs/KICH-BAN-THU-BAT-CHU.md).
   3. terms: bảng thuật ngữ dịch Việt – Anh – Trung – Nhật – Hàn. Khi câu nói chứa cụm ở ngôn ngữ nguồn,
      bản dịch dùng đúng cụm ở ngôn ngữ đích. Ô để trống ('') thì bỏ qua cặp đó.
      ten: 1 đánh dấu tên riêng (dùng thêm làm cụm báo trước cho bộ nhận diện của ngôn ngữ đó).

   QUAN TRỌNG: cột en lấy theo szl.com.vn hoặc do người dùng cung cấp ở các dòng có ghi chú; cột zh, ja, ko và phần
   lớn thuật ngữ do trợ lý AI đề xuất, CHƯA được người có chuyên môn xác nhận. Trước khi dùng cho thương thảo hợp đồng,
   hãy nhờ phiên dịch viên kiểm tra; tên tiếng Trung/Nhật/Hàn chính thức của công ty (nếu có trên hồ sơ, danh thiếp)
   phải thay cho tên đề xuất. */
(function (root) {
  'use strict';

  const sttPhrases = [
    'sân bay Long Thành', 'Long Thành', 'Nhơn Trạch', 'Sonadezi', 'Châu Đức', 'Long Phước', 'Tổng công ty Sonadezi',
    'Cụm công nghiệp Long Phước 1',
    'Biên Hòa 1', 'Biên Hòa 2', 'Giang Điền',
    'Sonadezi Long Bình', 'Sonadezi Giang Điền', 'Sonadezi An Bình',
    'Amata', 'Long Đức', 'Lộc An Bình Sơn', 'An Phước', 'Tam Phước', 'Dầu Giây',
    'Quốc lộ 51', 'Cái Mép Thị Vải', 'Phước An'
  ];

  const glossary = [
    { to: 'Sonadezi', variants: ['suna daisy', 'so na đê di', 'sô na đê di', 'sô na đề di', 'so na de di', 'so na de zi', 'so na đê zi', 'sô na đê zi', 'sô na de zi', 'so na đề zi', 'sona dezi', 'sona đê di', 'sonadesi', 'sonadezy', 'sonar daisy', 'sona daisy'] },
    { to: 'KCN', variants: ['ka xê en', 'ca xê en', 'ka c n'] },
    { to: 'CCN', variants: ['xê xê en', 'c c n'] },
    { to: 'Sonadezi Long Thành', en: 'Sonadezi Long Thanh', variants: ['sonadezi long thanh', 'suna daisy long thing'] },
    { to: 'Sonadezi Châu Đức', en: 'Sonadezi Chau Duc', variants: ['sonadezi chau duc', 'sonadezi châu đức'] },
    { to: 'Tổng công ty Sonadezi', variants: ['tong cong ty sonadezi'] },
    // Tên riêng lấy từ szl.com.vn; các cách nghe sai chỉ là dự đoán, hãy bổ sung theo kết quả thực tế
    { to: 'SZL', variants: ['s z l', 'ét di eo', 'es zet el'] },
    { to: 'Long Phước 1', en: 'Long Phuoc 1', variants: ['long phuoc 1', 'long phước một', 'long phuoc one'] },
    { to: 'Châu Đức', en: 'Chau Duc', variants: ['chau duc'] },
    { to: 'Nhơn Trạch', en: 'Nhon Trach', variants: ['nhon trach', 'nhân trạch'] },
    { to: 'Biên Hòa', en: 'Bien Hoa', variants: ['bien hoa'] },
    { to: 'Đồng Nai', en: 'Dong Nai', variants: ['dong nai'] },
    { to: 'Cái Mép Thị Vải', en: 'Cai Mep – Thi Vai', variants: ['cai mep thi vai', 'cái mép thị vãi'] }
  ];

  const T = (vi, en, zh, ja, ko, ten) => (ten ? { vi, en, zh, ja, ko, ten: 1 } : { vi, en, zh, ja, ko });

  const terms = [
    // Tên công ty (vi, en do người dùng cung cấp; zh/ja/ko giữ nguyên tên thương hiệu Sonadezi)
    T('Tổng công ty Sonadezi', 'Sonadezi Company', 'Sonadezi总公司', 'Sonadezi総公司', 'Sonadezi 총공사', 1),
    T('Công ty Cổ phần Sonadezi Long Thành', 'Sonadezi Long Thanh Joint Stock Company', 'Sonadezi隆城股份公司', 'Sonadeziロンタイン株式会社', 'Sonadezi 롱탄 주식회사', 1),
    T('Sonadezi Châu Đức', 'Sonadezi Chau Duc', 'Sonadezi洲德', 'Sonadeziチャウドゥック', 'Sonadezi 쩌우득', 1),
    T('Sonadezi Long Thành', 'Sonadezi Long Thanh', 'Sonadezi隆城', 'Sonadeziロンタイン', 'Sonadezi 롱탄', 1),
    // Dự án
    T('Khu công nghiệp Long Thành', 'Long Thanh Industrial Park', '隆城工业区', 'ロンタイン工業団地', '롱탄 산업단지', 1),
    T('Khu công nghiệp Châu Đức', 'Chau Duc Industrial Park', '洲德工业区', 'チャウドゥック工業団地', '쩌우득 산업단지', 1),
    T('KCN Long Thành', 'Long Thanh Industrial Park', '隆城工业区', 'ロンタイン工業団地', '롱탄 산업단지', 1),
    T('KCN Châu Đức', 'Chau Duc Industrial Park', '洲德工业区', 'チャウドゥック工業団地', '쩌우득 산업단지', 1),
    T('Cụm công nghiệp Long Phước 1', 'Long Phuoc 1 Industrial Cluster', '隆福1号工业集群', 'ロンフック1工業クラスター', '롱프억 1 산업클러스터', 1),
    T('CCN Long Phước 1', 'Long Phuoc 1 Industrial Cluster', '隆福1号工业集群', 'ロンフック1工業クラスター', '롱프억 1 산업클러스터', 1),
    T('khu công nghiệp', 'industrial park', '工业区', '工業団地', '산업단지'),
    T('cụm công nghiệp', 'industrial cluster', '工业集群', '工業クラスター', '산업클러스터'),
    // Địa danh, giao thông
    T('sân bay quốc tế Long Thành', 'Long Thanh International Airport', '隆城国际机场', 'ロンタイン国際空港', '롱탄 국제공항', 1),
    T('sân bay Long Thành', 'Long Thanh Airport', '隆城机场', 'ロンタイン空港', '롱탄 공항', 1),
    T('cảng Cái Mép – Thị Vải', 'Cai Mep – Thi Vai Port', '盖梅-氏威港', 'カイメップ・チーバイ港', '까이멥-티바이 항', 1),
    T('Quốc lộ 51', 'National Highway 51', '51号国道', '国道51号線', '51번 국도', 1),
    T('Vùng kinh tế trọng điểm phía Nam', 'Southern Key Economic Region', '南部重点经济区', '南部重点経済地域', '남부 핵심 경제지역', 1),
    T('Thành phố Hồ Chí Minh', 'Ho Chi Minh City', '胡志明市', 'ホーチミン市', '호찌민시', 1),
    T('Bà Rịa – Vũng Tàu', 'Ba Ria – Vung Tau', '巴地头顿', 'バリア・ブンタウ', '바리아붕따우', 1),
    T('Nhơn Trạch', 'Nhon Trach', '仁泽', 'ニョンチャック', '년짝', 1),
    T('Biên Hòa', 'Bien Hoa', '边和', 'ビエンホア', '비엔호아', 1),
    T('Đồng Nai', 'Dong Nai', '同奈', 'ドンナイ', '동나이', 1),
    // Lĩnh vực hoạt động (đối chiếu szl.com.vn)
    T('bất động sản công nghiệp', 'industrial real estate', '工业地产', '産業用不動産', '산업용 부동산'),
    T('bất động sản dân dụng', 'residential real estate', '住宅地产', '住宅用不動産', '주거용 부동산'),
    T('cụm nhà xưởng cho thuê', 'factory cluster for lease', '出租厂房群', '賃貸工場群', '임대 공장 단지'),
    T('nhà xưởng cho thuê', 'factory for lease', '出租厂房', '賃貸工場', '임대 공장'),
    T('nhà xưởng xây sẵn có văn phòng', 'ready-built factory with office', '带办公室的标准厂房', '事務所付きレディビルト工場', '사무실 포함 표준공장'),
    T('nhà xưởng xây sẵn không văn phòng', 'ready-built factory without office', '不带办公室的标准厂房', '事務所なしレディビルト工場', '사무실 미포함 표준공장'),
    T('nhà xưởng xây theo yêu cầu', 'build-to-suit factory', '定制厂房', 'BTS工場（オーダーメイド工場）', '맞춤형 공장(BTS)'),
    T('nhà xưởng xây sẵn', 'ready-built factory', '标准厂房', 'レディビルト工場', '표준공장'),
    T('nhà xưởng', 'factory building', '厂房', '工場建屋', '공장 건물'),
    T('nhà kho', 'warehouse', '仓库', '倉庫', '창고'),
    T('đất công nghiệp', 'industrial land', '工业用地', '工業用地', '산업용지'),
    T('đất công nghiệp đã có hạ tầng', 'serviced industrial land', '已配套基础设施的工业用地', 'インフラ整備済み工業用地', '기반시설 완비 산업용지'),
    T('trạm biến áp', 'transformer station', '变电站', '変電所', '변전소'),
    T('hệ thống cấp nước', 'water supply system', '供水系统', '給水システム', '급수 시스템'),
    T('cấp nước sạch', 'clean water supply', '清洁水供应', '上水供給', '상수도 공급'),
    T('khu nhà ở công nhân', "workers' housing area", '工人住宅区', '労働者住宅区', '근로자 주거단지'),
    T('khu dân cư', 'residential area', '住宅区', '住宅地区', '주거지역'),
    T('trụ sở văn phòng', 'office headquarters', '办公总部', 'オフィス本社', '사무 본사'),
    T('xăng dầu', 'petroleum', '石油', '石油', '석유'),
    T('cổ đông', 'shareholder', '股东', '株主', '주주'),
    // Thương thảo hợp đồng thuê đất (cột zh có từ trước; cột ja, ko mới bổ sung)
    T('hợp đồng thuê đất', 'land lease agreement', '土地租赁合同', '土地賃貸借契約', '토지 임대차 계약'),
    T('hợp đồng thuê lại đất', 'land sublease agreement', '土地转租合同', '土地転貸借契約', '토지 전대차 계약'),
    T('hợp đồng nguyên tắc', 'memorandum of agreement', '原则性合同', '基本合意書', '기본 합의서'),
    T('biên bản ghi nhớ', 'memorandum of understanding', '谅解备忘录', '覚書', '양해각서'),
    T('thuê đất', 'land lease', '土地租赁', '土地賃借', '토지 임차'),
    T('tiền thuê đất', 'land rent', '土地租金', '土地賃料', '토지 임대료'),
    T('đơn giá thuê', 'rental rate', '租金单价', '賃料単価', '임대 단가'),
    T('giá thuê', 'rental price', '租金', '賃料', '임대료'),
    T('diện tích thuê', 'leased area', '租赁面积', '賃貸面積', '임대 면적'),
    T('thời hạn thuê', 'lease term', '租期', '賃貸期間', '임대 기간'),
    T('trả tiền thuê một lần', 'one-off rent payment', '一次性缴纳租金', '賃料一括払い', '임대료 일시불'),
    T('trả tiền thuê hằng năm', 'annual rent payment', '每年缴纳租金', '賃料年払い', '임대료 연납'),
    T('tiền đặt cọc', 'security deposit', '押金', '保証金', '보증금'),
    T('phí quản lý hạ tầng', 'infrastructure management fee', '基础设施管理费', 'インフラ管理費', '기반시설 관리비'),
    T('phí sử dụng hạ tầng', 'infrastructure usage fee', '基础设施使用费', 'インフラ使用料', '기반시설 사용료'),
    T('phí quản lý', 'management fee', '管理费', '管理費', '관리비'),
    T('phí xử lý nước thải', 'wastewater treatment fee', '废水处理费', '排水処理費', '폐수 처리비'),
    T('bàn giao mặt bằng', 'site handover', '场地交付', '用地引渡し', '부지 인도'),
    T('gia hạn hợp đồng', 'contract renewal', '合同续期', '契約更新', '계약 갱신'),
    T('chấm dứt hợp đồng', 'contract termination', '合同终止', '契約解除', '계약 해지'),
    T('phạt vi phạm hợp đồng', 'penalty for breach of contract', '违约金', '違約金', '위약금'),
    T('quyền sử dụng đất', 'land use rights', '土地使用权', '土地使用権', '토지사용권'),
    T('giấy chứng nhận quyền sử dụng đất', 'land use right certificate', '土地使用权证', '土地使用権証明書', '토지사용권 증명서'),
    T('giấy chứng nhận đăng ký đầu tư', 'investment registration certificate', '投资登记证', '投資登録証明書', '투자등록증'),
    T('giấy chứng nhận đăng ký doanh nghiệp', 'enterprise registration certificate', '企业登记证', '企業登録証明書', '기업등록증'),
    T('ưu đãi đầu tư', 'investment incentives', '投资优惠', '投資優遇', '투자 인센티브'),
    T('ưu đãi thuế', 'tax incentives', '税收优惠', '税制優遇', '세제 혜택'),
    T('thuế thu nhập doanh nghiệp', 'corporate income tax', '企业所得税', '法人所得税', '법인세'),
    T('suất đầu tư', 'investment rate per hectare', '单位面积投资额', '単位面積当たり投資額', '단위면적당 투자액'),
    T('mật độ xây dựng', 'building density', '建筑密度', '建ぺい率', '건폐율'),
    T('hệ số sử dụng đất', 'floor area ratio', '容积率', '容積率', '용적률'),
    T('nhà đầu tư', 'investor', '投资者', '投資家', '투자자'),
    // Giới thiệu dự án, hạ tầng
    T('hạ tầng kỹ thuật', 'technical infrastructure', '技术基础设施', '技術インフラ', '기술 기반시설'),
    T('xử lý nước thải', 'wastewater treatment', '废水处理', '排水処理', '폐수 처리'),
    T('nhà máy xử lý nước thải tập trung', 'centralized wastewater treatment plant', '集中式污水处理厂', '集中排水処理場', '중앙 폐수처리장'),
    T('phòng cháy chữa cháy', 'fire prevention and fighting', '消防', '消防', '소방'),
    T('giấy phép xây dựng', 'construction permit', '建筑许可证', '建築許可証', '건축 허가'),
    T('đánh giá tác động môi trường', 'environmental impact assessment', '环境影响评价', '環境影響評価', '환경영향평가'),
    T('tải trọng sàn', 'floor load capacity', '地面承重', '床荷重', '바닥 하중'),
    T('chiều cao thông thủy', 'clear height', '净高', '有効天井高', '유효 층고'),
    // Bảo trì, bảo dưỡng
    T('bảo trì bảo dưỡng', 'maintenance and servicing', '维护保养', '保守点検', '유지보수'),
    T('bảo trì', 'maintenance', '维护', 'メンテナンス', '유지관리'),
    T('bảo dưỡng', 'servicing', '保养', '整備', '정비'),
    T('nghiệm thu', 'acceptance', '验收', '検収', '검수')
  ];

  const data = { sttPhrases, glossary, terms };
  if (typeof module !== 'undefined' && module.exports) module.exports = data;
  // Trình duyệt: gắn vào cấu hình ứng dụng (config.js nạp trước tệp này)
  const cfg = root.APP_CONFIG;
  if (cfg) {
    cfg.recognition = Object.assign({}, cfg.recognition, { sttPhrases, glossary });
    cfg.terms = terms;
  }
})(typeof window !== 'undefined' ? window : globalThis);
