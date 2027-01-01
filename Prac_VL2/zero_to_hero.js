// Prac_VL2 — Lộ trình "Học từ số 0" (10 Chương: Hiểu nôm na → Công thức sống còn → Làm thử ngay 2 câu)

const VL2_ZERO_LESSONS = [
  {
    ch: 1,
    title: 'Chương 1: Dao động & Sóng',
    tagline: 'Tưởng tượng: Con lắc đung đưa, xe cứu thương hú còi & sóng Wi-Fi',
    story: 'Dao động là chuyển động lặp đi lặp lại quanh vị trí cân bằng (như xích đu). Nếu có lực cản (ma sát hoặc điện trở $R$), nó yếu dần rồi dừng — gọi là <strong>tắt dần</strong>. Khi dao động lan truyền trong không gian ta có <strong>sóng</strong>. Còn <strong>hiệu ứng Doppler</strong> chính là hiện tượng tiếng còi xe cứu thương lúc lao tới bạn nghe <em>the thé (tần số cao)</em>, lúc đi qua rồi nghe <em>trầm xuống (tần số thấp)</em>.',
    mustKnow: [
      { f: '$$\\omega_0 = \\frac{1}{\\sqrt{LC}}, \\quad \\beta = \\frac{R}{2L}, \\quad \\text{Còn dao động: } R < 2\\sqrt{\\frac{L}{C}}$$', note: '$L$ (Henry), $C$ (Fara), $R$ (Ohm). $R$ càng lớn thì tắt càng nhanh.' },
      { f: '$$\\text{Doppler: } f\' = f\\,\\frac{v \\pm v_{\\text{thu}}}{v \\mp v_{\\text{phát}}}$$', note: 'Thần chú: <b>Lại gần → tần số TĂNG</b> (tử $+$, mẫu $-$); <b>Ra xa → tần số GIẢM</b> (tử $-$, mẫu $+$).' },
      { f: '$$\\lambda = \\frac{v}{f}, \\quad \\Delta\\varphi = \\frac{2\\pi d}{\\lambda}, \\quad v_{\\text{sóng ĐT}} = \\frac{c}{\\sqrt{\\varepsilon\\mu}}$$', note: '$c = 3\\times 10^8\\text{ m/s}$ là vận tốc ánh sáng trong chân không.' }
    ],
    mantra: 'Nhớ 1 câu: "Lại gần thì TĂNG (tử cộng, mẫu trừ) — Mạch LC có $\\omega_0 = 1/\\sqrt{LC}$ — Tắt dần có $\\beta = R/(2L)$."',
    practiceIds: [2, 1]
  },
  {
    ch: 2,
    title: 'Chương 2: Giao thoa ánh sáng',
    tagline: 'Tưởng tượng: 2 viên sỏi ném xuống mặt hồ tạo vân sáng – tối xen kẽ',
    story: 'Khi 2 tia sáng từ cùng 1 nguồn gặp nhau, nếu chúng <strong>cùng pha</strong> thì cộng hưởng thành <strong>vân sáng</strong>, nếu <strong>ngược pha</strong> thì triệt tiêu thành <strong>vân tối</strong>. Trong <strong>thí nghiệm khe Young</strong>, các vân cách đều nhau 1 đoạn gọi là khoảng vân $i$. Còn với <strong>bản mỏng / nêm không khí / vân tròn Newton</strong>, tia phản xạ vào mặt thủy tinh bị đảo pha $\\pi$ (mất nửa bước sóng $\\lambda/2$) nên ngay tâm tiếp xúc của vân Newton là <strong>tâm tối (đen)</strong>.',
    mustKnow: [
      { f: '$$\\text{Khe Young: } i = \\frac{\\lambda D}{l}, \\quad x_{\\text{sáng}} = ki, \\quad x_{\\text{tối}} = \\left(k + \\frac{1}{2}\\right)i$$', note: '$\\lambda$: bước sóng ($\\mu\\text{m}$), $D$: khoảng cách đến màn ($\\text{m}$), $l$: khoảng cách 2 khe ($\\text{mm}$) → bấm $\\lambda D / l$ ra thẳng <b>mm</b>!' },
      { f: '$$\\text{Bản mỏng chắn 1 khe: } \\Delta x = \\frac{(n-1)eD}{l}; \\quad \\text{Khử phản xạ: } d_{\\min} = \\frac{\\lambda}{4n_1}$$', note: 'Chắn bản mỏng trước khe nào thì hệ vân dịch <b>về phía khe đó</b>.' },
      { f: '$$\\text{Nêm: } i = \\frac{\\lambda}{2\\alpha}; \\quad \\text{Newton (tối): } r_k = \\sqrt{k\\lambda R}; \\quad \\text{Michelson: } \\Delta d = m\\frac{\\lambda}{2}$$', note: 'Vân tối thứ 1 ứng với $k = 0$ ($0{,}5i$); vân tối thứ 2 ứng với $k = 1$ ($1{,}5i$).' }
    ],
    mantra: 'Nhớ 1 câu: "Young có $i = \\lambda D / l$ — Newton phản xạ TÂM TỐI, bán kính tối $r_k = \\sqrt{k\\lambda R}$ — Khử phản xạ chia $4n$."',
    practiceIds: [5, 34]
  },
  {
    ch: 3,
    title: 'Chương 3: Nhiễu xạ ánh sáng',
    tagline: 'Tưởng tượng: Ánh sáng đi qua khe cửa siêu hẹp bị loe rộng ra hai bên',
    story: 'Ánh sáng không chỉ đi thẳng tuyệt đối — khi đi qua khe nhỏ cỡ bước sóng $\\lambda$, nó bị <strong>uốn cong (loe rộng)</strong> gọi là nhiễu xạ. Khe càng hẹp thì ánh sáng loe càng rộng! Nếu ghép hàng nghìn khe hẹp sát nhau ta có <strong>cách tử nhiễu xạ</strong> (như mặt đĩa CD ánh cầu vồng). Còn chiếu tia X vào mạng tinh thể thì dùng <strong>công thức Bragg</strong>.',
    mustKnow: [
      { f: '$$\\text{1 khe hẹp (CỰC TIỂU tối): } b\\sin\\varphi = k\\lambda \\quad (k = \\pm 1, \\pm 2, \\dots)$$', note: '$b$ là bề rộng 1 khe. Nhớ: 1 khe → công thức này cho <b>vân TỐI</b>!' },
      { f: '$$\\text{Cách tử (CỰC ĐẠI sáng): } d\\sin\\varphi = k\\lambda, \\quad d = \\frac{1}{N}, \\quad k_{\\max} = \\left\\lfloor \\frac{d}{\\lambda} \\right\\rfloor$$', note: '$d$ là chu kỳ cách tử ($N$ vạch/mm $\\Rightarrow d = 1/N$ mm). Tổng số cực đại chính là $2k_{\\max} + 1$.' },
      { f: '$$\\text{Bragg (tia X): } 2d\\sin\\theta = k\\lambda$$', note: '$d$ là khoảng cách 2 mặt phẳng mạng tinh thể, $\\theta$ là góc trượt.' }
    ],
    mantra: 'Nhớ 1 câu: "1 khe $b\\sin\\varphi = k\\lambda$ là TỐI — Cách tử $d\\sin\\varphi = k\\lambda$ là SÁNG — Bragg nhân 2: $2d\\sin\\theta = k\\lambda$."',
    practiceIds: [6, 7]
  },
  {
    ch: 4,
    title: 'Chương 4: Tán sắc & Hấp thụ ánh sáng',
    tagline: 'Tưởng tượng: Ánh sáng trắng qua lăng kính ra cầu vồng & kính râm cản bớt sáng',
    story: '<strong>Tán sắc</strong> đơn giản là mỗi màu ánh sáng đi trong thủy tinh với vận tốc khác nhau (chiết suất $n$ phụ thuộc bước sóng $\\lambda$). Màu <strong>đỏ</strong> bước sóng dài, chiết suất nhỏ nên <strong>lệch ít nhất</strong>; màu <strong>tím</strong> bước sóng ngắn, chiết suất lớn nên <strong>lệch nhiều nhất</strong>. Còn <strong>hấp thụ</strong> là khi ánh sáng đi qua kính màu/nước đục, cứ đi sâu thêm một đoạn thì cường độ giảm theo hàm mũ (như kính râm).',
    mustKnow: [
      { f: '$$\\text{Độ tán sắc: } D = \\frac{dn}{d\\lambda} \\approx \\frac{n_2 - n_1}{\\lambda_2 - \\lambda_1}$$', note: 'Tán sắc <b>thường</b> (vùng trong suốt): $D < 0$. Tán sắc <b>dị thường</b> (vùng hấp thụ mạnh): $D > 0$.' },
      { f: '$$\\text{Bouguer–Lambert: } I = I_0 e^{-\\alpha d} \\implies \\frac{I(kd)}{I_0} = \\left(\\frac{I(d)}{I_0}\\right)^k$$', note: 'Ví dụ: 1 tấm giảm còn $50\\%$ ($0{,}5$) thì ghép 2 tấm còn $0{,}5^2 = 25\\%$ (KHÔNG phải $0\\%$!).' }
    ],
    mantra: 'Nhớ 1 câu: "Thường thì ÂM ($D<0$), Dị thường thì DƯƠNG ($D>0$, chỗ hấp thụ) — Ghép 2 tấm thì BÌNH PHƯƠNG tỉ lệ."',
    practiceIds: [9, 45]
  },
  {
    ch: 5,
    title: 'Chương 5: Phân cực ánh sáng',
    tagline: 'Tưởng tượng: Dây nhảy rung lung tung luồn qua khe hàng rào dọc chỉ còn rung theo 1 phương',
    story: 'Ánh sáng là <strong>sóng ngang</strong>. Ánh sáng tự nhiên (mặt trời, bóng đèn) dao động đều theo mọi phương vuông góc tia truyền. Khi đi qua 1 <strong>bản phân cực</strong> (như hàng rào song sắt), chỉ giữ lại dao động dọc theo khe nên <strong>mất ngay một nửa cường độ ($I_0/2$)</strong>. Nếu đi tiếp qua bản thứ 2 nghiêng góc $\\alpha$, cường độ giảm thêm $\\cos^2\\alpha$ (<strong>định luật Malus</strong>).',
    mustKnow: [
      { f: '$$\\text{Tự nhiên qua bản 1: } I_1 = \\frac{I_0}{2}; \\qquad \\text{Phân cực qua bản 2 (Malus): } I_2 = I_1\\cos^2\\alpha$$', note: 'Bẫy số 1: Đề cho <b>ánh sáng tự nhiên</b> qua 2 bản thì nhớ nhân thêm $\\frac{1}{2}$: $I = \\frac{I_0}{2}\\cos^2\\alpha$!' },
      { f: '$$\\text{Góc Brewster: } \\tan i_B = \\frac{n_2}{n_1} \\qquad (i_B + r = 90^\\circ)$$', note: 'Tại góc Brewster, tia phản xạ phân cực thẳng hoàn toàn và <b>vuông góc</b> với tia khúc xạ.' }
    ],
    mantra: 'Nhớ 1 câu: "Phân cực chứng minh sóng NGANG — Tự nhiên nhớ CHIA ĐÔI trước khi nhân $\\cos^2\\alpha$ — Brewster là $\\tan i_B = n_2/n_1$."',
    practiceIds: [48, 12]
  },
  {
    ch: 6,
    title: 'Chương 6: Thuyết tương đối hẹp Einstein',
    tagline: 'Tưởng tượng: Phi thuyền bay gần tốc độ ánh sáng — thước ngắn lại, đồng hồ chậm đi',
    story: 'Khi vật bay siêu nhanh (cỡ $0{,}6c;\; 0{,}8c$), không gian và thời gian không còn tuyệt đối nữa! Mọi công thức đều xoay quanh 1 hệ số duy nhất là <strong>hệ số Lorentz $\\gamma \\ge 1$</strong>: thước đang bay thì bị <strong>co ngắn lại</strong> (chia $\\gamma$), thời gian sống của hạt đang bay bị <strong>giãn dài ra</strong> (nhân $\\gamma$), và khối lượng/năng lượng tăng lên (nhân $\\gamma$).',
    mustKnow: [
      { f: '$$\\gamma = \\frac{1}{\\sqrt{1 - v^2/c^2}} \\ge 1; \\qquad l = \\frac{l_0}{\\gamma}; \\qquad \\Delta t = \\gamma\\,\\Delta t_0; \\qquad m = \\gamma m_0$$', note: 'Bộ số Pitago thần thánh: $0{,}6c \\Rightarrow \\gamma = 1{,}25$; $\\;0{,}8c \\Rightarrow \\gamma = \\frac{5}{3}$; $\\;0{,}866c \\Rightarrow \\gamma = 2$.' },
      { f: '$$E = \\gamma m_0 c^2, \\qquad W_d = (\\gamma - 1)m_0 c^2, \\qquad E^2 = p^2 c^2 + m_0^2 c^4$$', note: 'Động năng tương đối tính dùng $(\\gamma - 1)m_0 c^2$, <b>KHÔNG</b> dùng $\\frac{1}{2}mv^2$!' }
    ],
    mantra: 'Nhớ 1 câu: "Dài CO (chia $\\gamma$) — Thời gian GIÃN (nhân $\\gamma$) — Động năng bằng $(\\gamma - 1)m_0 c^2$."',
    practiceIds: [15, 16]
  },
  {
    ch: 7,
    title: 'Chương 7: Quang học lượng tử',
    tagline: 'Tưởng tượng: Ánh sáng là chùm "viên bi năng lượng" (photon) bắn bật electron',
    story: 'Ở thế giới vi mô, ánh sáng cư xử như từng gói năng lượng rời rạc gọi là <strong>photon</strong> ($\\varepsilon = hc/\\lambda$). Khi chiếu vào kim loại, mỗi photon bắn 1-đối-1 vào electron: đủ năng lượng thắng công thoát $A$ thì electron bật ra (<strong>quang điện Einstein</strong>). Khi tia X đâm vào electron tự do như bi-a, photon mất bớt năng lượng nên bước sóng dài ra (<strong>hiệu ứng Compton</strong>).',
    mustKnow: [
      { f: '$$\\text{Vật đen: } R_T = \\sigma T^4 \\;(\\text{Stefan–Boltzmann}), \\qquad \\lambda_m = \\frac{b}{T} \\;(\\text{Wien})$$', note: '$T$ bắt buộc tính theo <b>Kelvin</b> ($T = t^\\circ\\text{C} + 273$). $T$ tăng 2 lần $\\Rightarrow R_T$ tăng $2^4 = 16$ lần!' },
      { f: '$$\\text{Quang điện: } \\frac{hc}{\\lambda} = A + eU_h, \\qquad \\lambda_0 = \\frac{hc}{A} \\approx \\frac{1240}{A(\\text{eV})}\\text{ (nm)}$$', note: 'Mẹo Casio 2 giây: nhớ $hc \\approx 1240\\text{ eV}\\cdot\\text{nm}$ là chia thẳng ra bước sóng nm!' },
      { f: '$$\\text{Compton: } \\Delta\\lambda = \\lambda_C(1 - \\cos\\theta) \\qquad (\\lambda_C = 2{,}426\\times 10^{-12}\\text{ m})$$', note: 'Góc $90^\\circ \\Rightarrow \\Delta\\lambda = \\lambda_C$; góc $180^\\circ \\Rightarrow \\Delta\\lambda_{\\max} = 2\\lambda_C$.' }
    ],
    mantra: 'Nhớ 1 câu: "Stefan mũ 4 — Quang điện lấy $1240$ chia $A$ ra nm — Compton $(1 - \\cos\\theta)$."',
    practiceIds: [18, 56]
  },
  {
    ch: 8,
    title: 'Chương 8: Cơ học lượng tử',
    tagline: 'Tưởng tượng: Electron cũng có sóng như dây đàn guitar — chỉ rung ở vài nốt cố định',
    story: 'De Broglie chỉ ra: không chỉ ánh sáng có tính hạt, mà <strong>mọi hạt vi mô (electron, proton…) đều có tính sóng</strong> ($\\lambda = h/p$). Do đó ta không biết chắc chắn 100% hạt ở đâu và bay nhanh cỡ nào cùng lúc (<strong>bất định Heisenberg</strong>), mà chỉ tính được <strong>xác suất</strong> tìm thấy hạt ($|\\psi|^2$). Nhốt hạt trong hộp (giếng thế 1D) thì năng lượng chỉ nhận các bậc rời rạc $E_n = n^2 E_1$.',
    mustKnow: [
      { f: '$$\\text{de Broglie: } \\lambda = \\frac{h}{mv} = \\frac{h}{\\sqrt{2m e U}} \\;\\xrightarrow{\\text{electron}}\\lambda \\approx \\frac{1{,}226}{\\sqrt{U}}\\text{ (nm)}$$', note: 'Bấm $1{,}226 / \\sqrt{U}$ là ra ngay bước sóng electron (nm) không cần bấm $h, m_e, e$!' },
      { f: '$$\\text{Heisenberg: } \\Delta x\\cdot\\Delta p_x \\ge \\frac{\\hbar}{2}; \\qquad \\text{Giếng thế 1D: } E_n = \\frac{n^2 h^2}{8ma^2} = n^2 E_1$$', note: 'Trạng thái cơ bản là $n = 1$, kích thích thứ nhất là $n = 2$, kích thích thứ hai là $n = 3$!' }
    ],
    mantra: 'Nhớ 1 câu: "Electron nhớ $1{,}226/\\sqrt{U}$ — Giếng thế tỉ lệ $n^2$ — $|\\psi|^2$ là mật độ xác suất."',
    practiceIds: [21, 58]
  },
  {
    ch: 9,
    title: 'Chương 9: Nguyên tử & Thống kê lượng tử',
    tagline: 'Tưởng tượng: Chung cư lượng tử — mỗi phòng (orbital) chỉ ở tối đa 2 electron trái spin',
    story: 'Trong nguyên tử Hydro (mẫu Bohr), electron chỉ được chạy trên các quỹ đạo xác định ($r_n = n^2 r_0$, $E_n = -13{,}6/n^2$ eV). Nhảy từ tầng cao xuống tầng thấp sẽ phát ra ánh sáng (dãy Lyman, Balmer, Paschen). Với nguyên tử nhiều electron, <strong>nguyên lý Pauli</strong> quy định không 2 electron nào giống hệt cả 4 số lượng tử → lớp $n$ chứa tối đa $2n^2$ electron. Ở mức Fermi $E_F$, xác suất lấp đầy luôn bằng $0{,}5$.',
    mustKnow: [
      { f: '$$\\text{Hydro: } r_n = n^2 r_0\\;(0{,}53\\text{ \\AA}), \\quad E_n = -\\frac{13{,}6}{n^2}\\text{ eV}, \\quad \\Delta E = 13{,}6\\left(\\frac{1}{m^2} - \\frac{1}{n^2}\\right)$$', note: '3 dãy phổ: <b>L</b>yman ($m=1$, UV) – <b>B</b>almer ($m=2$, nhìn thấy) – <b>P</b>aschen ($m=3$, hồng ngoại).' },
      { f: '$$\\text{Pauli: } N_{\\text{lớp } n} = 2n^2, \\quad N_{\\text{phân lớp } l} = 2(2l+1); \\qquad f_{FD}(E) = \\frac{1}{e^{(E-E_F)/(k_B T)} + 1}$$', note: 'Tại $E = E_F$ ($T > 0$) luôn có $f(E_F) = 0{,}5$. Tại $T = 0\\text{ K}$: $E < E_F \\Rightarrow f=1$; $E > E_F \\Rightarrow f=0$.' }
    ],
    mantra: 'Nhớ 1 câu: "L–B–P = 1–2–3 — Lớp $n$ tối đa $2n^2$ — Tại mức Fermi xác suất luôn là $0{,}5$."',
    practiceIds: [24, 26]
  },
  {
    ch: 10,
    title: 'Chương 10: Vật lý chất rắn & Bán dẫn',
    tagline: 'Tưởng tượng: Con chip Silic — pha thêm Phốt pho (loại N) hoặc Bo (loại P) để điều khiển dòng điện',
    story: 'Chất rắn chia 3 loại theo <strong>vùng cấm $E_g$</strong>: <strong>Kim loại</strong> không có vùng cấm ($E_g = 0$, dẫn điện cực tốt), <strong>Điện môi</strong> vùng cấm rất rộng (cách điện), còn <strong>Bán dẫn</strong> (Si, Ge) có vùng cấm nhỏ (~1 eV) nên điều khiển được! Pha tạp nhóm V (thừa 1e) ra <strong>loại N</strong> (hạt tải chính là electron); pha tạp nhóm III (thiếu 1e) ra <strong>loại P</strong> (hạt tải chính là lỗ trống).',
    mustKnow: [
      { f: '$$\\sigma = e(n\\mu_e + p\\mu_h), \\qquad \\text{Loại N: } \\sigma \\approx n e\\mu_e, \\qquad \\text{Loại P: } \\sigma \\approx p e\\mu_h$$', note: '$e = 1{,}6\\times 10^{-19}\\text{ C}$, $n$ là mật độ electron ($\\text{m}^{-3}$), $\\mu_e$ là độ linh động.' },
      { f: '$$\\text{Bán dẫn thuần: } n = p = n_i \\propto e^{-E_g/(2k_B T)}$$', note: 'Khi nhiệt độ $T$ tăng: <b>Kim loại tăng điện trở</b>, còn <b>Bán dẫn thuần giảm mạnh điện trở</b> (độ dẫn $\\sigma$ tăng mạnh!).' }
    ],
    mantra: 'Nhớ 1 câu: "Nhóm V thừa e → Loại N — Nhóm III thiếu e → Loại P — Nóng lên: Kim loại cản mạnh, Bán dẫn dẫn mạnh!"',
    practiceIds: [27, 68]
  }
];
