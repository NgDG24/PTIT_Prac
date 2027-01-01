// Prac_VL2 — Dữ liệu ôn thi cuối kỳ Vật lý 2 (PTIT — 10 Chương)
// Format thi 50 câu trắc nghiệm (ngân hàng 70 câu + 10 bài tập tính toán bổ trợ), định dạng LaTeX (KaTeX)

const VL2_CONSTANTS = [
  { sym: '$c$', val: '$3 \\times 10^8\\text{ m/s}$', name: 'Vận tốc ánh sáng trong chân không' },
  { sym: '$h$', val: '$6{,}625 \\times 10^{-34}\\text{ J}\\cdot\\text{s}$', name: 'Hằng số Planck' },
  { sym: '$\\hbar = \\frac{h}{2\\pi}$', val: '$1{,}055 \\times 10^{-34}\\text{ J}\\cdot\\text{s}$', name: 'Hằng số Planck rút gọn' },
  { sym: '$e$', val: '$1{,}6 \\times 10^{-19}\\text{ C}$', name: 'Điện tích nguyên tố ($1\\text{ eV} = 1{,}6\\times 10^{-19}\\text{ J}$)' },
  { sym: '$m_e$', val: '$9{,}1 \\times 10^{-31}\\text{ kg}$', name: 'Khối lượng nghỉ electron ($m_e c^2 \\approx 0{,}511\\text{ MeV}$)' },
  { sym: '$\\sigma$', val: '$5{,}67 \\times 10^{-8}\\text{ W/(m}^2\\cdot\\text{K}^4)$', name: 'Hằng số Stefan–Boltzmann' },
  { sym: '$b$', val: '$2{,}898 \\times 10^{-3}\\text{ m}\\cdot\\text{K}$', name: 'Hằng số dịch chuyển Wien' },
  { sym: '$\\lambda_C$', val: '$2{,}426 \\times 10^{-12}\\text{ m}$', name: 'Bước sóng Compton của electron ($\\frac{h}{m_e c}$)' },
  { sym: '$k_B$', val: '$1{,}38 \\times 10^{-23}\\text{ J/K}$', name: 'Hằng số Boltzmann' },
  { sym: '$R_H$', val: '$1{,}097 \\times 10^7\\text{ m}^{-1}$', name: 'Hằng số Rydberg ($E_1 = -13{,}6\\text{ eV}$)' }
];

