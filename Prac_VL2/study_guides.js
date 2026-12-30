// Prac_VL2 — Chế độ "Vừa làm trắc nghiệm vừa học" + Mẹo bấm Casio giải nhanh 70 câu
// Gắn hint (gợi ý trước khi chọn), concept (hiểu bản chất) & casio (mẹo bấm máy/nhẩm nhanh) cho VL2_MCQ[0..69]

const VL2_CASIO_CHEATS = [
  {
    title: '1. Hằng số có sẵn trong Casio (không cần gõ dài)',
    body: '• <b>fx-580VN X:</b> bấm <code>SHIFT → 7</code> (CONST) → chọn <b>1 (Universal)</b>: <code>h</code>, <code>ħ</code>, <code>c</code>; chọn <b>2 (Electromagnetic)</b>: <code>e</code>; chọn <b>3 (Atomic)</b>: <code>mₑ</code>, <code>λ_C</code>.<br/>• <b>fx-570VN PLUS:</b> bấm <code>SHIFT → 7</code> rồi gõ mã: <code>28</code> ($c$), <code>06</code> ($h$), <code>23</code> ($e$), <code>03</code> ($m_e$), <code>31</code> ($\\sigma$), <code>25</code> ($k_B$).'
  },
  {
    title: '2. Công thức rút gọn 3 giây (khỏi đổi đơn vị rườm rà)',
    body: '• <b>Quang điện / Photon:</b> dùng $hc \\approx 1240\\text{ eV}\\cdot\\text{nm}$ $\\Rightarrow \\lambda_0(\\text{nm}) = \\frac{1240}{A(\\text{eV})}$, $\\;\\varepsilon(\\text{eV}) = \\frac{1240}{\\lambda(\\text{nm})}$.<br/>• <b>Bước sóng de Broglie của electron (tăng tốc bởi $U$):</b> $\\lambda(\\text{nm}) \\approx \\frac{1{,}226}{\\sqrt{U(\\text{V})}}$.'
  },
  {
    title: '3. Bộ số Pitago cho Thuyết tương đối hẹp (Chương 6)',
    body: 'Nhớ thuộc 3 mốc hay ra thi nhất để khỏi bấm căn:<br/>• $v = 0{,}6c \\Rightarrow \\sqrt{1-\\beta^2} = 0{,}8 \\Rightarrow \\gamma = 1{,}25 = \\frac{5}{4}$.<br/>• $v = 0{,}8c \\Rightarrow \\sqrt{1-\\beta^2} = 0{,}6 \\Rightarrow \\gamma = \\frac{5}{3} \\approx 1{,}667$.<br/>• $v = 0{,}866c = \\frac{\\sqrt{3}}{2}c \\Rightarrow \\sqrt{1-\\beta^2} = 0{,}5 \\Rightarrow \\gamma = 2$.'
  },
  {
    title: '4. Phím tiền tố đơn vị & Chế độ góc DEG',
    body: '• Nhập nhanh bằng phím <code>×10ˣ</code>: $\\text{mm} \\to \\times 10^{-3}$, $\\mu\\text{m} \\to \\times 10^{-6}$, $\\text{nm} \\to \\times 10^{-9}$, $\\text{\\AA} \\to \\times 10^{-10}$, $\\text{pm} \\to \\times 10^{-12}$.<br/>• Khi bấm góc nhiễu xạ <code>SHIFT → sin</code> ($\\arcsin$) hoặc góc Brewster <code>SHIFT → tan</code> ($\\arctan$), luôn kiểm tra chữ <b><code>D</code> (DEG)</b> trên màn hình Casio!'
  },
  {
    title: '5. Mẹo tỉ lệ — Không cần bấm hằng số',
    body: '• Stefan–Boltzmann: $R_T \\propto T^4$ ($T$ tăng $k$ lần $\\Rightarrow R_T$ tăng $k^4$ lần).<br/>• Giếng thế 1D: $E_n = n^2 E_1$. &nbsp; • Nguyên tử Bohr: $r_n = n^2 r_0$, $\\;E_n = -\\frac{13{,}6}{n^2}\\text{ eV}$.<br/>• Hấp thụ Bouguer–Lambert: ghép $k$ tấm giống nhau $\\Rightarrow$ cường độ còn $\\left(\\frac{I_1}{I_0}\\right)^k$.'
  }
];