const VL2_CHAPTERS = [
  {
    id: 1, part: 1,
    title: 'Chương 1: Dao động và Sóng',
    short: 'Dao động điều hòa, tắt dần, cưỡng bức, mạch LC, sóng cơ, hiệu ứng Doppler & sóng điện từ.',
    concepts: [
      '<strong>Dao động điều hòa &amp; Mạch LC:</strong> Năng lượng toàn phần bảo toàn; mạch LC dao động với tần số góc riêng $\\omega_0 = \\frac{1}{\\sqrt{LC}}$, chu kỳ $T_0 = 2\\pi\\sqrt{LC}$.',
      '<strong>Dao động tắt dần:</strong> Do ma sát hoặc điện trở $R$, biên độ giảm theo hàm mũ $A(t) = A_0 e^{-\\beta t}$ với hệ số tắt dần $\\beta = \\frac{R}{2L}$ (mạch RLC) hoặc $\\beta = \\frac{r}{2m}$ (cơ học); giảm lượng loga $\\delta = \\beta T$.',
      '<strong>Dao động cưỡng bức &amp; Cộng hưởng:</strong> Khi tần số ngoại lực $\\Omega$ bằng tần số riêng (hoặc đạt cực đại biên độ), xảy ra cộng hưởng.',
      '<strong>Sóng cơ &amp; Hiệu ứng Doppler:</strong> Phương trình sóng phẳng $u(x,t) = A\\cos\\left(\\omega t - \\frac{2\\pi x}{\\lambda}\\right)$; độ lệch pha giữa 2 điểm cách nhau $d$ trên phương truyền là $\\Delta\\varphi = \\frac{2\\pi d}{\\lambda}$.'
    ],
    formulas: [
      '$$\\text{Dao động ĐH: } x = A\\cos(\\omega t + \\varphi), \\quad v_{\\max} = \\omega A, \\quad a_{\\max} = \\omega^2 A, \\quad W = \\frac{1}{2}m\\omega^2 A^2$$',
      '$$\\text{Mạch LC & Tắt dần: } \\omega_0 = \\frac{1}{\\sqrt{LC}}, \\quad \\beta = \\frac{R}{2L}, \\quad \\omega = \\sqrt{\\omega_0^2 - \\beta^2}, \\quad A(t) = A_0 e^{-\\beta t}$$',
      '$$\\delta = \\beta T = \\ln\\frac{A(t)}{A(t+T)}, \\quad W(t) = W_0 e^{-2\\beta t}, \\quad \\text{Còn dao động: } R < 2\\sqrt{\\frac{L}{C}}$$',
      '$$\\text{Sóng cơ & Âm: } \\lambda = \\frac{v}{f}, \\quad \\Delta\\varphi = \\frac{2\\pi d}{\\lambda}, \\quad I = \\frac{P}{4\\pi r^2}, \\quad L = 10\\lg\\frac{I}{I_0}\\;(\\text{dB})$$',
      '$$\\text{Doppler: } f\' = f\\,\\frac{v \\pm v_{\\text{thu}}}{v \\mp v_{\\text{phát}}}; \\qquad \\text{Sóng ĐT: } v = \\frac{c}{\\sqrt{\\varepsilon\\mu}}, \\quad E_0 = \\sqrt{\\frac{\\mu\\mu_0}{\\varepsilon\\varepsilon_0}} H_0$$'
    ],
    tips: 'Trong công thức Doppler: nguồn và người thu tiến lại gần nhau thì tần số $f\'$ tăng (tử lấy dấu $+$, mẫu lấy dấu $-$); đi ra xa nhau thì $f\'$ giảm. Với mạch RLC tắt dần, điều kiện còn dao động là $R < 2\\sqrt{L/C}$.'
  },
  {
    id: 2, part: 1,
    title: 'Chương 2: Giao thoa ánh sáng',
    short: 'Quang lộ, thí nghiệm Young, bản mỏng song song, nêm không khí, vân tròn Newton & giao thoa kế.',
    concepts: [
      '<strong>Quang lộ:</strong> Quãng đường tương đương trong chân không $L = n\\cdot d$. Khi ánh sáng phản xạ trên mặt phân cách với môi trường chiết quang hơn ($n_1 < n_2$), pha nhảy $\\pi$ (tương đương quang lộ tăng thêm $\\frac{\\lambda}{2}$).',
      '<strong>Thí nghiệm khe Young:</strong> Hai nguồn kết hợp cách nhau $l$ (hoặc $a$), cách màn $D$. Khoảng vân $i = \\frac{\\lambda D}{l}$. Đặt bản mỏng bề dày $e$, chiết suất $n$ trước 1 khe làm hệ vân dịch chuyển $\\Delta x = \\frac{(n - 1)e D}{l}$ về phía khe có bản mỏng.',
      '<strong>Bản mỏng, Nêm không khí &amp; Vân tròn Newton:</strong> Hiệu quang lộ phản xạ $\\Delta L = 2d\\sqrt{n^2 - \\sin^2 i} + \\frac{\\lambda}{2}$. Với nêm không khí ($n = 1$, chiếu vuông góc): khoảng vân $i = \\frac{\\lambda}{2\\alpha}$. Với vân tròn Newton: $r_k = \\sqrt{k\\lambda R}$ (vân tối), $r_k = \\sqrt{(k - \\frac{1}{2})\\lambda R}$ (vân sáng).'
    ],
    formulas: [
      '$$L = n d, \\quad \\Delta\\varphi = \\frac{2\\pi}{\\lambda}\\Delta L, \\quad I = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\cos\\Delta\\varphi \\;\\xrightarrow{I_1=I_2}\\; 4I_0\\cos^2\\frac{\\Delta\\varphi}{2}$$',
      '$$\\text{Young: } i = \\frac{\\lambda D}{l}, \\quad i\' = \\frac{i}{n}, \\quad x_{\\text{sáng}} = ki, \\quad x_{\\text{tối}} = \\left(k+\\frac{1}{2}\\right)i, \\quad \\Delta x = \\frac{(n-1)eD}{l}, \\quad N = \\frac{(n-1)e}{\\lambda}$$',
      '$$\\text{Bản mỏng (phản xạ): } \\Delta L = 2d\\sqrt{n^2 - \\sin^2 i} + \\frac{\\lambda}{2}; \\quad \\text{Khử phản xạ } (1<n_1<n_2): \\; d_{\\min} = \\frac{\\lambda}{4n_1}$$',
      '$$\\text{Nêm: } i = \\frac{\\lambda}{2n\\alpha}; \\quad \\text{Newton (phản xạ): } r_{k,\\text{tối}} = \\sqrt{\\frac{k\\lambda R}{n}}, \\; r_{k,\\text{sáng}} = \\sqrt{\\frac{(k-\\frac{1}{2})\\lambda R}{n}}; \\quad \\text{Michelson: } \\Delta d = m\\frac{\\lambda}{2}$$'
    ],
    tips: 'Bẫy hay gặp nhất: quên cộng $\\frac{\\lambda}{2}$ do mất nửa bước sóng khi phản xạ ở bản mỏng/nêm/Newton! Riêng lớp phủ khử phản xạ ($1 < n_{\\text{phủ}} < n_{\\text{kính}}$), cả hai mặt đều phản xạ trên môi trường chiết quang hơn nên độ lệch pha $\\pi$ triệt tiêu → $d_{\\min} = \\frac{\\lambda}{4n_{\\text{phủ}}}$.'
  },
  {
    id: 3, part: 1,
    title: 'Chương 3: Nhiễu xạ ánh sáng',
    short: 'Nguyên lý Huygens–Fresnel, nhiễu xạ qua 1 khe hẹp, cách tử nhiễu xạ & công thức Bragg.',
    concepts: [
      '<strong>Nhiễu xạ ánh sáng:</strong> Hiện tượng ánh sáng lệch khỏi phương truyền thẳng khi gặp vật cản/khe có kích thước nhỏ cỡ bước sóng $\\lambda$.',
      '<strong>Nhiễu xạ Fraunhofer qua 1 khe hẹp bề rộng $b$:</strong> Cực đại giữa rộng gấp đôi các cực đại phụ và tập trung phần lớn năng lượng. Điều kiện <strong>cực tiểu</strong> là $b\\sin\\varphi = k\\lambda$ ($k = \\pm 1, \\pm 2, \\dots$).',
      '<strong>Cách tử nhiễu xạ (chu kỳ $d = \\frac{1}{N}$):</strong> Điều kiện <strong>cực đại chính</strong> là $d\\sin\\varphi = k\\lambda$ ($k = 0, \\pm 1, \\pm 2, \\dots$). Bậc cực đại lớn nhất thỏa $k_{\\max} \\le \\frac{d}{\\lambda}$ (vì $|\\sin\\varphi| \\le 1$).',
      '<strong>Nhiễu xạ tia X trên tinh thể (Bragg):</strong> $2d\\sin\\theta = k\\lambda$ (với $\\theta$ là góc trượt hợp bởi tia tới và mặt phẳng mạng tinh thể).'
    ],
    formulas: [
      '$$\\text{1 khe hẹp: } \\text{Cực tiểu } b\\sin\\varphi = k\\lambda\\;(k=\\pm 1,\\pm 2,\\dots); \\quad \\text{CĐ phụ } b\\sin\\varphi \\approx \\left(k+\\frac{1}{2}\\right)\\lambda; \\quad L_0 \\approx \\frac{2\\lambda f}{b}$$',
      '$$\\text{Cách tử: } d\\sin\\varphi = k\\lambda, \\quad d = \\frac{1}{N}, \\quad k_{\\max} = \\left\\lfloor \\frac{d}{\\lambda} \\right\\rfloor, \\quad N_{\\text{CĐ}} = 2k_{\\max}+1$$',
      '$$\\text{Thiếu bậc cách tử: } \\frac{d}{b} = \\frac{k}{m}; \\quad \\text{Phân giải cách tử: } R = \\frac{\\lambda}{\\Delta\\lambda} = k N_{\\text{khe}}; \\quad \\text{Rayleigh (lỗ tròn): } \\theta_{\\min} = 1{,}22\\frac{\\lambda}{D}$$',
      '$$\\text{Bragg (tia X trên tinh thể): } 2d\\sin\\theta = k\\lambda$$'
    ],
    tips: 'Đừng nhầm giữa <strong>1 khe hẹp</strong> và <strong>cách tử</strong>: với 1 khe hẹp, $b\\sin\\varphi = k\\lambda$ là <em>cực tiểu</em> (tối); còn với cách tử, $d\\sin\\varphi = k\\lambda$ là <em>cực đại chính</em> (sáng). Tổng số cực đại chính trên màn (nếu không trùng cực tiểu 1 khe) là $2k_{\\max} + 1$.'
  },
  {
    id: 4, part: 1,
    title: 'Chương 4: Tán sắc & Hấp thụ ánh sáng',
    short: 'Độ tán sắc, đường cong tán sắc (thường & dị thường), định luật hấp thụ Bouguer–Lambert.',
    concepts: [
      '<strong>Tán sắc ánh sáng:</strong> Sự phụ thuộc của chiết suất môi trường $n$ vào bước sóng $\\lambda$ (hoặc tần số $\\nu$). Ánh sáng trắng đi qua lăng kính bị tách thành dải màu từ đỏ ($n$ nhỏ, lệch ít) đến tím ($n$ lớn, lệch nhiều).',
      '<strong>Độ tán sắc:</strong> $D = \\frac{dn}{d\\lambda}$. Trong vùng trong suốt (tán sắc thường), $\\lambda$ tăng thì $n$ giảm ($\\frac{dn}{d\\lambda} < 0$). Trong vùng hấp thụ mạnh (tán sắc dị thường), $\\frac{dn}{d\\lambda} > 0$.',
      '<strong>Hấp thụ ánh sáng (Định luật Bouguer–Lambert):</strong> Khi truyền qua lớp môi trường bề dày $d$, cường độ ánh sáng đơn sắc giảm theo quy luật hàm mũ $I = I_0 e^{-\\alpha d}$ ($\\alpha$ là hệ số hấp thụ phụ thuộc bước sóng).'
    ],
    formulas: [
      '$$\\text{Độ tán sắc: } D = \\frac{dn}{d\\lambda} \\approx \\frac{n_2 - n_1}{\\lambda_2 - \\lambda_1}; \\qquad \\text{Cauchy (thường): } n(\\lambda) = A + \\frac{B}{\\lambda^2} + \\frac{C}{\\lambda^4}$$',
      '$$\\text{Bouguer–Lambert: } I = I_0 e^{-\\alpha d}, \\quad T = \\frac{I}{I_0} = e^{-\\alpha d}, \\quad \\frac{I(kd)}{I_0} = \\left(\\frac{I(d)}{I_0}\\right)^k, \\quad \\text{Rayleigh: } I_{\\text{ts}} \\propto \\frac{1}{\\lambda^4}$$'
    ],
    tips: 'Trắc nghiệm hay hỏi dấu của $D = \\frac{dn}{d\\lambda}$: tán sắc <strong>thường</strong> có $D < 0$ (chiết suất giảm khi bước sóng tăng: $n_{\\text{tím}} > n_{\\text{đỏ}}$); tán sắc <strong>dị thường</strong> có $D > 0$ xảy ra ngay trong dải hấp thụ mạnh.'
  },
  {
    id: 5, part: 1,
    title: 'Chương 5: Phân cực ánh sáng',
    short: 'Ánh sáng tự nhiên & phân cực, định luật Malus, góc Brewster & hiện tượng lưỡng chiết.',
    concepts: [
      '<strong>Ánh sáng tự nhiên vs Phân cực thẳng:</strong> Ánh sáng là sóng ngang; ánh sáng tự nhiên có vectơ $\\vec{E}$ dao động đều theo mọi phương vuông góc với tia sáng. Sau khi qua bản phân cực (Polaroid/Nicol), cường độ giảm một nửa: $I_1 = \\frac{1}{2}I_{\\text{tn}}$ và trở thành ánh sáng phân cực thẳng.',
      '<strong>Định luật Malus:</strong> Chiếu ánh sáng phân cực thẳng cường độ $I_0$ qua kính phân tích có quang trục hợp góc $\\alpha$ với phương dao động $\\vec{E}$, cường độ ló ra là $I = I_0\\cos^2\\alpha$.',
      '<strong>Định luật Brewster:</strong> Khi ánh sáng tự nhiên tới mặt phân cách với góc tới $i_B$ thỏa $\\tan i_B = \\frac{n_2}{n_1} = n_{21}$, tia phản xạ phân cực thẳng hoàn toàn (vuông góc với mặt phẳng tới), và tia phản xạ vuông góc với tia khúc xạ ($i_B + r = 90^\\circ$).'
    ],
    formulas: [
      '$$I_1 = \\frac{1}{2}I_{\\text{tn}}, \\quad I = I_0\\cos^2\\alpha \\;(\\text{Malus}), \\quad \\tan i_B = \\frac{n_2}{n_1} \\;(\\text{Brewster: } i_B + r = 90^\\circ)$$',
      '$$\\text{Độ phân cực: } P = \\frac{I_{\\max} - I_{\\min}}{I_{\\max} + I_{\\min}}; \\qquad \\text{Lưỡng chiết: } \\Delta L = |n_o - n_e|d, \\quad \\Delta\\varphi = \\frac{2\\pi}{\\lambda}|n_o - n_e|d$$',
      '$$\\text{Bản } \\frac{\\lambda}{4}: \\; |n_o - n_e|d = \\left(k+\\frac{1}{4}\\right)\\lambda; \\qquad \\text{Bản } \\frac{\\lambda}{2}: \\; |n_o - n_e|d = \\left(k+\\frac{1}{2}\\right)\\lambda; \\qquad \\text{Quay MPPC: } \\varphi = [\\alpha]lC$$'
    ],
    tips: 'Bẫy trắc nghiệm kinh điển: đề cho <em>ánh sáng tự nhiên</em> cường độ $I_0$ đi qua 2 bản phân cực hợp nhau góc $\\alpha$ → qua bản 1 mất một nửa còn $\\frac{I_0}{2}$, qua bản 2 mới nhân $\\cos^2\\alpha$, nên $I = \\frac{I_0}{2}\\cos^2\\alpha$ (không phải $I_0\\cos^2\\alpha$!).'
  },
  {
    id: 6, part: 2,
    title: 'Chương 6: Thuyết tương đối hẹp Einstein',
    short: 'Hai tiên đề Einstein, biến đổi Lorentz, co độ dài, giãn thời gian & năng lượng tương đối tính.',
    concepts: [
      '<strong>Hai tiên đề Einstein:</strong> (1) Mọi định luật vật lý đều như nhau trong mọi hệ quy chiếu quán tính; (2) Vận tốc ánh sáng trong chân không $c$ có giá trị như nhau trong mọi hệ quy chiếu quán tính, không phụ thuộc vận tốc nguồn hay người quan sát.',
      '<strong>Hệ số Lorentz $\\gamma$:</strong> $\\gamma = \\frac{1}{\\sqrt{1 - \\beta^2}} \\ge 1$ với $\\beta = \\frac{v}{c}$.',
      '<strong>Co độ dài &amp; Giãn thời gian:</strong> Thanh đứng yên có chiều dài riêng $l_0$ khi chuyển động sẽ ngắn đi $l = l_0\\sqrt{1 - v^2/c^2} = \\frac{l_0}{\\gamma}$. Khoảng thời gian riêng $\\Delta t_0$ (đo tại 1 vị trí cố định) bị giãn ra $\\Delta t = \\gamma\\,\\Delta t_0$.',
      '<strong>Động lực học tương đối tính:</strong> Khối lượng $m = \\gamma m_0$, năng lượng toàn phần $E = mc^2 = \\gamma m_0 c^2$, năng lượng nghỉ $E_0 = m_0 c^2$, động năng $W_d = E - E_0 = (\\gamma - 1)m_0 c^2$, liên hệ bất biến $E^2 = p^2c^2 + m_0^2c^4$.'
    ],
    formulas: [
      '$$\\gamma = \\frac{1}{\\sqrt{1 - v^2/c^2}}, \\quad l = \\frac{l_0}{\\gamma}, \\quad \\Delta t = \\gamma\\,\\Delta t_0, \\quad m = \\gamma m_0$$',
      '$$\\text{Lorentz: } x\' = \\gamma(x - vt), \\; t\' = \\gamma\\left(t - \\frac{vx}{c^2}\\right); \\qquad \\text{Cộng vận tốc: } v = \\frac{v_1 \\pm v_2}{1 \\pm \\frac{v_1 v_2}{c^2}}$$',
      '$$E = \\gamma m_0 c^2, \\quad W_d = (\\gamma - 1)m_0 c^2, \\quad E^2 = p^2 c^2 + m_0^2 c^4, \\quad p = \\frac{1}{c}\\sqrt{W_d(W_d + 2m_0 c^2)}$$',
      '$$\\text{Mốc nhanh: } v = 0{,}6c \\Rightarrow \\gamma = 1{,}25; \\quad v = 0{,}8c \\Rightarrow \\gamma = \\frac{5}{3}; \\quad v = 0{,}866c \\Rightarrow \\gamma = 2$$'
    ],
    tips: 'Nhớ nhanh: <strong>độ dài co lại</strong> ($l < l_0$, chia $\\gamma$), <strong>thời gian giãn ra</strong> ($\\Delta t > \\Delta t_0$, nhân $\\gamma$). Khi tính động năng tương đối tính, tuyệt đối KHÔNG dùng $\\frac{1}{2}mv^2$ mà dùng $W_d = (\\gamma - 1)m_0 c^2$.'
  },
  {
    id: 7, part: 2,
    title: 'Chương 7: Quang học lượng tử',
    short: 'Bức xạ nhiệt (Stefan–Boltzmann, Wien), thuyết lượng tử Planck, quang điện Einstein & tán xạ Compton.',
    concepts: [
      '<strong>Bức xạ vật đen tuyệt đối:</strong> Năng suất phát xạ toàn phần $R_T = \\sigma T^4$ (Stefan–Boltzmann); bước sóng ứng với cực đại phát xạ $\\lambda_m = \\frac{b}{T}$ (định luật dịch chuyển Wien).',
      '<strong>Thuyết lượng tử Planck &amp; Photon:</strong> Năng lượng mỗi lượng tử ánh sáng (photon) là $\\varepsilon = h\\nu = \\frac{hc}{\\lambda}$; động lượng $p = \\frac{h}{\\lambda}$.',
      '<strong>Hiệu ứng quang điện (Einstein):</strong> $\\frac{hc}{\\lambda} = A + \\frac{1}{2}m_e v_{0\\max}^2 = A + eU_h$. Giới hạn đỏ $\\lambda_0 = \\frac{hc}{A}$; xảy ra quang điện khi $\\lambda \\le \\lambda_0$.',
      '<strong>Hiệu ứng Compton:</strong> Photon tán xạ đàn hồi lên electron tự do làm bước sóng tăng thêm $\\Delta\\lambda = \\lambda\' - \\lambda = \\frac{h}{m_e c}(1 - \\cos\\theta) = \\lambda_C(1 - \\cos\\theta)$.'
    ],
    formulas: [
      '$$\\text{Bức xạ nhiệt: } R_T = \\sigma T^4, \\quad P = S\\sigma T^4, \\quad \\lambda_m T = b \\quad (T = t^\\circ\\text{C} + 273\\text{ K})$$',
      '$$\\text{Photon: } \\varepsilon = h\\nu = \\frac{hc}{\\lambda}, \\quad p = \\frac{h}{\\lambda} = \\frac{\\varepsilon}{c}, \\quad N_{\\text{photon/s}} = \\frac{P\\lambda}{hc}, \\quad hc \\approx 1240\\text{ eV}\\cdot\\text{nm}$$',
      '$$\\text{Quang điện: } \\frac{hc}{\\lambda} = A + eU_h = A + \\frac{1}{2}m_e v_{0\\max}^2, \\qquad \\lambda_0 = \\frac{hc}{A}$$',
      '$$\\text{Compton: } \\Delta\\lambda = \\lambda\' - \\lambda = \\lambda_C(1 - \\cos\\theta), \\quad \\Delta\\lambda_{\\max} = 2\\lambda_C\\;(\\theta=180^\\circ), \\quad W_{de} = hc\\left(\\frac{1}{\\lambda} - \\frac{1}{\\lambda\'}\\right)$$'
    ],
    tips: 'Luôn đổi nhiệt độ sang <strong>Kelvin ($T = t + 273$)</strong> trong Stefan–Boltzmann & Wien; đổi năng lượng $\\text{eV} \\to \\text{J}$ bằng cách nhân $1{,}6\\times 10^{-19}$ (hoặc nhớ mẹo $hc \\approx 1240\\text{ eV}\\cdot\\text{nm}$ để nhẩm siêu nhanh!).'
  },
  {
    id: 8, part: 2,
    title: 'Chương 8: Cơ học lượng tử',
    short: 'Sóng de Broglie, hệ thức bất định Heisenberg, hàm sóng Schrödinger & hạt trong giếng thế 1 chiều.',
    concepts: [
      '<strong>Giả thuyết de Broglie:</strong> Mọi vi hạt có động lượng $p$ đều liên kết với một sóng có bước sóng $\\lambda = \\frac{h}{p}$. Với hạt phi tương đối tính được gia tốc qua hiệu điện thế $U$: $\\lambda = \\frac{h}{\\sqrt{2m e U}}$.',
      '<strong>Hệ thức bất định Heisenberg:</strong> Không thể đồng thời xác định chính xác tuyệt đối cả tọa độ và động lượng: $\\Delta x\\cdot\\Delta p_x \\ge \\frac{\\hbar}{2}$ (hoặc $\\Delta x\\cdot\\Delta p_x \\ge \\hbar$ tùy quy ước giáo trình); $\\Delta E\\cdot\\Delta t \\ge \\frac{\\hbar}{2}$.',
      '<strong>Hàm sóng &amp; Phương trình Schrödinger:</strong> $|\\psi(x,t)|^2$ là mật độ xác suất tìm thấy hạt tại vị trí $x$.',
      '<strong>Hạt trong giếng thế 1 chiều vô hạn bề rộng $a$:</strong> Năng lượng bị lượng tử hóa: $E_n = \\frac{n^2 \\pi^2 \\hbar^2}{2ma^2} = \\frac{n^2 h^2}{8ma^2}$ ($n = 1, 2, 3, \\dots$); năng lượng mức cơ bản $E_1 > 0$ (năng lượng điểm không).'
    ],
    formulas: [
      '$$\\text{de Broglie: } \\lambda = \\frac{h}{p} = \\frac{h}{\\sqrt{2m e U}} \\;\\xrightarrow{\\text{electron}}\\lambda \\approx \\frac{1{,}226}{\\sqrt{U}}\\text{ (nm)}; \\quad \\text{TĐ tính: } \\lambda = \\frac{hc}{\\sqrt{W_d(W_d+2m_0c^2)}}$$',
      '$$\\text{Heisenberg: } \\Delta x\\cdot\\Delta p_x \\ge \\frac{\\hbar}{2}, \\quad \\Delta E\\cdot\\Delta t \\ge \\frac{\\hbar}{2}; \\qquad \\text{Chuẩn hóa: } \\int_{-\\infty}^{+\\infty} |\\psi(x)|^2 dx = 1$$',
      '$$\\text{Giếng thế 1D: } E_n = \\frac{n^2 h^2}{8ma^2} = n^2 E_1, \\quad \\psi_n(x) = \\sqrt{\\frac{2}{a}}\\sin\\left(\\frac{n\\pi x}{a}\\right), \\quad P(x_1,x_2) = \\int_{x_1}^{x_2} |\\psi_n|^2 dx$$',
      '$$\\text{Đường hầm (rào thế } U_0 > E\\text{, rộng } l\\text{): } D \\approx D_0\\exp\\left(-\\frac{2l}{\\hbar}\\sqrt{2m(U_0 - E)}\\right)$$'
    ],
    tips: 'Nếu hạt có vận tốc gần bằng $c$ (tương đối tính), bước sóng de Broglie phải tính $p = \\gamma m_0 v = \\frac{1}{c}\\sqrt{W_d(W_d + 2m_0c^2)}$. Trong giếng thế 1D, số lượng tử $n$ bắt đầu từ $1$ (không có $n = 0$).'
  },
  {
    id: 9, part: 2,
    title: 'Chương 9: Nguyên tử & Thống kê lượng tử',
    short: 'Mẫu nguyên tử Bohr, quang phổ Hydro, 4 số lượng tử, nguyên lý Pauli & thống kê Fermi–Dirac.',
    concepts: [
      '<strong>Nguyên tử Hydro (Bohr):</strong> Bán kính quỹ đạo dừng $r_n = n^2 r_0$ ($r_0 = 0{,}53\\text{ \\AA}$); mức năng lượng $E_n = -\\frac{13{,}6}{n^2}\\text{ (eV)}$. Khi chuyển từ mức $n$ về mức $m$ ($n > m$), phát ra photon có $\\frac{1}{\\lambda} = R_H\\left(\\frac{1}{m^2} - \\frac{1}{n^2}\\right)$.',
      '<strong>4 số lượng tử của electron:</strong> Chính $n = 1,2,3,\\dots$; Quỹ đạo $l = 0,1,\\dots,n-1$ ($s,p,d,f$); Từ $m_l = -l,\\dots,0,\\dots,+l$; Spin $m_s = \\pm\\frac{1}{2}$.',
      '<strong>Nguyên lý loại trừ Pauli:</strong> Không thể có 2 fermion (electron) có cùng cả 4 số lượng tử → mỗi lớp $n$ chứa tối đa $2n^2$ electron, mỗi phân lớp $l$ chứa tối đa $2(2l+1)$ electron.',
      '<strong>Thống kê Fermi–Dirac (fermion, spin bán nguyên):</strong> Xác suất lấp đầy mức năng lượng $E$ tại nhiệt độ $T$ là $f(E) = \\frac{1}{e^{(E - E_F)/(k_B T)} + 1}$. Tại $E = E_F$ ($T > 0$), luôn có $f(E_F) = 0{,}5$.'
    ],
    formulas: [
      '$$\\text{Bohr (Hydro): } r_n = n^2 r_0\\;(r_0=0{,}53\\text{ \\AA}), \\quad E_n = -\\frac{13{,}6}{n^2}\\text{ eV}, \\quad \\frac{1}{\\lambda} = R_H\\left(\\frac{1}{m^2} - \\frac{1}{n^2}\\right)$$',
      '$$\\text{Mô-men & Pauli: } L = \\sqrt{l(l+1)}\\,\\hbar, \\; L_z = m_l\\hbar, \\; N_{\\text{phân lớp}} = 2(2l+1), \\; N_{\\text{lớp } n} = 2n^2$$',
      '$$\\text{Fermi–Dirac (fermion): } f_{FD}(E) = \\frac{1}{e^{(E-E_F)/(k_B T)} + 1}; \\qquad \\text{Bose–Einstein (boson): } f_{BE}(E) = \\frac{1}{e^{(E-\\mu)/(k_B T)} - 1}$$'
    ],
    tips: 'Nhớ các dãy quang phổ Hydro: <strong>Lyman</strong> ($m=1$, tử ngoại), <strong>Balmer</strong> ($m=2$, khả kiến), <strong>Paschen</strong> ($m=3$, hồng ngoại). Tại $T = 0\\text{ K}$, hàm Fermi–Dirac là hàm bậc thang: $f(E) = 1$ nếu $E < E_F$ và $f(E) = 0$ nếu $E > E_F$.'
  },
  {
    id: 10, part: 2,
    title: 'Chương 10: Vật lý chất rắn & Bán dẫn',
    short: 'Lý thuyết vùng năng lượng, kim loại / điện môi / bán dẫn, bán dẫn loại N & P, độ dẫn điện.',
    concepts: [
      '<strong>Vùng năng lượng:</strong> Khi $10^{23}$ nguyên tử kết hợp thành tinh thể, các mức năng lượng tách thành các vùng liên tục: <strong>vùng hóa trị</strong>, <strong>vùng cấm</strong> (bề rộng $E_g$) và <strong>vùng dẫn</strong>.',
      '<strong>Phân loại chất rắn theo $E_g$:</strong> Kim loại có vùng hóa trị &amp; vùng dẫn chồng lấp (hoặc vùng dẫn lấp một phần); Bán dẫn có $E_g$ nhỏ ($\\approx 0{,}1\\text{–}3\\text{ eV}$, VD: Si $1{,}12\\text{ eV}$, Ge $0{,}67\\text{ eV}$); Điện môi có $E_g$ lớn ($> 3\\text{–}5\\text{ eV}$).',
      '<strong>Bán dẫn thuần &amp; Bán dẫn tạp chất:</strong> Pha tạp nguyên tử hóa trị V (P, As, Sb) vào Si/Ge tạo <strong>bán dẫn loại N</strong> (hạt tải đa số là electron, $n \\gg p$, $\\sigma \\approx n e \\mu_e$). Pha tạp hóa trị III (B, Al, Ga, In) tạo <strong>bán dẫn loại P</strong> (hạt tải đa số là lỗ trống, $p \\gg n$, $\\sigma \\approx p e \\mu_h$).'
    ],
    formulas: [
      '$$\\text{Độ dẫn điện: } \\sigma = \\frac{1}{\\rho} = e(n\\mu_e + p\\mu_h), \\qquad \\text{Loại N: } \\sigma \\approx n e\\mu_e, \\qquad \\text{Loại P: } \\sigma \\approx p e\\mu_h$$',
      '$$\\text{Bán dẫn thuần: } n = p = n_i \\propto T^{3/2} e^{-E_g/(2k_B T)}, \\quad n\\cdot p = n_i^2, \\quad \\sigma_i = \\sigma_0 e^{-E_g/(2k_B T)}$$',
      '$$\\text{Hiệu ứng Hall: } U_H = R_H\\frac{IB}{d}\\;\\left(R_H = \\frac{1}{qn}\\right); \\qquad \\text{Quang dẫn: } \\lambda_{\\max} = \\frac{hc}{E_g}; \\qquad \\text{Diode: } I = I_s\\left(e^{\\frac{eU}{k_B T}} - 1\\right)$$'
    ],
    tips: 'Trắc nghiệm hay hỏi sự phụ thuộc nhiệt độ: khi nhiệt độ $T$ tăng, điện trở của <strong>kim loại tăng</strong> (tán xạ mạng tinh thể tăng), còn điện trở của <strong>bán dẫn thuần giảm mạnh</strong> (nồng độ cặp electron–lỗ trống tăng theo hàm mũ $e^{-E_g/(2k_B T)}$).'
  }
];

// 70 câu trắc nghiệm (7 câu / chương, phủ đều 10 chương — dùng cho ngân hàng & đề thi thử 50 câu)
const VL2_MCQ = [
  // Ch. 1
  { ch: 1, q: 'Một mạch dao động điện từ điều hòa có điện dung $C = 2\\,\\mu\\text{F}$ và độ tự cảm $L = 2\\text{ mH}$. Tần số góc riêng $\\omega_0$ của mạch là:', opts: ['$500\\text{ rad/s}$', '$15811\\text{ rad/s}$', '$1000\\text{ rad/s}$', '$5000\\text{ rad/s}$'], ans: 1, exp: '$\\omega_0 = \\frac{1}{\\sqrt{LC}} = \\frac{1}{\\sqrt{2\\times 10^{-3} \\times 2\\times 10^{-6}}} = \\frac{1}{2\\times 10^{-4{,}5}} \\approx 15811\\text{ rad/s}$.' },
  { ch: 1, q: 'Một nguồn âm phát tần số $f = 500\\text{ Hz}$ chuyển động lại gần người quan sát đứng yên với vận tốc $v_s = 34\\text{ m/s}$ (biết vận tốc âm trong không khí $v = 340\\text{ m/s}$). Tần số âm mà người quan sát nghe được là:', opts: ['$454{,}5\\text{ Hz}$', '$550\\text{ Hz}$', '$555{,}6\\text{ Hz}$', '$500\\text{ Hz}$'], ans: 2, exp: 'Nguồn tiến lại gần người thu đứng yên: $f\' = f\\frac{v}{v - v_s} = 500\\cdot\\frac{340}{340 - 34} = 555{,}56\\text{ Hz}$.' },
  { ch: 1, q: 'Trong mạch dao động điện từ tắt dần gồm $R, L, C$ nối tiếp, hệ số tắt dần $\\beta$ được xác định bởi:', opts: ['$\\beta = \\frac{R}{L}$', '$\\beta = \\frac{R}{2L}$', '$\\beta = \\frac{1}{RC}$', '$\\beta = \\frac{2L}{R}$'], ans: 1, exp: 'Phương trình tắt dần: $q\'\' + \\frac{R}{L}q\' + \\frac{1}{LC}q = 0 \\implies 2\\beta = \\frac{R}{L} \\implies \\beta = \\frac{R}{2L}$.' },
  // Ch. 2
  { ch: 2, q: 'Trong thí nghiệm giao thoa khe Young, đặt một bản thủy tinh mỏng chiết suất $n$, bề dày $e$ chắn trước khe $S_1$. Hệ vân giao thoa trên màn sẽ:', opts: ['Không dịch chuyển', 'Dịch chuyển về phía khe $S_1$ một đoạn $\\Delta x = \\frac{(n-1)eD}{l}$', 'Dịch chuyển về phía khe $S_2$ một đoạn $\\Delta x = \\frac{(n-1)eD}{l}$', 'Mất hoàn toàn hình ảnh giao thoa'], ans: 1, exp: 'Quang lộ nhánh $S_1$ tăng thêm $(n-1)e$, nên vân trung tâm (hiệu quang lộ bằng 0) phải dịch về phía $S_1$ đoạn $\\Delta x = \\frac{(n-1)eD}{l}$.' },
  { ch: 2, q: 'Để khử phản xạ ánh sáng bước sóng $\\lambda = 0{,}6\\,\\mu\\text{m}$ trên mặt kính thủy tinh ($n_2 = 1{,}5$), người ta phủ lớp màng chiết suất $n_1 = 1{,}25$. Bề dày tối thiểu của lớp phủ là:', opts: ['$0{,}12\\,\\mu\\text{m}$', '$0{,}24\\,\\mu\\text{m}$', '$0{,}15\\,\\mu\\text{m}$', '$0{,}30\\,\\mu\\text{m}$'], ans: 0, exp: 'Vì $1 < n_1 < n_2$, độ nhảy pha $\\pi$ ở 2 mặt triệt tiêu nhau. Điều kiện cực tiểu phản xạ: $2n_1 d = \\frac{\\lambda}{2} \\Rightarrow d_{\\min} = \\frac{\\lambda}{4n_1} = \\frac{0{,}6}{4\\times 1{,}25} = 0{,}12\\,\\mu\\text{m}$.' },
  { ch: 2, q: 'Trong thí nghiệm vân tròn Newton quan sát bằng ánh sáng phản xạ, tâm của hệ vân là:', opts: ['Vân sáng cực đại', 'Vân tối (tâm đen)', 'Vân có màu cầu vồng', 'Phụ thuộc vào bước sóng $\\lambda$'], ans: 1, exp: 'Tại điểm tiếp xúc $d = 0$, hiệu quang lộ $\\Delta L = 2d + \\frac{\\lambda}{2} = \\frac{\\lambda}{2}$ thỏa điều kiện cực tiểu giao thoa nên tâm là vân tối.' },
  // Ch. 3
  { ch: 3, q: 'Chiếu ánh sáng đơn sắc bước sóng $\\lambda$ vuông góc vào <strong>một khe hẹp</strong> bề rộng $b$. Điều kiện để tại góc nhiễu xạ $\\varphi$ có <strong>cực tiểu nhiễu xạ</strong> là:', opts: ['$b\\sin\\varphi = (k + \\frac{1}{2})\\lambda$', '$b\\sin\\varphi = k\\lambda \\;(k = \\pm 1, \\pm 2, \\dots)$', '$b\\cos\\varphi = k\\lambda$', '$2b\\sin\\varphi = k\\lambda$'], ans: 1, exp: 'Với nhiễu xạ qua 1 khe hẹp, chia khe thành $2k$ đới Fresnel triệt tiêu từng cặp khi $b\\sin\\varphi = k\\lambda$ ($k = \\pm 1, \\pm 2, \\dots$).' },
  { ch: 3, q: 'Một cách tử nhiễu xạ có chu kỳ $d = 2\\,\\mu\\text{m}$ được chiếu vuông góc bởi ánh sáng có bước sóng $\\lambda = 0{,}55\\,\\mu\\text{m}$. Bậc cực đại chính lớn nhất có thể quan sát được là:', opts: ['$k_{\\max} = 2$', '$k_{\\max} = 3$', '$k_{\\max} = 4$', '$k_{\\max} = 5$'], ans: 1, exp: '$k_{\\max} = \\lfloor d/\\lambda \\rfloor = \\lfloor 2 / 0{,}55 \\rfloor = \\lfloor 3{,}636 \\rfloor = 3$.' },
  { ch: 3, q: 'Công thức Bragg xác định cực đại nhiễu xạ tia X trên các mặt phẳng mạng tinh thể cách nhau $d$ (góc trượt $\\theta$) là:', opts: ['$d\\sin\\theta = k\\lambda$', '$2d\\sin\\theta = k\\lambda$', '$2d\\cos\\theta = k\\lambda$', '$d\\tan\\theta = k\\lambda$'], ans: 1, exp: 'Hiệu đường đi của hai tia phản xạ trên hai mặt phẳng mạng kế tiếp là $2d\\sin\\theta = k\\lambda$.' },
  // Ch. 4
  { ch: 4, q: 'Trong miền trong suốt của chất rắn (tán sắc thường), độ tán sắc $D = \\frac{dn}{d\\lambda}$ có tính chất nào sau đây?', opts: ['$D > 0$ (chiết suất tăng theo bước sóng)', '$D < 0$ (chiết suất giảm khi bước sóng tăng)', '$D = 0$ (chiết suất không đổi)', '$D$ luôn bằng hằng số dương'], ans: 1, exp: 'Tán sắc thường có $n_{\\text{tím}} > n_{\\text{đỏ}}$ trong khi $\\lambda_{\\text{tím}} < \\lambda_{\\text{đỏ}}$, nên $\\frac{dn}{d\\lambda} < 0$.' },
  { ch: 4, q: 'Theo định luật Bouguer–Lambert, cường độ chùm sáng đơn sắc sau khi truyền qua lớp chất hấp thụ bề dày $d$ (hệ số hấp thụ $\\alpha$) là:', opts: ['$I = I_0(1 - \\alpha d)$', '$I = I_0 e^{-\\alpha d}$', '$I = \\frac{I_0}{\\alpha d}$', '$I = I_0 e^{\\alpha d}$'], ans: 1, exp: 'Cường độ ánh sáng giảm theo quy luật hàm mũ: $I = I_0 e^{-\\alpha d}$.' },
  { ch: 4, q: 'Tán sắc dị thường ($\\frac{dn}{d\\lambda} > 0$) xảy ra trong vùng phổ nào của môi trường?', opts: ['Vùng môi trường hoàn toàn trong suốt', 'Vùng chân không', 'Vùng môi trường hấp thụ mạnh ánh sáng', 'Mọi bước sóng đều có tán sắc dị thường'], ans: 2, exp: 'Tán sắc dị thường chỉ xuất hiện ở vùng tần số cộng hưởng nơi môi trường hấp thụ mạnh ánh sáng.' },
  // Ch. 5
  { ch: 5, q: 'Chiếu chùm <strong>ánh sáng tự nhiên</strong> cường độ $I_0$ đi qua hai bản phân cực có quang trục hợp với nhau một góc $60^\\circ$. Cường độ ánh sáng ló ra khỏi bản thứ hai là:', opts: ['$\\frac{I_0}{4}$', '$\\frac{I_0}{8}$', '$\\frac{I_0}{2}$', '$\\frac{3I_0}{8}$'], ans: 1, exp: 'Qua bản 1: $I_1 = \\frac{I_0}{2}$. Qua bản 2 (Malus): $I_2 = I_1\\cos^2 60^\\circ = \\frac{I_0}{2}\\cdot\\left(\\frac{1}{2}\\right)^2 = \\frac{I_0}{8}$.' },
  { ch: 5, q: 'Góc Brewster $i_B$ đối với tia sáng truyền từ không khí ($n_1 = 1$) vào thủy tinh chiết suất $n_2 = \\sqrt{3}$ là:', opts: ['$30^\\circ$', '$45^\\circ$', '$60^\\circ$', '$53^\\circ$'], ans: 2, exp: '$\\tan i_B = \\frac{n_2}{n_1} = \\sqrt{3} \\implies i_B = 60^\\circ$.' },
  { ch: 5, q: 'Khi ánh sáng tự nhiên chiếu tới mặt phân cách hai môi trường điện môi dưới góc tới bằng góc Brewster $i_B$, góc hợp bởi tia phản xạ và tia khúc xạ bằng:', opts: ['$45^\\circ$', '$60^\\circ$', '$90^\\circ$', '$180^\\circ$'], ans: 2, exp: 'Tại góc Brewster: $\\tan i_B = \\frac{\\sin i_B}{\\cos i_B} = \\frac{\\sin i_B}{\\sin r} \\implies \\cos i_B = \\sin r \\implies i_B + r = 90^\\circ$.' },
  // Ch. 6
  { ch: 6, q: 'Một thanh có chiều dài riêng $l_0 = 2\\text{ m}$ chuyển động dọc theo phương chiều dài với vận tốc $v = 0{,}6c$. Chiều dài của thanh đo bởi người quan sát đứng yên là:', opts: ['$2{,}5\\text{ m}$', '$1{,}6\\text{ m}$', '$1{,}2\\text{ m}$', '$1{,}8\\text{ m}$'], ans: 1, exp: '$l = l_0\\sqrt{1 - v^2/c^2} = 2\\sqrt{1 - 0{,}36} = 2\\times 0{,}8 = 1{,}6\\text{ m}$.' },
  { ch: 6, q: 'Hạt có khối lượng nghỉ $m_0$ chuyển động với vận tốc $v = 0{,}8c$ thì động năng tương đối tính của nó bằng:', opts: ['$\\frac{2}{3}m_0 c^2$', '$\\frac{5}{3}m_0 c^2$', '$0{,}32 m_0 c^2$', '$\\frac{1}{2}m_0 c^2$'], ans: 0, exp: '$\\gamma = \\frac{1}{\\sqrt{1 - 0{,}64}} = \\frac{1}{0{,}6} = \\frac{5}{3} \\implies W_d = (\\gamma - 1)m_0 c^2 = \\frac{2}{3}m_0 c^2$.' },
  { ch: 6, q: 'Hệ thức liên hệ bất biến giữa năng lượng toàn phần $E$, động lượng $p$ và khối lượng nghỉ $m_0$ của một hạt tương đối tính là:', opts: ['$E = pc + m_0 c^2$', '$E^2 = p^2 c^2 + m_0^2 c^4$', '$E^2 = p^2 c^2 - m_0^2 c^4$', '$E = \\frac{p^2}{2m_0} + m_0 c^2$'], ans: 1, exp: 'Hệ thức năng lượng–động lượng tương đối tính chuẩn là $E^2 = p^2 c^2 + m_0^2 c^4$.' },
  // Ch. 7
  { ch: 7, q: 'Khi nhiệt độ tuyệt đối $T$ của một vật đen tuyệt đối tăng lên $2$ lần, năng suất phát xạ toàn phần $R_T$ của nó tăng lên bao nhiêu lần?', opts: ['$2$ lần', '$4$ lần', '$8$ lần', '$16$ lần'], ans: 3, exp: 'Theo định luật Stefan–Boltzmann $R_T = \\sigma T^4$, khi $T$ tăng $2$ lần thì $R_T$ tăng $2^4 = 16$ lần.' },
  { ch: 7, q: 'Trong hiệu ứng Compton, độ tăng bước sóng $\\Delta\\lambda = \\lambda\' - \\lambda$ của tia X tán xạ dưới góc $\\theta = 90^\\circ$ bằng:', opts: ['$0$', '$\\lambda_C$', '$2\\lambda_C$', '$\\frac{\\lambda_C}{2}$'], ans: 1, exp: '$\\Delta\\lambda = \\lambda_C(1 - \\cos 90^\\circ) = \\lambda_C(1 - 0) = \\lambda_C = 2{,}426\\times 10^{-12}\\text{ m}$.' },
  { ch: 7, q: 'Kim loại làm catốt có công thoát $A = 2{,}0\\text{ eV}$. Chiếu ánh sáng có năng lượng photon $\\varepsilon = 3{,}5\\text{ eV}$ vào catốt thì hiệu điện thế hãm $U_h$ bằng:', opts: ['$1{,}5\\text{ V}$', '$5{,}5\\text{ V}$', '$2{,}0\\text{ V}$', '$3{,}5\\text{ V}$'], ans: 0, exp: 'Công thức Einstein: $eU_h = \\varepsilon - A = 3{,}5 - 2{,}0 = 1{,}5\\text{ eV} \\implies U_h = 1{,}5\\text{ V}$.' },
  // Ch. 8
  { ch: 8, q: 'Nếu vận tốc của một hạt phi tương đối tính tăng lên $2$ lần thì bước sóng de Broglie của hạt sẽ:', opts: ['Tăng $2$ lần', 'Giảm $2$ lần', 'Giảm $4$ lần', 'Không đổi'], ans: 1, exp: '$\\lambda = \\frac{h}{mv}$ tỷ lệ nghịch với $v$, nên $v$ tăng $2$ lần thì $\\lambda$ giảm $2$ lần.' },
  { ch: 8, q: 'Một hạt chuyển động trong giếng thế 1 chiều vô hạn bề rộng $a$. Tỷ số năng lượng giữa trạng thái kích thích thứ nhất ($n = 2$) và trạng thái cơ bản ($n = 1$) là:', opts: ['$2$', '$4$', '$8$', '$1/4$'], ans: 1, exp: 'Vì $E_n = \\frac{n^2 h^2}{8ma^2} \\propto n^2$, nên $\\frac{E_2}{E_1} = \\frac{2^2}{1^2} = 4$.' },
  { ch: 8, q: 'Ý nghĩa vật lý của bình phương mô-đun hàm sóng $|\\psi(x,t)|^2$ trong cơ học lượng tử là:', opts: ['Năng lượng của hạt tại vị trí $x$', 'Mật độ xác suất tìm thấy hạt tại vị trí $x$ ở thời điểm $t$', 'Vận tốc của sóng vật chất', 'Biên độ dao động của điện trường'], ans: 1, exp: 'Theo giải thích xác suất của Born, $dP = |\\psi(x,t)|^2 dx$ là xác suất tìm thấy hạt trong khoảng $(x, x+dx)$.' },
  // Ch. 9
  { ch: 9, q: 'Số lượng electron tối đa có thể chứa trong lớp vỏ nguyên tử có số lượng tử chính $n = 3$ là:', opts: ['$8$', '$18$', '$32$', '$9$'], ans: 1, exp: 'Theo nguyên lý loại trừ Pauli, số electron tối đa của lớp $n$ là $2n^2 = 2\\cdot 3^2 = 18$.' },
  { ch: 9, q: 'Trong phân bố Fermi–Dirac $f(E) = \\frac{1}{e^{(E-E_F)/(k_B T)} + 1}$, ở nhiệt độ bất kỳ $T > 0$, xác suất tìm thấy electron tại đúng mức năng lượng Fermi ($E = E_F$) bằng:', opts: ['$0$', '$0{,}5$', '$1$', '$1/e$'], ans: 1, exp: 'Thay $E = E_F$ vào hàm Fermi–Dirac: $f(E_F) = \\frac{1}{e^0 + 1} = \\frac{1}{2} = 0{,}5$.' },
  { ch: 9, q: 'Khi electron trong nguyên tử Hydro chuyển từ mức năng lượng $n = 3$ về $n = 2$, vạch phổ phát ra thuộc dãy nào và có năng lượng bao nhiêu?', opts: ['Dãy Lyman, $10{,}2\\text{ eV}$', 'Dãy Balmer, $1{,}89\\text{ eV}$', 'Dãy Paschen, $0{,}66\\text{ eV}$', 'Dãy Balmer, $3{,}4\\text{ eV}$'], ans: 1, exp: 'Chuyển về $m = 2$ thuộc dãy Balmer (vạch đỏ $H_\\alpha$): $\\Delta E = 13{,}6\\left(\\frac{1}{2^2} - \\frac{1}{3^2}\\right) = 1{,}89\\text{ eV}$.' },
  // Ch. 10
  { ch: 10, q: 'Khi pha tạp một lượng nhỏ nguyên tử Phốt pho (P, hóa trị V) vào tinh thể Silic (Si, hóa trị IV), ta thu được:', opts: ['Bán dẫn loại P, hạt tải đa số là lỗ trống', 'Bán dẫn loại N, hạt tải đa số là electron tự do', 'Chất điện môi', 'Kim loại dẫn điện'], ans: 1, exp: 'Nguyên tử P có 5 electron hóa trị, 4 electron liên kết với Si, còn dư 1 electron dễ trở thành electron dẫn → bán dẫn loại N ($n \\gg p$).' },
  { ch: 10, q: 'Khi tăng nhiệt độ của một mẫu <strong>bán dẫn thuần</strong> (như Si hoặc Ge tinh khiết), độ dẫn điện $\\sigma$ của nó sẽ:', opts: ['Giảm mạnh', 'Tăng mạnh theo hàm mũ', 'Không thay đổi', 'Giảm tuyến tính như kim loại'], ans: 1, exp: 'Khi $T$ tăng, nhiều electron nhảy qua vùng cấm $E_g$ lên vùng dẫn, làm nồng độ cặp $e$–lỗ trống tăng mạnh theo hàm mũ → $\\sigma$ tăng mạnh.' },
  { ch: 10, q: 'So sánh bề rộng vùng cấm $E_g$ giữa Kim loại, Bán dẫn và Điện môi:', opts: ['Kim loại lớn nhất, Điện môi nhỏ nhất', 'Bán dẫn có $E_g = 0$', 'Kim loại chồng lấp ($E_g = 0$), Bán dẫn nhỏ ($\\sim 1\\text{ eV}$), Điện môi lớn ($> 3\\text{–}5\\text{ eV}$)', 'Cả ba đều có $E_g$ như nhau'], ans: 2, exp: 'Kim loại không có vùng cấm giữa mức Fermi và trạng thái trống; bán dẫn có $E_g$ hẹp (~0,1–3 eV); điện môi có $E_g$ rất rộng.' },
  // --- Bổ sung 40 câu (4 câu / chương) cho ngân hàng 70 câu & đề thi 50 câu trắc nghiệm ---
  // Ch. 1 (+4)
  { ch: 1, q: 'Một sóng cơ truyền với vận tốc $v = 40\\text{ m/s}$ và tần số $f = 20\\text{ Hz}$. Độ lệch pha giữa hai điểm trên cùng phương truyền cách nhau $d = 0{,}5\\text{ m}$ là:', opts: ['$\\frac{\\pi}{4}$', '$\\frac{\\pi}{2}$', '$\\pi$', '$2\\pi$'], ans: 1, exp: 'Bước sóng $\\lambda = \\frac{v}{f} = \\frac{40}{20} = 2\\text{ m} \\implies \\Delta\\varphi = \\frac{2\\pi d}{\\lambda} = \\frac{2\\pi\\cdot 0{,}5}{2} = \\frac{\\pi}{2}$.' },
  { ch: 1, q: 'Mạch RLC nối tiếp có $L = 0{,}1\\text{ H}$ và $C = 10\\,\\mu\\text{F}$. Để mạch còn thực hiện dao động điện từ tắt dần, điện trở $R$ phải thỏa điều kiện:', opts: ['$R < 100\\,\\Omega$', '$R < 200\\,\\Omega$', '$R > 200\\,\\Omega$', '$R < 50\\,\\Omega$'], ans: 1, exp: 'Điều kiện còn dao động ($\\omega_0 > \\beta$): $R < 2\\sqrt{\\frac{L}{C}} = 2\\sqrt{\\frac{0{,}1}{10^{-5}}} = 2\\times 100 = 200\\,\\Omega$.' },
  { ch: 1, q: 'Sóng điện từ truyền trong môi trường điện môi không từ tính ($\\mu = 1$) có hằng số điện môi $\\varepsilon = 4$ thì vận tốc truyền sóng bằng:', opts: ['$3\\times 10^8\\text{ m/s}$', '$1{,}5\\times 10^8\\text{ m/s}$', '$0{,}75\\times 10^8\\text{ m/s}$', '$6\\times 10^8\\text{ m/s}$'], ans: 1, exp: '$v = \\frac{c}{\\sqrt{\\varepsilon\\mu}} = \\frac{3\\times 10^8}{\\sqrt{4\\cdot 1}} = 1{,}5\\times 10^8\\text{ m/s}$.' },
  { ch: 1, q: 'Nguồn âm đứng yên phát tần số $f = 680\\text{ Hz}$. Người quan sát chạy <strong>ra xa</strong> nguồn với vận tốc $v_{\\text{thu}} = 17\\text{ m/s}$ (biết $v_{\\text{âm}} = 340\\text{ m/s}$). Tần số người đó nghe được là:', opts: ['$714\\text{ Hz}$', '$646\\text{ Hz}$', '$648\\text{ Hz}$', '$663\\text{ Hz}$'], ans: 1, exp: 'Người thu đi ra xa nguồn đứng yên: $f\' = f\\frac{v - v_{\\text{thu}}}{v} = 680\\cdot\\frac{340 - 17}{340} = 646\\text{ Hz}$.' },
  // Ch. 2 (+4)
  { ch: 2, q: 'Trong thí nghiệm khe Young có $l = 1\\text{ mm}$, $D = 2\\text{ m}$, $\\lambda = 0{,}6\\,\\mu\\text{m}$. Vị trí vân tối thứ 2 kể từ vân sáng trung tâm là:', opts: ['$1{,}2\\text{ mm}$', '$1{,}8\\text{ mm}$', '$2{,}4\\text{ mm}$', '$3{,}0\\text{ mm}$'], ans: 1, exp: 'Khoảng vân $i = \\frac{\\lambda D}{l} = \\frac{0{,}6\\times 10^{-6}\\cdot 2}{10^{-3}} = 1{,}2\\text{ mm}$. Vân tối thứ 2 ứng với $k = 1$: $x = (1 + 0{,}5)i = 1{,}8\\text{ mm}$.' },
  { ch: 2, q: 'Chiếu ánh sáng đơn sắc $\\lambda = 0{,}5\\,\\mu\\text{m}$ vuông góc vào nêm không khí có góc nghiêng $\\alpha = 10^{-4}\\text{ rad}$. Khoảng cách giữa hai vân tối liên tiếp là:', opts: ['$1{,}25\\text{ mm}$', '$2{,}5\\text{ mm}$', '$5{,}0\\text{ mm}$', '$0{,}5\\text{ mm}$'], ans: 1, exp: 'Khoảng vân nêm không khí: $i = \\frac{\\lambda}{2\\alpha} = \\frac{0{,}5\\times 10^{-6}}{2\\times 10^{-4}} = 2{,}5\\times 10^{-3}\\text{ m} = 2{,}5\\text{ mm}$.' },
  { ch: 2, q: 'Hệ vân tròn Newton quan sát bằng ánh sáng phản xạ trong không khí với $\\lambda = 0{,}6\\,\\mu\\text{m}$, bán kính cong thấu kính $R = 15\\text{ m}$. Bán kính vân tối thứ 4 (không kể tâm tối) là:', opts: ['$3\\text{ mm}$', '$6\\text{ mm}$', '$9\\text{ mm}$', '$4{,}5\\text{ mm}$'], ans: 1, exp: '$r_4 = \\sqrt{k\\lambda R} = \\sqrt{4\\times 0{,}6\\times 10^{-6}\\times 15} = \\sqrt{36\\times 10^{-6}} = 6\\text{ mm}$.' },
  { ch: 2, q: 'Trong giao thoa kế Michelson dùng ánh sáng $\\lambda = 0{,}6\\,\\mu\\text{m}$, khi dịch chuyển gương di động một đoạn $\\Delta d$, ta đếm được $100$ vân dịch qua dấu chữ thập. Độ dịch chuyển $\\Delta d$ bằng:', opts: ['$15\\,\\mu\\text{m}$', '$30\\,\\mu\\text{m}$', '$60\\,\\mu\\text{m}$', '$120\\,\\mu\\text{m}$'], ans: 1, exp: 'Mỗi vân dịch qua ứng với gương dịch $\\frac{\\lambda}{2}$: $\\Delta d = m\\frac{\\lambda}{2} = 100\\times 0{,}3 = 30\\,\\mu\\text{m}$.' },
  // Ch. 3 (+4)
  { ch: 3, q: 'Chiếu ánh sáng đơn sắc $\\lambda = 0{,}5\\,\\mu\\text{m}$ vuông góc vào một khe hẹp bề rộng $b = 20\\,\\mu\\text{m}$. Giá trị $\\sin\\varphi_1$ của cực tiểu nhiễu xạ thứ nhất là:', opts: ['$0{,}0125$', '$0{,}025$', '$0{,}05$', '$0{,}25$'], ans: 1, exp: 'Cực tiểu thứ nhất của 1 khe ($k = 1$): $\\sin\\varphi_1 = \\frac{\\lambda}{b} = \\frac{0{,}5}{20} = 0{,}025$.' },
  { ch: 3, q: 'Một cách tử nhiễu xạ có $500\\text{ vạch/mm}$ được chiếu vuông góc bởi ánh sáng $\\lambda = 0{,}6\\,\\mu\\text{m}$. Tổng số cực đại chính quan sát được trên màn là:', opts: ['$3$', '$6$', '$7$', '$9$'], ans: 2, exp: '$d = \\frac{1\\text{ mm}}{500} = 2\\,\\mu\\text{m} \\Rightarrow k_{\\max} = \\lfloor 2/0{,}6 \\rfloor = 3$. Tổng số cực đại chính: $2k_{\\max} + 1 = 7$.' },
  { ch: 3, q: 'Chùm tia X nhiễu xạ trên tinh thể có khoảng cách mặt phẳng mạng $d = 0{,}2\\text{ nm}$ cho cực đại bậc 1 ($k = 1$) ở góc trượt $\\theta = 30^\\circ$. Bước sóng tia X là:', opts: ['$0{,}1\\text{ nm}$', '$0{,}2\\text{ nm}$', '$0{,}4\\text{ nm}$', '$0{,}346\\text{ nm}$'], ans: 1, exp: 'Công thức Bragg: $\\lambda = \\frac{2d\\sin\\theta}{k} = 2\\times 0{,}2\\times \\sin 30^\\circ = 0{,}2\\text{ nm}$.' },
  { ch: 3, q: 'Trong nhiễu xạ Fraunhofer qua một khe hẹp bề rộng $b$, nếu giảm bề rộng khe $b$ đi một nửa (giữ nguyên $\\lambda$ và khoảng cách đến màn) thì bề rộng của cực đại giữa sẽ:', opts: ['Giảm đi một nửa', 'Tăng lên gấp đôi', 'Không thay đổi', 'Tăng lên 4 lần'], ans: 1, exp: 'Cực tiểu bậc 1 thỏa $\\sin\\varphi_1 = \\frac{\\lambda}{b}$, nên khi $b$ giảm 2 lần thì góc mở cực đại giữa tăng gấp đôi.' },
  // Ch. 4 (+4)
  { ch: 4, q: 'Khi chiếu chùm ánh sáng trắng qua lăng kính thủy tinh (tán sắc thường), thứ tự lệch của các tia đơn sắc là:', opts: ['Tia đỏ lệch nhiều nhất, tia tím lệch ít nhất', 'Tia đỏ lệch ít nhất, tia tím lệch nhiều nhất', 'Tất cả các tia lệch như nhau', 'Tia lục lệch nhiều nhất'], ans: 1, exp: 'Trong miền tán sắc thường, $n_{\\text{đỏ}} < n_{\\text{tím}}$ nên tia đỏ bị khúc xạ ít nhất và tia tím bị lệch nhiều nhất.' },
  { ch: 4, q: 'Một chùm sáng đơn sắc truyền qua lớp chất hấp thụ dày $d = 2\\text{ cm}$ thì cường độ giảm còn $\\frac{I_0}{e}$. Hệ số hấp thụ $\\alpha$ của chất đó bằng:', opts: ['$0{,}5\\text{ cm}^{-1}$', '$2\\text{ cm}^{-1}$', '$1\\text{ cm}^{-1}$', '$0{,}25\\text{ cm}^{-1}$'], ans: 0, exp: '$I = I_0 e^{-\\alpha d} = I_0 e^{-1} \\implies \\alpha d = 1 \\implies \\alpha = \\frac{1}{2} = 0{,}5\\text{ cm}^{-1}$.' },
  { ch: 4, q: 'Chiết suất của thủy tinh đối với ánh sáng đỏ ($\\lambda_1 = 0{,}65\\,\\mu\\text{m}$) là $n_1 = 1{,}51$ và ánh sáng tím ($\\lambda_2 = 0{,}45\\,\\mu\\text{m}$) là $n_2 = 1{,}53$. Độ tán sắc trung bình $D = \\frac{\\Delta n}{\\Delta\\lambda}$ bằng:', opts: ['$+0{,}1\\,\\mu\\text{m}^{-1}$', '$-0{,}1\\,\\mu\\text{m}^{-1}$', '$-0{,}01\\,\\mu\\text{m}^{-1}$', '$-1{,}0\\,\\mu\\text{m}^{-1}$'], ans: 1, exp: '$D = \\frac{n_2 - n_1}{\\lambda_2 - \\lambda_1} = \\frac{1{,}53 - 1{,}51}{0{,}45 - 0{,}65} = \\frac{0{,}02}{-0{,}2} = -0{,}1\\,\\mu\\text{m}^{-1}$.' },
  { ch: 4, q: 'Một tấm kính màu bề dày $d$ làm giảm cường độ chùm sáng đơn sắc đi còn $50\\%$. Nếu ghép hai tấm kính giống hệt nhau (bề dày $2d$), cường độ ánh sáng truyền qua còn lại là:', opts: ['$0\\%$', '$25\\%$', '$12{,}5\\%$', '$33\\%$'], ans: 1, exp: 'Theo định luật Bouguer–Lambert: $\\frac{I(2d)}{I_0} = e^{-2\\alpha d} = \\left(e^{-\\alpha d}\\right)^2 = (0{,}5)^2 = 0{,}25 = 25\\%$.' },
  // Ch. 5 (+4)
  { ch: 5, q: 'Chiếu chùm <strong>ánh sáng phân cực thẳng</strong> cường độ $I_0$ qua kính phân tích có quang trục hợp góc $30^\\circ$ với phương dao động $\\vec{E}$. Cường độ ánh sáng ló ra là:', opts: ['$\\frac{I_0}{4}$', '$\\frac{3I_0}{4}$', '$\\frac{3I_0}{8}$', '$\\frac{I_0}{2}$'], ans: 1, exp: 'Ánh sáng đã phân cực thẳng nên áp thẳng Malus: $I = I_0\\cos^2 30^\\circ = I_0\\left(\\frac{\\sqrt{3}}{2}\\right)^2 = \\frac{3}{4}I_0$.' },
  { ch: 5, q: 'Hai bản phân cực $P_1, P_2$ có quang trục vuông góc nhau. Đặt thêm bản $P_3$ vào giữa hợp với $P_1$ góc $45^\\circ$. Chiếu <strong>ánh sáng tự nhiên</strong> $I_0$ vào $P_1$, cường độ ló ra khỏi $P_2$ bằng:', opts: ['$0$', '$\\frac{I_0}{4}$', '$\\frac{I_0}{8}$', '$\\frac{I_0}{16}$'], ans: 2, exp: 'Qua $P_1$: $\\frac{I_0}{2}$; qua $P_3$: $\\frac{I_0}{2}\\cos^2 45^\\circ = \\frac{I_0}{4}$; qua $P_2$: $\\frac{I_0}{4}\\cos^2 45^\\circ = \\frac{I_0}{8}$.' },
  { ch: 5, q: 'Hiện tượng phân cực ánh sáng là bằng chứng thực nghiệm khẳng định:', opts: ['Ánh sáng là sóng dọc', 'Ánh sáng là sóng ngang', 'Ánh sáng có bản chất hạt', 'Ánh sáng truyền được trong chân không'], ans: 1, exp: 'Chỉ có sóng ngang (dao động vuông góc phương truyền) mới có hiện tượng phân cực.' },
  { ch: 5, q: 'Góc Brewster khi ánh sáng truyền từ không khí ($n_1 = 1$) vào nước ($n_2 = 1{,}33$) có giá trị xấp xỉ:', opts: ['$36{,}9^\\circ$', '$45{,}0^\\circ$', '$53{,}1^\\circ$', '$60{,}0^\\circ$'], ans: 2, exp: '$\\tan i_B = \\frac{n_2}{n_1} = 1{,}33 \\implies i_B = \\arctan(1{,}33) \\approx 53{,}1^\\circ$.' },
  // Ch. 6 (+4)
  { ch: 6, q: 'Một hạt không bền có thời gian sống riêng $\\Delta t_0 = 2{,}2\\,\\mu\\text{s}$ chuyển động với vận tốc $v = 0{,}6c$. Thời gian sống của hạt đo trong phòng thí nghiệm là:', opts: ['$1{,}76\\,\\mu\\text{s}$', '$2{,}20\\,\\mu\\text{s}$', '$2{,}75\\,\\mu\\text{s}$', '$3{,}67\\,\\mu\\text{s}$'], ans: 2, exp: '$\\gamma = \\frac{1}{\\sqrt{1 - 0{,}36}} = 1{,}25 \\implies \\Delta t = \\gamma\\,\\Delta t_0 = 1{,}25\\times 2{,}2 = 2{,}75\\,\\mu\\text{s}$.' },
  { ch: 6, q: 'Để khối lượng tương đối tính của một hạt tăng gấp đôi khối lượng nghỉ ($m = 2m_0$), hạt phải chuyển động với vận tốc xấp xỉ:', opts: ['$0{,}5c$', '$0{,}707c$', '$0{,}866c$', '$0{,}95c$'], ans: 2, exp: '$\\gamma = 2 \\Rightarrow \\sqrt{1 - v^2/c^2} = \\frac{1}{2} \\Rightarrow v = \\frac{\\sqrt{3}}{2}c \\approx 0{,}866c$.' },
  { ch: 6, q: 'Hai hạt chuyển động ngược chiều nhau dọc cùng một đường thẳng, mỗi hạt có vận tốc $0{,}6c$ so với phòng thí nghiệm. Vận tốc tương đối của hạt này đối với hạt kia là:', opts: ['$1{,}2c$', '$c$', '$0{,}882c$', '$0{,}75c$'], ans: 2, exp: 'Cộng vận tốc tương đối tính: $v = \\frac{0{,}6c + 0{,}6c}{1 + 0{,}6\\times 0{,}6} = \\frac{1{,}2}{1{,}36}c \\approx 0{,}882c$.' },
  { ch: 6, q: 'Một electron có động năng tương đối tính bằng đúng năng lượng nghỉ của nó ($W_d = m_e c^2 \\approx 0{,}511\\text{ MeV}$). Hệ số Lorentz $\\gamma$ của electron bằng:', opts: ['$1$', '$1{,}5$', '$2$', '$3$'], ans: 2, exp: '$W_d = (\\gamma - 1)m_e c^2 = m_e c^2 \\implies \\gamma - 1 = 1 \\implies \\gamma = 2$.' },
  // Ch. 7 (+4)
  { ch: 7, q: 'Một vật đen tuyệt đối ở nhiệt độ $T = 2898\\text{ K}$. Theo định luật dịch chuyển Wien ($b = 2{,}898\\times 10^{-3}\\text{ m}\\cdot\\text{K}$), bước sóng ứng với cực đại năng suất phát xạ là:', opts: ['$0{,}1\\,\\mu\\text{m}$', '$1{,}0\\,\\mu\\text{m}$', '$10\\,\\mu\\text{m}$', '$0{,}5\\,\\mu\\text{m}$'], ans: 1, exp: '$\\lambda_m = \\frac{b}{T} = \\frac{2{,}898\\times 10^{-3}}{2898} = 10^{-6}\\text{ m} = 1{,}0\\,\\mu\\text{m}$.' },
  { ch: 7, q: 'Trong hiệu ứng Compton, độ tăng bước sóng cực đại $\\Delta\\lambda_{\\max}$ của photon tán xạ đạt được tại góc tán xạ nào và bằng bao nhiêu?', opts: ['$\\theta = 90^\\circ,\\; \\Delta\\lambda_{\\max} = \\lambda_C$', '$\\theta = 180^\\circ,\\; \\Delta\\lambda_{\\max} = 2\\lambda_C$', '$\\theta = 0^\\circ,\\; \\Delta\\lambda_{\\max} = 0$', '$\\theta = 180^\\circ,\\; \\Delta\\lambda_{\\max} = \\lambda_C$'], ans: 1, exp: '$\\Delta\\lambda = \\lambda_C(1 - \\cos\\theta)$ đạt cực đại khi $\\cos\\theta = -1$ ($\\theta = 180^\\circ$) $\\Rightarrow \\Delta\\lambda_{\\max} = 2\\lambda_C$.' },
  { ch: 7, q: 'Kim loại có công thoát $A = 3{,}1\\text{ eV}$. Giới hạn đỏ quang điện $\\lambda_0$ của kim loại này (lấy $hc \\approx 1240\\text{ eV}\\cdot\\text{nm}$) là:', opts: ['$0{,}31\\,\\mu\\text{m}$', '$0{,}40\\,\\mu\\text{m}$', '$0{,}50\\,\\mu\\text{m}$', '$0{,}62\\,\\mu\\text{m}$'], ans: 1, exp: '$\\lambda_0 = \\frac{hc}{A} = \\frac{1240\\text{ eV}\\cdot\\text{nm}}{3{,}1\\text{ eV}} = 400\\text{ nm} = 0{,}40\\,\\mu\\text{m}$.' },
  { ch: 7, q: 'Trong thí nghiệm quang điện ngoài (với $\\lambda < \\lambda_0$), khi tăng cường độ chùm sáng kích thích nhưng giữ nguyên bước sóng $\\lambda$, đại lượng nào sau đây <strong>KHÔNG</strong> thay đổi?', opts: ['Cường độ dòng quang điện bão hòa $I_{bh}$', 'Số electron bứt ra khỏi catốt mỗi giây', 'Hiệu điện thế hãm $U_h$ và động năng cực đại $W_{d\\max}$', 'Công suất chùm sáng chiếu tới'], ans: 2, exp: 'Theo công thức Einstein $eU_h = W_{d\\max} = \\frac{hc}{\\lambda} - A$, $U_h$ và $W_{d\\max}$ chỉ phụ thuộc bước sóng $\\lambda$ và bản chất kim loại $A$, không phụ thuộc cường độ sáng.' },
  // Ch. 8 (+4)
  { ch: 8, q: 'Một electron phi tương đối tính được gia tốc từ trạng thái nghỉ qua hiệu điện thế $U = 100\\text{ V}$. Bước sóng de Broglie của nó xấp xỉ:', opts: ['$0{,}123\\text{ nm}$', '$1{,}23\\text{ nm}$', '$0{,}0123\\text{ nm}$', '$12{,}3\\text{ nm}$'], ans: 0, exp: 'Công thức nhanh cho electron: $\\lambda \\approx \\frac{1{,}226}{\\sqrt{U}}\\text{ nm} = \\frac{1{,}226}{10} \\approx 0{,}123\\text{ nm} = 1{,}23\\text{ \\AA}$.' },
  { ch: 8, q: 'Hạt ở trạng thái cơ bản ($n = 1$) trong giếng thế 1 chiều vô hạn $x \\in [0, a]$ có mật độ xác suất tìm thấy hạt lớn nhất tại vị trí:', opts: ['$x = 0$', '$x = \\frac{a}{4}$', '$x = \\frac{a}{2}$', '$x = a$'], ans: 2, exp: '$|\\psi_1(x)|^2 = \\frac{2}{a}\\sin^2\\left(\\frac{\\pi x}{a}\\right)$ đạt cực đại tại $\\frac{\\pi x}{a} = \\frac{\\pi}{2} \\implies x = \\frac{a}{2}$.' },
  { ch: 8, q: 'Theo hệ thức bất định Heisenberg $\\Delta x \\cdot \\Delta p_x \\ge \\frac{\\hbar}{2}$, nếu xác định vị trí hạt càng chính xác ($\\Delta x$ càng nhỏ) thì độ bất định về động lượng $\\Delta p_x$:', opts: ['Càng nhỏ', 'Càng lớn', 'Bằng không', 'Không phụ thuộc $\\Delta x$'], ans: 1, exp: 'Vì tích $\\Delta x\\cdot\\Delta p_x \\ge \\frac{\\hbar}{2}$ nên $\\Delta x$ giảm thì $\\Delta p_x$ bắt buộc phải tăng.' },
  { ch: 8, q: 'Một hạt trong giếng thế 1 chiều vô hạn có năng lượng mức cơ bản $E_1 = 2\\text{ eV}$. Năng lượng của trạng thái kích thích thứ hai ($n = 3$) bằng:', opts: ['$6\\text{ eV}$', '$8\\text{ eV}$', '$18\\text{ eV}$', '$12\\text{ eV}$'], ans: 2, exp: 'Vì $E_n = n^2 E_1$ nên $E_3 = 3^2 \\times 2 = 18\\text{ eV}$.' },
  // Ch. 9 (+4)
  { ch: 9, q: 'Trong nguyên tử Hydro theo mẫu Bohr (bán kính quỹ đạo đầu $r_0 = 0{,}53\\text{ \\AA}$), bán kính quỹ đạo dừng ứng với trạng thái $n = 2$ là:', opts: ['$1{,}06\\text{ \\AA}$', '$2{,}12\\text{ \\AA}$', '$4{,}77\\text{ \\AA}$', '$0{,}265\\text{ \\AA}$'], ans: 1, exp: '$r_n = n^2 r_0 \\implies r_2 = 2^2 \\times 0{,}53 = 2{,}12\\text{ \\AA}$.' },
  { ch: 9, q: 'Để ion hóa nguyên tử Hydro đang ở trạng thái kích thích thứ nhất ($n = 2$, $E_2 = -3{,}4\\text{ eV}$), cần cung cấp năng lượng tối thiểu là:', opts: ['$13{,}6\\text{ eV}$', '$10{,}2\\text{ eV}$', '$3{,}4\\text{ eV}$', '$1{,}51\\text{ eV}$'], ans: 2, exp: 'Ion hóa là đưa electron từ $n = 2$ lên $n = \\infty$ ($E_\\infty = 0$): $\\Delta E = 0 - (-3{,}4) = 3{,}4\\text{ eV}$.' },
  { ch: 9, q: 'Phân lớp ứng với số lượng tử quỹ đạo $l = 2$ (phân lớp $d$) chứa được tối đa bao nhiêu electron?', opts: ['$2$', '$6$', '$10$', '$14$'], ans: 2, exp: 'Số trạng thái tối đa của phân lớp $l$ là $2(2l + 1) = 2(2\\cdot 2 + 1) = 10$ electron.' },
  { ch: 9, q: 'Tại nhiệt độ không tuyệt đối $T = 0\\text{ K}$, hàm phân bố Fermi–Dirac $f(E)$ có giá trị như thế nào?', opts: ['$f(E) = 0{,}5$ với mọi $E$', '$f(E) = 1$ khi $E < E_F$ và $f(E) = 0$ khi $E > E_F$', '$f(E) = 0$ khi $E < E_F$ và $f(E) = 1$ khi $E > E_F$', '$f(E) = 0$ với mọi $E$'], ans: 1, exp: 'Ở $T = 0\\text{ K}$, mọi mức năng lượng dưới mức Fermi $E_F$ đều bị lấp đầy hoàn toàn ($f = 1$) và trên $E_F$ đều trống ($f = 0$).' },
  // Ch. 10 (+4)
  { ch: 10, q: 'Khi pha tạp một lượng nhỏ nguyên tử Bo (B, hóa trị III) vào tinh thể Silic (Si, hóa trị IV), ta thu được:', opts: ['Bán dẫn loại N, tạp chất donor', 'Bán dẫn loại P, tạp chất acceptor, hạt tải đa số là lỗ trống', 'Bán dẫn thuần', 'Chất siêu dẫn'], ans: 1, exp: 'Nguyên tử Bo thiếu 1 electron liên kết nên nhận electron từ mạng Si tạo lỗ trống → bán dẫn loại P (tạp chất acceptor).' },
  { ch: 10, q: 'Khi nhiệt độ tăng, điện trở suất của <strong>kim loại</strong> và <strong>bán dẫn thuần</strong> thay đổi lần lượt như thế nào?', opts: ['Cả hai đều tăng', 'Cả hai đều giảm', 'Kim loại tăng, bán dẫn thuần giảm mạnh', 'Kim loại giảm, bán dẫn thuần tăng'], ans: 2, exp: 'Ở kim loại, dao động nhiệt mạng tăng làm cản trở electron → điện trở tăng; ở bán dẫn thuần, nồng độ hạt tải tăng theo hàm mũ → điện trở giảm mạnh.' },
  { ch: 10, q: 'Một mẫu bán dẫn loại N có nồng độ electron $n = 10^{22}\\text{ m}^{-3}$ và độ linh động $\\mu_e = 0{,}1\\text{ m}^2/(\\text{V}\\cdot\\text{s})$ (bỏ qua đóng góp của lỗ trống). Độ dẫn điện $\\sigma$ của mẫu là:', opts: ['$16\\text{ S/m}$', '$160\\text{ S/m}$', '$1600\\text{ S/m}$', '$1{,}6\\text{ S/m}$'], ans: 1, exp: '$\\sigma \\approx n e \\mu_e = 10^{22}\\times 1{,}6\\times 10^{-19}\\times 0{,}1 = 160\\text{ S/m}$.' },
  { ch: 10, q: 'Trong bán dẫn thuần (tinh khiết) ở trạng thái cân bằng nhiệt, mối quan hệ giữa nồng độ electron dẫn $n$ và nồng độ lỗ trống $p$ là:', opts: ['$n \\gg p$', '$p \\gg n$', '$n = p = n_i$', '$n + p = 0$'], ans: 2, exp: 'Trong bán dẫn thuần, mỗi electron nhảy lên vùng dẫn đều để lại đúng một lỗ trống ở vùng hóa trị nên $n = p = n_i$.' }
];