const VL2_STUDY_GUIDES = [
  // 0..29 (30 câu gốc)
  {
    hint: 'Dùng $\\omega_0 = \\frac{1}{\\sqrt{LC}}$, nhớ đổi $\\text{mH} \\to 10^{-3}\\text{ H}$ và $\\mu\\text{F} \\to 10^{-6}\\text{ F}$.',
    concept: 'Mạch LC lý tưởng không có điện trở nên năng lượng điện trường và từ trường chuyển hóa qua lại liên tục với tần số góc riêng $\\omega_0 = 1/\\sqrt{LC}$.',
    casio: 'Bấm <code>1 ÷ √( 2 ×10ˣ (-)3 × 2 ×10ˣ (-)6 ) =</code> → ra ngay <code>15811.38</code> rad/s.'
  },
  {
    hint: 'Doppler: nguồn tiến lại gần người thu đứng yên $\\Rightarrow$ tần số tăng $\\Rightarrow$ mẫu lấy dấu trừ: $f\' = f\\frac{v}{v - v_s}$.',
    concept: 'Khi nguồn âm chạy lại gần, các mặt sóng phía trước bị "nén" lại gần nhau hơn → bước sóng giảm → tần số nghe được cao hơn (tiếng còi xe cứu thương đang lao tới nghe the thé hơn).',
    casio: 'Bấm <code>500 × ( 340 ÷ (340 - 34) ) =</code> → <code>555.555...</code> Hz.'
  },
  {
    hint: 'Viết PT vi phân mạch RLC: $Lq\'\' + Rq\' + \\frac{1}{C}q = 0$, chia 2 vế cho $L$ rồi đồng nhất với $q\'\' + 2\\beta q\' + \\omega_0^2 q = 0$.',
    concept: 'Điện trở $R$ tỏa nhiệt Jun–Lenz làm tiêu hao năng lượng dao động; $R$ càng lớn thì $\\beta = R/(2L)$ càng lớn → dao động tắt càng nhanh.'
  },
  {
    hint: 'Ánh sáng đi qua bản thủy tinh chiết suất $n > 1$ bị "chậm" lại nên quang lộ tăng thêm $(n-1)e$.',
    concept: 'Vân trung tâm là nơi 2 tia có quang lộ bằng nhau. Khi chắn bản mỏng trước $S_1$, nhánh $S_1$ bị dài quang lộ thêm $(n-1)e$ nên để bù lại, điểm gặp nhau phải dịch về phía gần $S_1$ hơn.'
  },
  {
    hint: 'Xét thứ tự chiết suất $1 < n_1 < n_2$: cả 2 mặt phản xạ đều từ môi trường chiết quang kém sang chiết quang hơn nên mất pha $\\pi$ ở cả 2 tia (triệt tiêu nhau).',
    concept: 'Vì cả hai mặt đều có bước nhảy pha $\\pi$, hiệu quang lộ chỉ còn $2n_1 d$. Để 2 tia phản xạ triệt tiêu nhau (khử phản xạ), cần $2n_1 d = \\frac{\\lambda}{2} \\Rightarrow d_{\\min} = \\frac{\\lambda}{4n_1}$.',
    casio: 'Bấm <code>0.6 ÷ (4 × 1.25) =</code> → <code>0.12</code> μm (giữ nguyên đơn vị μm khỏi cần đổi $10^{-6}$!).'
  },
  {
    hint: 'Tại tâm tiếp xúc $d = 0$, vẫn còn đại lượng $+\\frac{\\lambda}{2}$ do phản xạ trên bản thủy tinh phẳng phía dưới.',
    concept: 'Tia phản xạ ở mặt trên khe không khí không đổi pha, còn tia phản xạ ở mặt dưới (từ không khí gặp thủy tinh $n > 1$) bị đảo pha $\\pi$ (tức cộng thêm $\\lambda/2$). Nên ngay tại $d = 0$, 2 tia ngược pha nhau hoàn toàn → tâm đen.'
  },
  {
    hint: 'Cẩn thận đừng nhầm giữa <b>1 khe hẹp</b> ($b\\sin\\varphi = k\\lambda$ là cực TIỂU) với <b>cách tử</b> ($d\\sin\\varphi = k\\lambda$ là cực ĐẠI).',
    concept: 'Với 1 khe bề rộng $b$, khi hiệu quang lộ 2 mép khe bằng $k\\lambda$, ta chia khe thành $2k$ dải hẹp kế tiếp nhau; từng cặp dải lệch nhau $\\lambda/2$ nên triệt tiêu nhau hoàn toàn → cực tiểu tối.'
  },
  {
    hint: 'Điều kiện cực đại chính của cách tử là $d\\sin\\varphi = k\\lambda$. Vì $\\sin\\varphi \\le 1$ nên $k \\le d/\\lambda$.',
    concept: 'Góc nhiễu xạ không thể vượt quá $90^\\circ$ ($\\sin\\varphi \\le 1$), nên chỉ lấy phần nguyên dưới $\\lfloor d/\\lambda \\rfloor$ làm bậc cực đại lớn nhất.',
    casio: 'Cùng đơn vị μm nên chia thẳng: <code>2 ÷ 0.55 = 3.636</code> → lấy phần nguyên <code>3</code>.'
  },
  {
    hint: 'Hai tia phản xạ trên 2 lớp nguyên tử song song cách nhau $d$: tia dưới đi sâu thêm 2 đoạn, mỗi đoạn dài $d\\sin\\theta$.',
    concept: 'Tổng hiệu đường đi của tia dưới so với tia trên là $d\\sin\\theta + d\\sin\\theta = 2d\\sin\\theta$. Để tăng cường nhau (cực đại nhiễu xạ) thì $2d\\sin\\theta = k\\lambda$.'
  },
  {
    hint: 'So sánh ánh sáng tím và đỏ: $\\lambda_{\\text{tím}} < \\lambda_{\\text{đỏ}}$ nhưng $n_{\\text{tím}} > n_{\\text{đỏ}}$.',
    concept: 'Trong môi trường trong suốt (tán sắc thường), bước sóng tăng thì chiết suất giảm → đạo hàm $D = dn/d\\lambda$ mang dấu âm ($D < 0$).'
  },
  {
    hint: 'Độ giảm cường độ $dI$ tỉ lệ với cường độ hiện có $I$ và bề dày $dx$: $dI = -\\alpha I\\,dx$.',
    concept: 'Tích phân phương trình vi phân $dI/I = -\\alpha\\,dx$ ra ngay quy luật suy giảm hàm mũ $I = I_0 e^{-\\alpha d}$ — càng đi sâu, cường độ giảm càng nhanh theo cấp số nhân.'
  },
  {
    hint: 'Tán sắc thường nằm ở vùng trong suốt ($D < 0$), còn tán sắc dị thường ngược lại ($D > 0$).',
    concept: 'Khi tần số ánh sáng gần tần số dao động riêng của electron trong môi trường, xảy ra cộng hưởng hấp thụ mạnh khiến đường cong $n(\\lambda)$ bị đảo chiều đi lên ($dn/d\\lambda > 0$).'
  },
  {
    hint: 'Bẫy kinh điển: ánh sáng ban đầu là <b>ánh sáng tự nhiên</b>! Qua bản phân cực 1 đã mất sẵn 1/2 cường độ trước khi áp Malus ở bản 2.',
    concept: 'Ánh sáng tự nhiên dao động đều theo mọi phương, trung bình của $\\cos^2\\theta$ bằng $1/2$ nên qua bản 1 còn $I_1 = I_0/2$. Sang bản 2 mới nhân thêm $\\cos^2 60^\\circ$.',
    casio: 'Để chế độ <b>D (DEG)</b>: bấm <code>0.5 × (cos(60))² =</code> → <code>1/8</code>.'
  },
  {
    hint: 'Áp dụng định luật Brewster: $\\tan i_B = n_2 / n_1$.',
    concept: 'Tại góc Brewster, thành phần điện trường $\\vec{E}$ nằm trong mặt phẳng tới không phản xạ được nữa, nên tia phản xạ chỉ còn dao động vuông góc mặt phẳng tới (phân cực thẳng hoàn toàn).',
    casio: 'Để chế độ <b>D (DEG)</b>: bấm <code>SHIFT → tan ( √3 ) =</code> → <code>60°</code>.'
  },
  {
    hint: 'Kết hợp định luật khúc xạ $\\frac{\\sin i_B}{\\sin r} = \\frac{n_2}{n_1}$ với định luật Brewster $\\tan i_B = \\frac{n_2}{n_1}$.',
    concept: 'Từ $\\frac{\\sin i_B}{\\cos i_B} = \\frac{\\sin i_B}{\\sin r} \\Rightarrow \\cos i_B = \\sin r \\Rightarrow i_B + r = 90^\\circ$, nghĩa là tia phản xạ và tia khúc xạ vuông góc nhau.'
  },
  {
    hint: 'Thanh chuyển động luôn bị <b>co ngắn</b> lại: $l = l_0\\sqrt{1 - v^2/c^2}$.',
    concept: 'Trong thuyết tương đối hẹp, chiều dài riêng $l_0$ (đo khi vật đứng yên) luôn là chiều dài lớn nhất; chuyển động càng nhanh thì thanh càng ngắn lại theo phương chuyển động.',
    casio: 'Nhớ bộ số Pitago: $v = 0{,}6c \\Rightarrow \\sqrt{1-0{,}6^2} = 0{,}8$. Nhẩm ngay <code>2 × 0.8 = 1.6 m</code>!'
  },
  {
    hint: 'Tuyệt đối không dùng $\\frac{1}{2}m_0 v^2$! Phải dùng $W_d = (\\gamma - 1)m_0 c^2$ với $\\gamma = \\frac{1}{\\sqrt{1 - v^2/c^2}}$.',
    concept: 'Năng lượng toàn phần $E = \\gamma m_0 c^2$ gồm năng lượng nghỉ $E_0 = m_0 c^2$ cộng động năng $W_d$. Trừ đi là ra $W_d = (\\gamma - 1)m_0 c^2$.',
    casio: 'Bộ số Pitago: $v = 0{,}8c \\Rightarrow \\sqrt{1 - 0{,}8^2} = 0{,}6 \\Rightarrow \\gamma = 1/0{,}6 = 5/3 \\Rightarrow \\gamma - 1 = 2/3$.'
  },
  {
    hint: 'Lấy bình phương $E = \\gamma m_0 c^2$ trừ cho $(pc)^2 = (\\gamma m_0 v c)^2$.',
    concept: 'Đại lượng $E^2 - p^2 c^2 = m_0^2 c^4$ là bất biến Lorentz (giống nhau trong mọi hệ quy chiếu). Với photon ($m_0 = 0$) suy ra ngay $E = pc$.'
  },
  {
    hint: 'Định luật Stefan–Boltzmann: $R_T = \\sigma T^4$. Chú ý số mũ là <b>4</b>!',
    concept: 'Năng lượng bức xạ của vật đen tăng cực nhanh theo nhiệt độ tuyệt đối (lũy thừa bậc 4).',
    casio: 'Mẹo tỉ lệ: $T$ tăng $2$ lần → bấm <code>2 xʸ 4 = 16</code> lần (khỏi cần biết $\\sigma$ hay $T$ bằng bao nhiêu!).'
  },
  {
    hint: 'Công thức Compton: $\\Delta\\lambda = \\lambda_C(1 - \\cos\\theta)$ với $\\theta = 90^\\circ$.',
    concept: 'Photon va chạm đàn hồi với electron truyền một phần năng lượng cho electron nên năng lượng photon giảm → bước sóng tăng thêm $\\Delta\\lambda$.',
    casio: 'Nhẩm nhanh: $\\cos 90^\\circ = 0 \\Rightarrow \\Delta\\lambda = \\lambda_C(1 - 0) = \\lambda_C$.'
  },
  {
    hint: 'Áp dụng công thức Einstein: $\\varepsilon = A + eU_h$. Vì $\\varepsilon, A$ đã ở đơn vị $\\text{eV}$ nên $U_h$ ra thẳng đơn vị $\\text{V}$!',
    concept: 'Hiệu điện thế hãm $U_h$ tạo lực điện cản vừa đủ chặn được các quang electron có động năng lớn nhất $W_{d\\max} = \\varepsilon - A$.',
    casio: 'Mẹo đơn vị eV: $U_h(\\text{V}) = \\varepsilon(\\text{eV}) - A(\\text{eV}) = 3{,}5 - 2{,}0 = 1{,}5\\text{ V}$ (khỏi nhân $1{,}6\\times 10^{-19}$!).'
  },
  {
    hint: 'Dùng công thức bước sóng de Broglie: $\\lambda = \\frac{h}{p} = \\frac{h}{mv}$.',
    concept: 'Hạt chuyển động càng nhanh (động lượng $p$ càng lớn) thì bước sóng vật chất de Broglie càng ngắn (tính chất sóng càng khó quan sát).'
  },
  {
    hint: 'Năng lượng hạt trong giếng thế 1D vô hạn: $E_n = \\frac{n^2 h^2}{8ma^2} \\propto n^2$.',
    concept: 'Do sóng dừng trong giếng phải có nút ở 2 thành giếng ($a = n\\frac{\\lambda}{2}$), động lượng tỉ lệ $n$ nên động năng $p^2/(2m)$ tỉ lệ với $n^2$.',
    casio: 'Mẹo tỉ lệ: $E_2 / E_1 = 2^2 / 1^2 = 4$ (nhẩm 1 giây!).'
  },
  {
    hint: 'Hàm sóng $\\psi(x,t)$ tự nó là số phức không đo trực tiếp được; chỉ có $|\\psi|^2$ mới mang ý nghĩa vật lý.',
    concept: 'Theo cách giải thích thống kê của Max Born, $|\\psi(x,t)|^2$ là mật độ xác suất (xác suất trên một đơn vị chiều dài) tìm thấy hạt tại vị trí $x$ ở thời điểm $t$.'
  },
  {
    hint: 'Số electron tối đa của lớp vỏ có số lượng tử chính $n$ là $2n^2$.',
    concept: 'Với mỗi $n$ có $n^2$ orbital (ứng với $l, m_l$); theo nguyên lý Pauli mỗi orbital chứa tối đa 2 electron có spin ngược nhau ($m_s = \\pm 1/2$) → tổng $2n^2$.',
    casio: 'Nhẩm nhanh: $2 \\times 3^2 = 18$.'
  },
  {
    hint: 'Thay trực tiếp $E = E_F$ vào biểu thức $f(E) = \\frac{1}{e^{(E - E_F)/(k_B T)} + 1}$.',
    concept: 'Mức Fermi $E_F$ (ở $T > 0$) chính là mức năng lượng có xác suất bị electron chiếm giữ đúng bằng $50\\%$ ($0{,}5$).',
    casio: 'Khi $E = E_F$: số mũ bằng $0 \\Rightarrow e^0 = 1 \\Rightarrow 1/(1+1) = 0{,}5$.'
  },
  {
    hint: 'Chuyển về $m = 2$ là dãy nào? Năng lượng photon phát ra bằng $E_3 - E_2 = 13{,}6\\left(\\frac{1}{2^2} - \\frac{1}{3^2}\\right)$.',
    concept: 'Mẹo nhớ 3 dãy Hydro theo thứ tự từ trong ra ngoài: <b>L</b>yman ($m=1$, UV) – <b>B</b>almer ($m=2$, khả kiến) – <b>P</b>aschen ($m=3$, hồng ngoại) → "L–B–P = 1–2–3".',
    casio: 'Bấm <code>13.6 × ( 1÷4 - 1÷9 ) =</code> → <code>1.888... ≈ 1.89</code> eV.'
  },
  {
    hint: 'Phốt pho (nhóm V) có 5 electron hóa trị, Silic (nhóm IV) chỉ cần 4 electron để tạo liên kết cộng hóa trị.',
    concept: 'Mỗi nguyên tử P góp 4e liên kết với 4 nguyên tử Si xung quanh, còn thừa 1e rất dễ tách thành electron dẫn tự do (mang điện âm — Negative) → bán dẫn loại N.'
  },
  {
    hint: 'Khác với kim loại, bán dẫn thuần có rất ít hạt tải ở nhiệt độ thấp; nhiệt độ tăng sẽ phá vỡ liên kết cộng hóa trị.',
    concept: 'Nhiệt độ $T$ tăng cung cấp năng lượng để electron nhảy qua vùng cấm $E_g$ lên vùng dẫn, làm số cặp electron–lỗ trống tăng theo hàm mũ → độ dẫn điện $\\sigma$ tăng rất mạnh.'
  },
  {
    hint: 'Khả năng dẫn điện phụ thuộc vào việc electron có dễ nhảy từ vùng hóa trị lên vùng dẫn hay không (tức bề rộng vùng cấm $E_g$).',
    concept: 'Kim loại không có vùng cấm ($E_g = 0$) nên dẫn điện rất tốt; bán dẫn có $E_g \\sim 1\\text{ eV}$ nên dẫn điện khi có nhiệt/ánh sáng; điện môi có $E_g$ quá rộng ($>3\\text{–}5\\text{ eV}$) nên cách điện.'
  },

  // 30..69 (40 câu bổ sung)
  {
    hint: 'Bước 1 tìm bước sóng $\\lambda = v/f$; bước 2 dùng công thức độ lệch pha $\\Delta\\varphi = \\frac{2\\pi d}{\\lambda}$.',
    concept: 'Hai điểm cách nhau đúng 1 bước sóng $\\lambda$ thì dao động cùng pha (lệch $2\\pi$). Ở đây $d = 0{,}5\\text{ m} = \\lambda/4$ nên lệch nhau $1/4$ vòng tròn = $\\pi/2$.',
    casio: 'Bấm <code>2 × 0.5 ÷ (40 ÷ 20) = 0.5</code> → ghép thêm $\\pi$ thành $\\frac{\\pi}{2}$.'
  },
  {
    hint: 'Mạch tắt dần còn dao động được khi $\\omega_0 > \\beta \\Leftrightarrow \\frac{1}{\\sqrt{LC}} > \\frac{R}{2L} \\Leftrightarrow R < 2\\sqrt{\\frac{L}{C}}$.',
    concept: 'Nếu điện trở $R$ quá lớn ($R \\ge 2\\sqrt{L/C}$), năng lượng bị tiêu hao hết ngay trong nửa chu kỳ đầu, tụ phóng điện đơn điệu về 0 chứ không dao động qua lại được nữa.',
    casio: 'Bấm <code>2 × √( 0.1 ÷ 10 ×10ˣ (-)6 ) =</code> → <code>200</code> Ω.'
  },
  {
    hint: 'Vận tốc sóng điện từ trong môi trường: $v = \\frac{c}{\\sqrt{\\varepsilon\\mu}}$.',
    concept: 'Chiết suất tuyệt đối của môi trường đối với sóng điện từ chính là $n = \\sqrt{\\varepsilon\\mu}$. Vì $\\varepsilon = 4, \\mu = 1$ nên $n = 2$, ánh sáng chậm đi 2 lần so với chân không.',
    casio: 'Nhẩm nhanh: $\\sqrt{4\\times 1} = 2 \\Rightarrow 3\\times 10^8 / 2 = 1{,}5\\times 10^8$ m/s.'
  },
  {
    hint: 'Người thu chạy <b>ra xa</b> nguồn đứng yên $\\Rightarrow$ tần số giảm $\\Rightarrow$ tử lấy dấu trừ: $f\' = f\\frac{v - v_{\\text{thu}}}{v}$.',
    concept: 'Chạy ra xa nguồn làm tốc độ tương đối giữa sóng âm và tai người giảm đi thành $(v - v_{\\text{thu}})$, nên số mặt sóng đập vào tai mỗi giây giảm xuống.',
    casio: 'Bấm <code>680 × (340 - 17) ÷ 340 =</code> → <code>646</code> Hz.'
  },
  {
    hint: 'Tính khoảng vân $i = \\frac{\\lambda D}{l}$. Chú ý vị trí vân tối thứ $n$ là $(n - 0{,}5)i$ (vân tối thứ 1 là $0{,}5i$, thứ 2 là $1{,}5i$).',
    concept: 'Bẫy hay gặp: vân tối thứ 1 ứng với $k = 0$ ($x = 0{,}5i$), nên vân tối thứ 2 ứng với $k = 1$ ($x = 1{,}5i$), KHÔNG phải $2{,}5i$!',
    casio: 'Mẹo đơn vị nhanh cho khe Young: $\\lambda(\\mu\\text{m}) \\cdot D(\\text{m}) / l(\\text{mm})$ ra thẳng <b>mm</b>! Bấm <code>0.6 × 2 ÷ 1 × 1.5 = 1.8</code> mm.'
  },
  {
    hint: 'Công thức khoảng vân của nêm không khí (chiếu vuông góc, $n = 1$): $i = \\frac{\\lambda}{2\\alpha}$.',
    concept: 'Giữa 2 vân tối liên tiếp, bề dày khe không khí tăng thêm $\\Delta d = \\frac{\\lambda}{2}$. Vì góc nêm nhỏ nên $\\Delta d = i\\cdot\\alpha \\Rightarrow i = \\frac{\\lambda}{2\\alpha}$.',
    casio: 'Bấm <code>0.5 ×10ˣ (-)6 ÷ (2 × 10ˣ (-)4) = 2.5×10⁻³</code> m = <code>2.5</code> mm.'
  },
  {
    hint: 'Bán kính vân tối thứ $k$ của hệ vân tròn Newton trong không khí: $r_k = \\sqrt{k\\lambda R}$.',
    concept: 'Nhờ hình học đường tròn tiếp xúc mặt phẳng: bề dày khe không khí ở bán kính $r$ là $d \\approx \\frac{r^2}{2R}$. Thay vào điều kiện vân tối $2d = k\\lambda$ ra ngay $r_k = \\sqrt{k\\lambda R}$.',
    casio: 'Bấm <code>√( 4 × 0.6 ×10ˣ (-)6 × 15 ) = 6×10⁻³</code> m = <code>6</code> mm.'
  },
  {
    hint: 'Trong giao thoa kế Michelson, tia sáng đi và về qua đoạn dịch chuyển gương $\\Delta d$ nên quang lộ đổi $2\\Delta d = m\\lambda$.',
    concept: 'Mỗi khi gương dịch đi một đoạn $\\lambda/2$, quang lộ thay đổi đúng $1\\lambda$ nên hệ vân dịch đúng 1 khoảng vân qua dấu chữ thập.',
    casio: 'Giữ nguyên đơn vị μm: bấm <code>100 × 0.6 ÷ 2 = 30</code> μm.'
  },
  {
    hint: 'Cực tiểu thứ nhất của 1 khe hẹp ứng với $k = 1$: $b\\sin\\varphi_1 = 1\\cdot\\lambda$.',
    concept: 'Đề chỉ hỏi $\\sin\\varphi_1$ (không hỏi góc $\\varphi_1$), nên chỉ cần lấy $\\lambda / b$ cùng đơn vị $\\mu\\text{m}$ là xong.',
    casio: 'Cùng đơn vị μm: bấm <code>0.5 ÷ 20 = 0.025</code>.'
  },
  {
    hint: 'Bước 1: $d = \\frac{1\\text{ mm}}{500} = 2\\,\\mu\\text{m}$. Bước 2: $k_{\\max} = \\lfloor d/\\lambda \\rfloor$. Bước 3: Tổng số cực đại chính là $2k_{\\max} + 1$.',
    concept: 'Đừng quên nhân 2 (vì có cả cực đại $+k$ và $-k$ hai bên) và cộng thêm $1$ (cực đại giữa bậc $k = 0$)!',
    casio: 'Bấm <code>(1000 ÷ 500) ÷ 0.6 = 3.33</code> → $k_{\\max} = 3 \\Rightarrow 2(3)+1 = 7$.'
  },
  {
    hint: 'Dùng công thức Bragg: $2d\\sin\\theta = k\\lambda$ với $k = 1, \\theta = 30^\\circ$.',
    concept: 'Nhớ góc $\\theta$ trong Bragg là <b>góc trượt</b> (hợp bởi tia tới và mặt phẳng mạng tinh thể), không phải góc tới hợp với pháp tuyến.',
    casio: 'Để <b>D (DEG)</b>: bấm <code>2 × 0.2 × sin(30) = 0.2</code> nm (giữ nguyên nm).'
  },
  {
    hint: 'Nhìn công thức $\\sin\\varphi_1 = \\frac{\\lambda}{b}$: $b$ nằm ở mẫu số!',
    concept: 'Khe càng hẹp thì ánh sáng càng bị "loe rộng" ra mạnh hơn (hiện tượng nhiễu xạ càng rõ rệt), nên cực đại giữa càng rộng ra.'
  },
  {
    hint: 'Góc lệch qua lăng kính tỉ lệ thuận với $(n - 1)$: chiết suất càng lớn thì tia sáng bị bẻ cong về phía đáy lăng kính càng nhiều.',
    concept: 'Mẹo nhớ cầu vồng qua lăng kính: "Đỏ trên – Tím dưới" → tia đỏ lệch ít nhất ($n$ nhỏ nhất), tia tím lệch nhiều nhất ($n$ lớn nhất).'
  },
  {
    hint: 'Thay $I = I_0 e^{-1}$ vào định luật Bouguer–Lambert $I = I_0 e^{-\\alpha d}$.',
    concept: 'Độ sâu $d = 1/\\alpha$ gọi là độ sâu xuyên thấu — đi qua bề dày này cường độ sáng giảm đi $e \\approx 2{,}718$ lần.',
    casio: 'Đồng nhất số mũ: $\\alpha d = 1 \\Rightarrow \\alpha = 1/2 = 0{,}5\\text{ cm}^{-1}$.'
  },
  {
    hint: 'Thay đúng thứ tự $n_2 - n_1$ ở tử và $\\lambda_2 - \\lambda_1$ ở mẫu — chú ý dấu âm!',
    concept: 'Tán sắc thường luôn cho độ tán sắc $D < 0$ vì khi bước sóng giảm (đỏ → tím) thì chiết suất tăng.',
    casio: 'Bấm <code>(1.53 - 1.51) ÷ (0.45 - 0.65) = -0.1</code> μm⁻¹.'
  },
  {
    hint: 'Bề dày tăng gấp đôi: $e^{-\\alpha(2d)} = (e^{-\\alpha d})^2$. KHÔNG phải lấy $50\\% - 50\\% = 0\\%$!',
    concept: 'Tấm thứ nhất giữ lại $50\\%$ ánh sáng; tấm thứ hai lại giữ lại $50\\%$ của phần ánh sáng đi tới nó, tức $50\\% \\times 50\\% = 25\\%$.',
    casio: 'Bấm <code>0.5² = 0.25</code> (tức 25%).'
  },
  {
    hint: 'Đọc kỹ đề: đây là <b>ánh sáng đã phân cực thẳng</b> (KHÔNG phải tự nhiên), nên áp thẳng $I = I_0\\cos^2\\alpha$, không chia 2!',
    concept: 'Phân biệt cực kỹ 2 chữ "tự nhiên" (chia 2 trước) vs "phân cực thẳng" (nhân thẳng $\\cos^2\\alpha$).',
    casio: 'Để <b>D (DEG)</b>: bấm <code>(cos(30))² = 3/4</code>.'
  },
  {
    hint: 'Tách thành 3 chặng liên tiếp: $I_0 \\xrightarrow{P_1} \\frac{I_0}{2} \\xrightarrow{P_3\\,(45^\\circ)} \\times\\cos^2 45^\\circ \\xrightarrow{P_2\\,(45^\\circ)} \\times\\cos^2 45^\\circ$.',
    concept: 'Điều thú vị của phân cực: 2 kính vuông góc chặn sáng 100% ($I = 0$), nhưng chèn thêm kính thứ 3 ở giữa nghiêng $45^\\circ$ thì ánh sáng lại lọt qua được $I_0/8$!',
    casio: 'Bấm <code>0.5 × (cos(45))² × (cos(45))² = 1/8</code>.'
  },
  {
    hint: 'Sóng dọc dao động dọc theo phương truyền (đối xứng tròn quanh tia truyền) nên không thể lọc theo 1 phương vuông góc.',
    concept: 'Phân cực là hiện tượng lọc dao động theo một phương xác định vuông góc tia truyền → bằng chứng trực tiếp nhất chứng minh ánh sáng là sóng ngang.'
  },
  {
    hint: 'Công thức Brewster: $\\tan i_B = n_2 / n_1 = 1{,}33$.',
    concept: 'Ánh sáng mặt trời phản xạ trên mặt nước hồ bị phân cực ngang mạnh nhất quanh góc $53^\\circ$ — đó là lý do kính râm phân cực (Polaroid) chặn chói mặt nước cực tốt!',
    casio: 'Để <b>D (DEG)</b>: bấm <code>SHIFT → tan ( 1.33 ) = 53.06° ≈ 53.1°</code>.'
  },
  {
    hint: 'Thời gian sống đo trong phòng thí nghiệm luôn <b>giãn dài ra</b> so với thời gian sống riêng: $\\Delta t = \\gamma\\,\\Delta t_0$.',
    concept: 'Đây là lý do các hạt muon sinh ra trên tầng khí quyển cao vẫn kịp bay tới mặt đất trước khi phân rã: đồng hồ của hạt chạy chậm lại theo góc nhìn người trên Trái Đất.',
    casio: 'Bộ số Pitago $0{,}6c \\Rightarrow \\gamma = 1{,}25$: bấm <code>1.25 × 2.2 = 2.75</code> μs.'
  },
  {
    hint: '$m = \\gamma m_0 = 2m_0 \\Rightarrow \\gamma = 2 \\Rightarrow \\sqrt{1 - v^2/c^2} = 0{,}5$.',
    concept: 'Mốc $v = 0{,}866c$ ($\\gamma = 2$) là mốc cực hay ra trắc nghiệm vì vừa làm $m = 2m_0$, vừa làm $l = l_0/2$, vừa làm $\\Delta t = 2\\Delta t_0$ và $W_d = E_0$!',
    casio: 'Bấm <code>√( 1 - 1÷2² ) = √3/2 ≈ 0.866</code> (nhân thêm $c$).'
  },
  {
    hint: 'KHÔNG cộng cổ điển $0{,}6c + 0{,}6c = 1{,}2c$ (vượt quá $c$ là sai)! Dùng công thức cộng vận tốc Einstein: $v = \\frac{v_1 + v_2}{1 + v_1 v_2 / c^2}$.',
    concept: 'Công thức cộng vận tốc tương đối tính luôn đảm bảo không có vận tốc tương đối nào vượt quá vận tốc ánh sáng $c$.',
    casio: 'Bấm <code>(0.6 + 0.6) ÷ (1 + 0.6 × 0.6) = 0.8823...</code> (nhân $c$).'
  },
  {
    hint: 'Dùng $W_d = (\\gamma - 1)m_e c^2$. Khi $W_d = m_e c^2$ thì $\\gamma - 1$ bằng mấy?',
    concept: 'Động năng bằng đúng năng lượng nghỉ nghĩa là năng lượng toàn phần $E = E_0 + W_d = 2E_0 = \\gamma E_0 \\Rightarrow \\gamma = 2$.',
    casio: 'Nhẩm 1 giây: $\\gamma - 1 = 1 \\Rightarrow \\gamma = 2$ (không cần bấm $0{,}511$).'
  },
  {
    hint: 'Định luật dịch chuyển Wien: $\\lambda_m = b / T$ (chú ý $T$ đã ở đơn vị Kelvin).',
    concept: 'Vật càng nóng thì đỉnh phổ bức xạ càng dịch về phía bước sóng ngắn hơn (từ hồng ngoại → đỏ → vàng → trắng xanh).',
    casio: 'Nhìn số rất đẹp: $2{,}898\\times 10^{-3} / 2898 = 10^{-6}\\text{ m} = 1\\,\\mu\\text{m}$ (nhẩm 2 giây!).'
  },
  {
    hint: 'Xét $\\Delta\\lambda = \\lambda_C(1 - \\cos\\theta)$: muốn lớn nhất thì $\\cos\\theta$ phải nhỏ nhất (bằng $-1$).',
    concept: 'Tán xạ ngược hoàn toàn ($\\theta = 180^\\circ$, photon bật thẳng ngược lại) làm photon mất nhiều năng lượng nhất → bước sóng tăng tối đa $2\\lambda_C$.',
    casio: 'Nhẩm nhanh: $\\cos 180^\\circ = -1 \\Rightarrow 1 - (-1) = 2 \\Rightarrow \\Delta\\lambda_{\\max} = 2\\lambda_C$.'
  },
  {
    hint: 'Giới hạn đỏ $\\lambda_0 = \\frac{hc}{A}$. Dùng mẹo $hc \\approx 1240\\text{ eV}\\cdot\\text{nm}$ để chia thẳng!',
    concept: 'Bước sóng $\\lambda_0$ là bước sóng dài nhất còn đủ năng lượng bứt electron khỏi kim loại; chiếu $\\lambda > \\lambda_0$ thì mạnh mấy cũng không xảy ra quang điện.',
    casio: 'Bấm <code>1240 ÷ 3.1 = 400</code> nm = <code>0.40</code> μm (chỉ mất 2 giây!).'
  },
  {
    hint: 'Tăng cường độ sáng nghĩa là tăng <b>số lượng photon</b> tới trong 1 giây, chứ không làm tăng năng lượng từng photon ($hc/\\lambda$).',
    concept: 'Mỗi photon chỉ tương tác với 1 electron. Tăng cường độ → nhiều electron bật ra hơn ($I_{bh}$ tăng), nhưng năng lượng cực đại của từng electron ($W_{d\\max}, U_h$) vẫn giữ nguyên.'
  },
  {
    hint: 'Thay vì bấm $\\frac{h}{\\sqrt{2m_e e U}}$ rất dài, dùng công thức rút gọn cho electron: $\\lambda(\\text{nm}) \\approx \\frac{1{,}226}{\\sqrt{U}}$.',
    concept: 'Khi electron đi qua hiệu điện thế $U$, động năng của nó là $W_d = eU$, động lượng $p = \\sqrt{2m_e eU}$. Với $U = 100\\text{ V}$, $\\lambda \\approx 1{,}23\\text{ \\AA}$ cỡ khoảng cách nguyên tử nên gây nhiễu xạ tinh thể rất rõ.',
    casio: 'Bấm <code>1.226 ÷ √(100) = 0.1226 ≈ 0.123</code> nm (khỏi bấm $h, m_e, e$!).'
  },
  {
    hint: 'Mật độ xác suất tỉ lệ với $\\sin^2(\\pi x / a)$. Hàm $\\sin^2$ đạt cực đại bằng $1$ tại góc $\\pi/2$.',
    concept: 'Ở trạng thái cơ bản ($n = 1$), hàm sóng có đúng 1 bụng sóng nằm ở chính giữa giếng $x = a/2$ và bằng 0 ở hai thành giếng $x = 0, a$.'
  },
  {
    hint: 'Tích hai độ bất định $\\Delta x \\cdot \\Delta p_x$ luôn bị chặn dưới bởi hằng số $\\hbar/2$.',
    concept: 'Đây là bản chất lượng tử (không phải do dụng cụ đo kém): ép hạt vào vùng không gian $\\Delta x$ càng hẹp thì động lượng của nó càng dao động mạnh ($\\Delta p_x$ càng lớn).'
  },
  {
    hint: 'Dùng quy tắc tỉ lệ $E_n = n^2 E_1$. Chú ý: trạng thái cơ bản là $n = 1$, kích thích thứ nhất là $n = 2$, kích thích thứ hai là $n = 3$!',
    concept: 'Bẫy đọc đề rất hay gặp: "trạng thái kích thích thứ $k$" ứng với số lượng tử $n = k + 1$ (nên kích thích thứ hai là $n = 3$, không phải $n = 2$).',
    casio: 'Nhẩm nhanh: $3^2 \\times 2 = 18\\text{ eV}$.'
  },
  {
    hint: 'Công thức bán kính quỹ đạo dừng Bohr: $r_n = n^2 r_0$.',
    concept: 'Bán kính quỹ đạo trong nguyên tử Hydro tăng theo bình phương số lượng tử chính ($r_0, 4r_0, 9r_0, 16r_0\\dots$).',
    casio: 'Bấm <code>4 × 0.53 = 2.12</code> Å.'
  },
  {
    hint: 'Ion hóa là tách hẳn electron ra khỏi nguyên tử (đưa từ mức $n$ lên $n = \\infty$ có $E_\\infty = 0$).',
    concept: 'Vì electron ở $n = 2$ đang có năng lượng âm $-3{,}4\\text{ eV}$, chỉ cần cung cấp thêm đúng $+3{,}4\\text{ eV}$ là tổng năng lượng bằng $0$ → electron thoát tự do.'
  },
  {
    hint: 'Mỗi phân lớp $l$ có $(2l + 1)$ giá trị $m_l$ (orbital), mỗi orbital chứa tối đa 2 electron.',
    concept: 'Nhớ nhanh sức chứa các phân lớp $s, p, d, f$ ($l = 0,1,2,3$): $2, 6, 10, 14$ (cứ tăng thêm 4 electron mỗi phân lớp).'
  },
  {
    hint: 'Xét giới hạn $T \\to 0^+$ của số mũ $\\frac{E - E_F}{k_B T}$: nếu $E < E_F$ thì mũ $\\to -\\infty$ ($e^{-\\infty} = 0$); nếu $E > E_F$ thì mũ $\\to +\\infty$ ($e^{+\\infty} = \\infty$).',
    concept: 'Ở $0\\text{ K}$ không có kích thích nhiệt, các electron xếp chặt từ mức năng lượng thấp nhất lên đến đúng mức Fermi $E_F$ rồi dừng hẳn (hàm bậc thang).'
  },
  {
    hint: 'Bo (nhóm III) chỉ có 3 electron hóa trị, thiếu 1 electron để đủ 4 liên kết với Silic (nhóm IV).',
    concept: 'Chỗ thiếu electron tạo thành lỗ trống mang điện dương (Positive) dễ nhận electron từ xung quanh (acceptor) → bán dẫn loại P.'
  },
  {
    hint: 'Tách riêng 2 cơ chế: kim loại đã có sẵn cực nhiều electron tự do nên $T$ tăng chỉ làm tăng va chạm; bán dẫn thuần thì $T$ tăng sinh thêm cực nhiều hạt tải mới.',
    concept: 'Hệ số nhiệt điện trở của kim loại là dương ($T\\uparrow \\Rightarrow \\rho\\uparrow$), còn của bán dẫn thuần là âm ($T\\uparrow \\Rightarrow \\rho\\downarrow$ mạnh) — dùng làm cảm biến nhiệt điện trở NTC.'
  },
  {
    hint: 'Bán dẫn loại N bỏ qua lỗ trống $\\Rightarrow \\sigma \\approx n e \\mu_e$ với $e = 1{,}6\\times 10^{-19}\\text{ C}$.',
    concept: 'Độ dẫn điện tỉ lệ thuận với cả mật độ hạt tải $n$ và độ linh động $\\mu_e$ (tốc độ trôi trung bình dưới điện trường đơn vị).',
    casio: 'Bấm <code>1 ×10ˣ 22 × 1.6 ×10ˣ (-)19 × 0.1 = 160</code> S/m.'
  },
  {
    hint: 'Trong bán dẫn tinh khiết (chưa pha tạp), hạt tải chỉ sinh ra do kích thích nhiệt tạo thành từng cặp.',
    concept: 'Cứ 1 electron bứt khỏi liên kết nhảy lên vùng dẫn thì để lại đúng 1 lỗ trống ở vùng hóa trị, nên trong bán dẫn thuần luôn có $n = p = n_i$.'
  }
];

// Gắn trực tiếp hint / concept / casio vào mảng VL2_MCQ
if (typeof VL2_MCQ !== 'undefined') {
  VL2_MCQ.forEach((item, idx) => {
    const g = VL2_STUDY_GUIDES[idx];
    if (g) {
      item.hint = g.hint;
      item.concept = g.concept;
      if (g.casio) item.casio = g.casio;
    }
  });
}