// 10 bài tập tính toán tự giải (bổ trợ rèn tốc độ bấm máy cho đề 50 câu trắc nghiệm)
const VL2_ESSAYS = [
  {
    id: 'e1', ch: 1, part: 1,
    title: 'Bài TL1 (Ch. 1) — Mạch dao động LC & Hiệu ứng Doppler',
    problem: 'Một nguồn âm phát ra sóng âm tần số $f = 500\\text{ Hz}$ chuyển động lại gần một người quan sát đứng yên với vận tốc $v_s = 20\\text{ m/s}$. Biết vận tốc truyền âm trong không khí là $v = 340\\text{ m/s}$.<br/>a) Tính tần số $f\'$ mà người quan sát nghe được.<br/>b) Nếu người quan sát đồng thời chạy lại gần nguồn âm với vận tốc $v_o = 10\\text{ m/s}$ thì tần số nghe được $f\'\'$ bằng bao nhiêu?',
    checkLabel: 'Nhập đáp số câu b) $f\'\'$ (Hz):',
    ans: 546.875, tol: 1.5, unit: 'Hz',
    steps: [
      '<strong>Bước 1 — Công thức hiệu ứng Doppler cho sóng âm:</strong> $$f\' = f\\,\\frac{v \\pm v_o}{v \\mp v_s}$$ (Nguồn và người thu tiến lại gần nhau → tử số lấy dấu $+$, mẫu số lấy dấu $-$).',
      '<strong>Bước 2 — Câu a (người quan sát đứng yên, $v_o = 0$):</strong> $$f\' = 500\\cdot\\frac{340}{340 - 20} = 500\\cdot\\frac{340}{320} = 531{,}25\\text{ Hz}.$$',
      '<strong>Bước 3 — Câu b (người quan sát chạy lại gần, $v_o = 10\\text{ m/s}$):</strong> $$f\'\' = 500\\cdot\\frac{340 + 10}{340 - 20} = 500\\cdot\\frac{350}{320} = 546{,}875\\text{ Hz}.$$'
    ],
    note: 'Nhớ kiểm tra tính hợp lý vật lý: khi tiến lại gần nhau thì $f\' > f$ và $f\'\' > f\'$.'
  },
  {
    id: 'e2', ch: 2, part: 1,
    title: 'Bài TL2 (Ch. 2) — Giao thoa khe Young & Bản mỏng thủy tinh',
    problem: 'Trong thí nghiệm khe Young, khoảng cách hai khe là $l = 1\\text{ mm}$, khoảng cách từ hai khe đến màn là $D = 2\\text{ m}$, bước sóng ánh sáng đơn sắc là $\\lambda = 0{,}5\\,\\mu\\text{m}$.<br/>a) Tính khoảng vân $i$ và vị trí vân sáng bậc 3.<br/>b) Đặt một bản thủy tinh mỏng chiết suất $n = 1{,}5$, bề dày $e = 10\\,\\mu\\text{m}$ chắn trước khe $S_1$. Hỏi hệ vân dịch chuyển theo chiều nào và một đoạn $\\Delta x$ bằng bao nhiêu (mm)?',
    checkLabel: 'Nhập độ dịch chuyển $\\Delta x$ (mm):',
    ans: 10, tol: 0.2, unit: 'mm',
    steps: [
      '<strong>Bước 1 — Đổi đơn vị về SI (hoặc mm, $\\mu$m đồng bộ):</strong> $l = 10^{-3}\\text{ m}$, $D = 2\\text{ m}$, $\\lambda = 0{,}5\\times 10^{-6}\\text{ m}$, $e = 10\\times 10^{-6}\\text{ m}$.',
      '<strong>Bước 2 — Câu a:</strong> Khoảng vân: $$i = \\frac{\\lambda D}{l} = \\frac{0{,}5\\times 10^{-6} \\times 2}{10^{-3}} = 10^{-3}\\text{ m} = 1\\text{ mm}.$$ Vị trí vân sáng bậc 3: $x_{s3} = \\pm 3i = \\pm 3\\text{ mm}$.',
      '<strong>Bước 3 — Câu b:</strong> Khi đặt bản mỏng trước khe $S_1$, hệ vân dịch chuyển <strong>về phía khe $S_1$</strong> một đoạn: $$\\Delta x = \\frac{(n - 1)eD}{l} = \\frac{(1{,}5 - 1)\\times 10\\times 10^{-6}\\times 2}{10^{-3}} = 0{,}01\\text{ m} = 10\\text{ mm}.$$'
    ],
    note: 'Số vân dịch chuyển qua điểm $O$ cũ là $N = \\frac{\\Delta x}{i} = \\frac{(n-1)e}{\\lambda} = 10$ vân.'
  },
  {
    id: 'e3', ch: 2, part: 1,
    title: 'Bài TL3 (Ch. 2) — Hệ vân tròn Newton (Ánh sáng phản xạ)',
    problem: 'Chiếu chùm sáng đơn sắc bước sóng $\\lambda = 0{,}6\\,\\mu\\text{m}$ vuông góc với hệ thống tạo vân tròn Newton trong không khí. Bán kính cong của mặt cầu thấu kính là $R = 15\\text{ m}$.<br/>a) Tính bán kính vân tối thứ 4 (không kể tâm tối $k = 0$).<br/>b) Tính khoảng cách giữa vân tối thứ 4 và vân tối thứ 9 (mm).',
    checkLabel: 'Nhập khoảng cách $r_9 - r_4$ (mm):',
    ans: 3, tol: 0.1, unit: 'mm',
    steps: [
      '<strong>Bước 1 — Công thức bán kính vân tối bậc $k$ (phản xạ trong không khí, $n = 1$):</strong> $$r_k = \\sqrt{k\\lambda R}$$',
      '<strong>Bước 2 — Câu a ($k = 4$):</strong> $$r_4 = \\sqrt{4 \\times 0{,}6\\times 10^{-6} \\times 15} = \\sqrt{36\\times 10^{-6}} = 6\\times 10^{-3}\\text{ m} = 6\\text{ mm}.$$',
      '<strong>Bước 3 — Câu b ($k = 9$):</strong> $$r_9 = \\sqrt{9 \\times 0{,}6\\times 10^{-6} \\times 15} = \\sqrt{81\\times 10^{-6}} = 9\\text{ mm} \\implies \\Delta r = r_9 - r_4 = 9 - 6 = 3\\text{ mm}.$$'
    ],
    note: 'Chú ý: nếu đề cho bán kính trong môi trường chất lỏng chiết suất $n$ thì $r_k = \\sqrt{\\frac{k\\lambda R}{n}}$.'
  },
  {
    id: 'e4', ch: 3, part: 1,
    title: 'Bài TL4 (Ch. 3) — Cách tử nhiễu xạ',
    problem: 'Chiếu chùm sáng đơn sắc có bước sóng $\\lambda = 0{,}6\\,\\mu\\text{m}$ vuông góc vào một cách tử nhiễu xạ có $500\\text{ vạch/mm}$.<br/>a) Tính chu kỳ cách tử $d$ ($\\mu\\text{m}$) và góc nhiễu xạ $\\varphi_1$ của cực đại chính bậc 1.<br/>b) Xác định bậc cực đại chính lớn nhất và tổng số cực đại chính quan sát được trên màn.',
    checkLabel: 'Nhập góc nhiễu xạ $\\varphi_1$ (độ):',
    ans: 17.46, tol: 0.4, unit: 'độ',
    steps: [
      '<strong>Bước 1 — Tính chu kỳ cách tử $d$:</strong> $$d = \\frac{1}{N} = \\frac{1\\text{ mm}}{500} = 2\\times 10^{-3}\\text{ mm} = 2\\,\\mu\\text{m}.$$',
      '<strong>Bước 2 — Điều kiện cực đại chính ($d\\sin\\varphi = k\\lambda$):</strong> Với $k = 1$: $$\\sin\\varphi_1 = \\frac{1\\cdot 0{,}6}{2} = 0{,}3 \\implies \\varphi_1 = \\arcsin(0{,}3) \\approx 17{,}46^\\circ.$$',
      '<strong>Bước 3 — Bậc cực đại lớn nhất &amp; tổng số cực đại chính:</strong> Vì $|\\sin\\varphi| \\le 1$: $$k_{\\max} = \\left\\lfloor \\frac{d}{\\lambda} \\right\\rfloor = \\left\\lfloor \\frac{2}{0{,}6} \\right\\rfloor = \\lfloor 3{,}33 \\rfloor = 3.$$ Tổng số cực đại chính (gồm bậc $0$ và $\\pm 1, \\pm 2, \\pm 3$): $N_{\\text{CĐ}} = 2k_{\\max} + 1 = 7$.'
    ],
    note: 'Bấm Casio nhớ để chế độ Deg (D) khi tính $\\arcsin(0{,}3)$!'
  },
  {
    id: 'e5', ch: 5, part: 1,
    title: 'Bài TL5 (Ch. 5) — Định luật Malus & Góc Brewster',
    problem: 'Chiếu một chùm ánh sáng tự nhiên có cường độ $I_0 = 80\\text{ W/m}^2$ đi qua một kính phân cực $P_1$ rồi qua kính phân tích $P_2$. Biết góc giữa quang trục của $P_1$ và $P_2$ là $\\alpha = 30^\\circ$ (bỏ qua sự hấp thụ và phản xạ của kính).<br/>a) Tính cường độ ánh sáng $I_1$ sau khi qua $P_1$ và $I_2$ sau khi qua $P_2$.<br/>b) Cần xoay $P_2$ để góc $\\alpha$ bằng bao nhiêu độ thì cường độ ló ra giảm còn $I_2\' = 10\\text{ W/m}^2$?',
    checkLabel: 'Nhập cường độ $I_2$ ở câu a) ($\\text{W/m}^2$):',
    ans: 30, tol: 0.5, unit: 'W/m²',
    steps: [
      '<strong>Bước 1 — Ánh sáng tự nhiên qua kính phân cực $P_1$:</strong> Cường độ giảm một nửa: $$I_1 = \\frac{I_0}{2} = \\frac{80}{2} = 40\\text{ W/m}^2.$$',
      '<strong>Bước 2 — Áp dụng định luật Malus qua kính phân tích $P_2$:</strong> $$I_2 = I_1\\cos^2 30^\\circ = 40\\cdot\\left(\\frac{\\sqrt{3}}{2}\\right)^2 = 40\\cdot\\frac{3}{4} = 30\\text{ W/m}^2.$$',
      '<strong>Bước 3 — Câu b:</strong> $$I_2\' = I_1\\cos^2\\alpha\' = 10 \\implies \\cos^2\\alpha\' = \\frac{10}{40} = \\frac{1}{4} \\implies \\cos\\alpha\' = \\frac{1}{2} \\implies \\alpha\' = 60^\\circ.$$'
    ],
    note: 'Nếu đề cho mỗi kính có hệ số hấp thụ (hoặc mất mát $k\\%$) thì nhân thêm $(1 - k\\%)$ sau mỗi kính.'
  },
  {
    id: 'e6', ch: 6, part: 2,
    title: 'Bài TL6 (Ch. 6) — Thuyết tương đối hẹp Einstein',
    problem: 'Một hạt electron có khối lượng nghỉ $m_0 = 9{,}1\\times 10^{-31}\\text{ kg}$ ($m_0 c^2 = 0{,}511\\text{ MeV}$) chuyển động với vận tốc $v = 0{,}8c$.<br/>a) Tính hệ số Lorentz $\\gamma$ và khối lượng tương đối tính $m$.<br/>b) Tính năng lượng toàn phần $E$ và động năng $W_d$ của electron theo đơn vị $\\text{MeV}$.',
    checkLabel: 'Nhập động năng $W_d$ (MeV):',
    ans: 0.3407, tol: 0.01, unit: 'MeV',
    steps: [
      '<strong>Bước 1 — Hệ số Lorentz $\\gamma$:</strong> $$\\gamma = \\frac{1}{\\sqrt{1 - (v/c)^2}} = \\frac{1}{\\sqrt{1 - 0{,}8^2}} = \\frac{1}{0{,}6} = \\frac{5}{3} \\approx 1{,}6667.$$',
      '<strong>Bước 2 — Khối lượng tương đối tính:</strong> $$m = \\gamma m_0 = \\frac{5}{3}\\times 9{,}1\\times 10^{-31} \\approx 1{,}5167\\times 10^{-30}\\text{ kg}.$$',
      '<strong>Bước 3 — Năng lượng toàn phần &amp; Động năng:</strong> $$E = \\gamma m_0 c^2 = \\frac{5}{3}\\times 0{,}511 \\approx 0{,}8517\\text{ MeV}$$ $$W_d = (\\gamma - 1)m_0 c^2 = \\frac{2}{3}\\times 0{,}511 \\approx 0{,}3407\\text{ MeV}.$$'
    ],
    note: 'Ghi nhớ $m_e c^2 \\approx 0{,}511\\text{ MeV}$ giúp tính cực nhanh mà không cần đổi qua Joule rồi chia lại.'
  },
  {
    id: 'e7', ch: 7, part: 2,
    title: 'Bài TL7 (Ch. 7) — Bức xạ nhiệt & Hiệu ứng quang điện',
    problem: 'Một lò nung có lỗ nhỏ coi như vật đen tuyệt đối ở nhiệt độ $t = 1227^\\circ\\text{C}$.<br/>a) Tính bước sóng ứng với cực đại năng suất phát xạ $\\lambda_m$ ($\\mu\\text{m}$) và năng suất phát xạ toàn phần $R_T$ ($\\text{kW/m}^2$).<br/>b) Biết diện tích lỗ lò là $S = 10\\text{ cm}^2$, tính công suất bức xạ $P$ qua lỗ lò (W).',
    checkLabel: 'Nhập công suất bức xạ $P$ (W):',
    ans: 287.04, tol: 5, unit: 'W',
    steps: [
      '<strong>Bước 1 — Đổi sang nhiệt độ tuyệt đối Kelvin:</strong> $$T = 1227 + 273 = 1500\\text{ K}.$$',
      '<strong>Bước 2 — Định luật Wien &amp; Stefan–Boltzmann:</strong> $$\\lambda_m = \\frac{b}{T} = \\frac{2{,}898\\times 10^{-3}}{1500} = 1{,}932\\times 10^{-6}\\text{ m} = 1{,}932\\,\\mu\\text{m}$$ $$R_T = \\sigma T^4 = 5{,}67\\times 10^{-8} \\times 1500^4 = 2{,}8704\\times 10^5\\text{ W/m}^2 = 287{,}04\\text{ kW/m}^2.$$',
      '<strong>Bước 3 — Công suất bức xạ qua diện tích $S = 10\\text{ cm}^2 = 10^{-3}\\text{ m}^2$:</strong> $$P = R_T \\cdot S = 2{,}8704\\times 10^5 \\times 10^{-3} = 287{,}04\\text{ W}.$$'
    ],
    note: 'Lỗi hay gặp nhất ở bài này: quên cộng $273$ để đổi $^\\circ\\text{C} \\to \\text{K}$ và quên đổi $\\text{cm}^2 \\to \\text{m}^2$ (nhân $10^{-4}$).'
  },
  {
    id: 'e8', ch: 7, part: 2,
    title: 'Bài TL8 (Ch. 7) — Hiệu ứng tán xạ Compton',
    problem: 'Chiếu chùm tia X có bước sóng $\\lambda = 0{,}05\\text{ nm}$ ($5\\times 10^{-11}\\text{ m}$) vào tinh thể graphit. Tia X tán xạ Compton dưới góc $\\theta = 60^\\circ$.<br/>a) Tính bước sóng $\\lambda\'$ của tia X sau khi tán xạ (pm).<br/>b) Tính động năng $W_d$ của electron giật lùi (keV).',
    checkLabel: 'Nhập bước sóng tán xạ $\\lambda\'$ (pm):',
    ans: 51.213, tol: 0.2, unit: 'pm',
    steps: [
      '<strong>Bước 1 — Công thức Compton:</strong> $$\\Delta\\lambda = \\lambda_C(1 - \\cos 60^\\circ) = 2{,}426\\times 10^{-12}\\cdot(1 - 0{,}5) = 1{,}213\\times 10^{-12}\\text{ m} = 1{,}213\\text{ pm}.$$',
      '<strong>Bước 2 — Bước sóng sau tán xạ:</strong> $$\\lambda\' = \\lambda + \\Delta\\lambda = 50 + 1{,}213 = 51{,}213\\text{ pm} = 5{,}1213\\times 10^{-11}\\text{ m}.$$',
      '<strong>Bước 3 — Bảo toàn năng lượng tìm động năng electron giật lùi:</strong> $$W_d = hc\\left(\\frac{1}{\\lambda} - \\frac{1}{\\lambda\'}\\right) = 6{,}625\\times 10^{-34}\\cdot 3\\times 10^8\\left(\\frac{1}{5\\times 10^{-11}} - \\frac{1}{5{,}1213\\times 10^{-11}}\\right) \\approx 9{,}41\\times 10^{-17}\\text{ J} \\approx 0{,}588\\text{ keV}.$$'
    ],
    note: 'Nhớ $1\\text{ nm} = 1000\\text{ pm} = 10^{-9}\\text{ m}$; bước sóng Compton $\\lambda_C = 2{,}426\\text{ pm}$.'
  },
  {
    id: 'e9', ch: 8, part: 2,
    title: 'Bài TL9 (Ch. 8) — Sóng de Broglie & Giếng thế 1 chiều',
    problem: 'Một electron được gia tốc từ trạng thái đứng yên qua hiệu điện thế $U = 100\\text{ V}$.<br/>a) Tính bước sóng de Broglie $\\lambda$ của electron (\\AA, với $1\\text{ \\AA} = 10^{-10}\\text{ m}$).<br/>b) Một electron khác bị nhốt trong giếng thế 1 chiều vô hạn bề rộng $a = 0{,}2\\text{ nm}$. Tính năng lượng mức cơ bản $E_1$ (eV).',
    checkLabel: 'Nhập năng lượng mức cơ bản $E_1$ (eV):',
    ans: 9.42, tol: 0.3, unit: 'eV',
    steps: [
      '<strong>Bước 1 — Bước sóng de Broglie (phi tương đối tính vì $100\\text{ eV} \\ll 0{,}511\\text{ MeV}$):</strong> $$\\lambda = \\frac{h}{\\sqrt{2m_e e U}} = \\frac{6{,}625\\times 10^{-34}}{\\sqrt{2\\times 9{,}1\\times 10^{-31}\\times 1{,}6\\times 10^{-19}\\times 100}} \\approx 1{,}227\\times 10^{-10}\\text{ m} = 1{,}227\\text{ \\AA}.$$',
      '<strong>Bước 2 — Năng lượng mức cơ bản ($n = 1$) trong giếng thế 1D bề rộng $a = 2\\times 10^{-10}\\text{ m}$:</strong> $$E_1 = \\frac{1^2\\cdot h^2}{8 m_e a^2} = \\frac{(6{,}625\\times 10^{-34})^2}{8\\times 9{,}1\\times 10^{-31}\\times (2\\times 10^{-10})^2} \\approx 1{,}507\\times 10^{-18}\\text{ J}.$$',
      '<strong>Bước 3 — Đổi sang eV:</strong> $$E_1 = \\frac{1{,}507\\times 10^{-18}}{1{,}6\\times 10^{-19}} \\approx 9{,}42\\text{ eV}.$$'
    ],
    note: 'Mẹo nhẩm nhanh de Broglie cho electron (phi tương đối tính): $\\lambda(\\text{\\AA}) \\approx \\frac{12{,}27}{\\sqrt{U(\\text{V})}}$.'
  },
  {
    id: 'e10', ch: 9, part: 2,
    title: 'Bài TL10 (Ch. 9–10) — Quang phổ Hydro & Độ dẫn bán dẫn',
    problem: 'a) Tính bước sóng vạch quang phổ dài nhất trong dãy Balmer ($n = 3 \\to m = 2$) của nguyên tử Hydro (nm).<br/>b) Một mẫu Silic bán dẫn loại N có nồng độ electron dẫn $n = 5\\times 10^{21}\\text{ m}^{-3}$ và độ linh động electron $\\mu_e = 0{,}13\\text{ m}^2/(\\text{V}\\cdot\\text{s})$. Tính độ dẫn điện $\\sigma$ ($\\text{S/m}$) và điện trở suất $\\rho$ ($\\Omega\\cdot\\text{m}$) của mẫu.',
    checkLabel: 'Nhập độ dẫn điện $\\sigma$ (S/m):',
    ans: 104, tol: 2, unit: 'S/m',
    steps: [
      '<strong>Bước 1 — Câu a (Dãy Balmer, $3 \\to 2$):</strong> $$\\frac{1}{\\lambda} = R_H\\left(\\frac{1}{2^2} - \\frac{1}{3^2}\\right) = 1{,}097\\times 10^7\\cdot\\frac{5}{36} \\approx 1{,}5236\\times 10^6\\text{ m}^{-1} \\implies \\lambda \\approx 656{,}3\\text{ nm}.$$',
      '<strong>Bước 2 — Câu b (Bán dẫn loại N nên $n \\gg p$, $\\sigma \\approx n e \\mu_e$):</strong> $$\\sigma \\approx 5\\times 10^{21} \\times 1{,}6\\times 10^{-19} \\times 0{,}13 = 104\\text{ S/m}.$$',
      '<strong>Bước 3 — Điện trở suất $\\rho$:</strong> $$\\rho = \\frac{1}{\\sigma} = \\frac{1}{104} \\approx 9{,}62\\times 10^{-3}\\,\\Omega\\cdot\\text{m}.$$'
    ],
    note: 'Kiểm tra đơn vị: $\\text{m}^{-3} \\times \\text{C} \\times \\text{m}^2/(\\text{V}\\cdot\\text{s}) = \\text{A}/(\\text{V}\\cdot\\text{m}) = \\text{S/m}$.'
  }
];
