/* ==================== CHẾ ĐỘ ÔN CÁC DẠNG THEO ĐỀ CƯƠNG PDF ==================== */
/* Bám sát 100% file De_cuong_on_tap_Tin_hieu_va_he_thong.pdf (Phần 1 Lý thuyết + Phần 2: 4 Dạng BT) */

const PDF_THEORY_QUIZ = [
  {
    id: "pq1",
    topic: "Mục 1.1 · Các loại tín hiệu",
    question: "Tín hiệu $x(t) = e^{-3t}u(t+2)$ thuộc loại nào sau đây?",
    options: [
      "Tín hiệu liên tục, nhân quả",
      "Tín hiệu liên tục, phi nhân quả",
      "Tín hiệu rời rạc, nhân quả",
      "Tín hiệu số, phi nhân quả"
    ],
    answer: 1,
    explain: "$x(t)$ xác định với mọi $t \\in \\mathbb{R}$ (liên tục) và khác $0$ trên $[-2, 0)$ tức $t < 0$, nên là <b>phi nhân quả</b>."
  },
  {
    id: "pq2",
    topic: "Mục 1.1 · Các loại tín hiệu",
    question: "Sự khác biệt cốt lõi giữa <b>tín hiệu rời rạc</b> và <b>tín hiệu số</b> là gì?",
    options: [
      "Tín hiệu rời rạc chỉ có giá trị dương, tín hiệu số có cả âm và dương",
      "Tín hiệu số rời rạc cả thời gian lẫn biên độ (lượng tử hóa), còn tín hiệu rời rạc có thể có biên độ liên tục",
      "Tín hiệu rời rạc là phi nhân quả, tín hiệu số là nhân quả",
      "Hai khái niệm hoàn toàn giống nhau"
    ],
    answer: 1,
    explain: "Tín hiệu rời rạc: rời rạc theo thời gian $n \\in \\mathbb{Z}$, biên độ có thể là số thực bất kỳ. Tín hiệu số: rời rạc cả thời gian và biên độ (đã lượng tử hóa, biểu diễn bằng bit)."
  },
  {
    id: "pq3",
    topic: "Mục 1.2 · Tính chất hệ thống",
    question: "Hệ thống $y(t) = 2x(t) + 3$ có tính chất tuyến tính không?",
    options: [
      "Có, vì phương trình bậc nhất theo $x(t)$",
      "Không, vì không thỏa mãn tính đồng nhất và $x(t)=0 \\not\\Rightarrow y(t)=0$",
      "Có, nếu $x(t)$ là tín hiệu nhân quả",
      "Không thể xác định"
    ],
    answer: 1,
    explain: "Với $x(t) \\equiv 0$, đầu ra $y(t) = 3 \\ne 0$ (vi phạm điều kiện cần của hệ tuyến tính $T\\{0\\}=0$, và $T\\{ax\\} = 2ax+3 \\ne a(2x+3)$)."
  },
  {
    id: "pq4",
    topic: "Mục 1.2 · Tính chất hệ thống",
    question: "Điều kiện cần và đủ để hệ thống LTI rời rạc ổn định BIBO là gì?",
    options: [
      "$h[n] = 0$ với mọi $n < 0$",
      "$\\sum_{n=-\\infty}^{\\infty} |h[n]| < \\infty$",
      "$\\lim_{n\\to\\infty} h[n] = 0$",
      "$\\sum_{n=-\\infty}^{\\infty} h[n] = 1$"
    ],
    answer: 1,
    explain: "Hệ LTI rời rạc ổn định BIBO $\\iff$ đáp ứng xung khả tổng tuyệt đối: $\\sum_{n=-\\infty}^{\\infty} |h[n]| < \\infty$."
  },
  {
    id: "pq5",
    topic: "Mục 1.3 · Phép biến đổi & ROC",
    question: "Hệ LTI rời rạc có $H(z) = \\frac{1}{(1-0{,}5z^{-1})(1-2z^{-1})}$. Để hệ <b>ổn định BIBO</b>, ROC phải là miền nào?",
    options: [
      "$|z| > 2$ (hệ nhân quả)",
      "$0{,}5 < |z| < 2$ (hệ hai phía, phi nhân quả)",
      "$|z| < 0{,}5$ (hệ phản nhân quả)",
      "Không tồn tại ROC nào làm hệ ổn định"
    ],
    answer: 1,
    explain: "Hệ ổn định BIBO $\\iff$ ROC chứa đường tròn đơn vị $|z|=1$. Chỉ có hình vành khăn $0{,}5 < |z| < 2$ chứa $|z|=1$ (nhưng hệ không nhân quả)."
  },
  {
    id: "pq6",
    topic: "Mục 1.3 · Phép biến đổi & ROC",
    question: "Với hệ LTI <b>nhân quả</b> rời rạc có các điểm cực $p_i$, điều kiện để hệ <b>đồng thời ổn định BIBO</b> là gì?",
    options: [
      "$\\text{Re}(p_i) < 0$ với mọi $i$",
      "$|p_i| < 1$ với mọi $i$ (tất cả điểm cực nằm trong đường tròn đơn vị)",
      "$|p_i| > 1$ với mọi $i$",
      "ROC không chứa điểm $z = \\infty$"
    ],
    answer: 1,
    explain: "Hệ nhân quả có ROC $|z| > r_{\\max}$. Để ROC chứa $|z|=1$ thì $r_{\\max} < 1 \\iff |p_i| < 1$ với mọi cực $p_i$. (Lưu ý: $\\text{Re}(p_i)<0$ là của Laplace liên tục!)."
  },
  {
    id: "pq7",
    topic: "Mục 1.4 · Hệ LTI & Tích chập",
    question: "Nếu $x[n]$ dài $M$ mẫu và $h[n]$ dài $N$ mẫu, thì tích chập $y[n] = x[n] * h[n]$ dài bao nhiêu mẫu?",
    options: [
      "$\\max(M, N)$",
      "$M + N$",
      "$M + N - 1$",
      "$M \\cdot N$"
    ],
    answer: 2,
    explain: "Nếu $x[n]$ khác 0 trên $[n_1, n_2]$ (dài $M$) và $h[n]$ trên $[m_1, m_2]$ (dài $N$) thì $y[n]$ nằm trên $[n_1+m_1, n_2+m_2]$, có độ dài $M + N - 1$."
  },
  {
    id: "pq8",
    topic: "Mục 1.4 · Hệ LTI & Tích chập",
    question: "Quan hệ nào sau đây biểu diễn đúng hệ LTI liên tục trong miền tần số / Laplace?",
    options: [
      "$Y(\\omega) = X(\\omega) * H(\\omega)$",
      "$Y(\\omega) = X(\\omega) \\cdot H(\\omega)$ và $Y(s) = X(s) \\cdot H(s)$",
      "$y(t) = x(t) \\cdot h(t)$",
      "$H(s) = X(s) / Y(s)$"
    ],
    answer: 1,
    explain: "Tích chập trong miền thời gian $y(t) = x(t)*h(t)$ tương ứng với phép <b>nhân đại số</b> trong miền tần số $Y(\\omega)=X(\\omega)H(\\omega)$ và miền Laplace $Y(s)=X(s)H(s)$."
  }
];

const PDF_DANG_META = {
  pdf_d1: {
    key: "pdf_d1",
    group: "BT1 · CTFT",
    badge: "Dạng 1 · Phần 2 PDF",
    title: "Biến đổi Fourier liên tục (CTFT) & Hệ LTI liên tục",
    subtitle: "Tra bảng $X(\\omega), H(\\omega) \\to$ Tìm $Y(\\omega) \\to$ Phổ biên độ $|Y(\\omega)|$ & Phổ pha $\\arg Y(\\omega) \\to$ Tìm $y(t)$",
    checklist: [
      "Tìm CTFT của tín hiệu vào $x(t)$ và đáp ứng xung $h(t)$ bằng cách tra bảng.",
      "Từ $X(\\omega)$ và $H(\\omega)$, xác định $Y(\\omega) = X(\\omega)H(\\omega)$.",
      "Tìm phổ biên độ $|Y(\\omega)|$ và phổ pha $\\arg Y(\\omega)$; chú ý dấu của $Y(\\omega)$ và các điểm phổ bằng $0$.",
      "Dùng CTFT ngược (tách phân thức) hoặc tích chập để tìm biểu thức tín hiệu ra $y(t)$."
    ],
    methodSteps: [
      { title: "Bước 1: Tra bảng CTFT", body: "Áp dụng các cặp cơ bản: $e^{-at}u(t) \\leftrightarrow \\frac{1}{a+j\\omega}\\ (a>0)$, $\\text{rect}(t/\\tau) \\leftrightarrow \\tau\\,\\text{Sa}(\\omega\\tau/2)$, $\\delta(t-t_0) \\leftrightarrow e^{-j\\omega t_0}$, kết hợp tính chất dịch thời gian $x(t-t_0) \\leftrightarrow e^{-j\\omega t_0}X(\\omega)$." },
      { title: "Bước 2: Tính phổ đầu ra $Y(\\omega)$", body: "Do hệ LTI nên $Y(\\omega) = X(\\omega)\\cdot H(\\omega)$. Nên giữ dạng tích nhân tử ở mẫu để dễ lấy biên độ/pha, đồng thời khai triển phần thực – phần ảo để kiểm tra dấu." },
      { title: "Bước 3: Tìm $|Y(\\omega)|$ và $\\arg Y(\\omega)$", body: "Dùng $|\\frac{A}{B}| = \\frac{|A|}{|B|}$ và $\\arg(AB)=\\arg A + \\arg B$. <b>Cực kỳ chú ý:</b> khi một thừa số thực (như $\\text{Sa}(\\cdot)$ hoặc $(ab-\\omega^2)$) đổi dấu sang âm, pha bị cộng/trừ $\\pi$; tại điểm $|Y(\\omega)|=0$ thì pha không xác định (nhảy bước $\\pm\\pi$)." },
      { title: "Bước 4: Biến đổi ngược tìm $y(t)$", body: "Tách phân thức đơn giản $\\frac{K}{(a+j\\omega)(b+j\\omega)} = \\frac{K}{b-a}\\left(\\frac{1}{a+j\\omega}-\\frac{1}{b+j\\omega}\\right)$, rồi tra ngược bảng. Luôn kèm $u(t)$ và kiểm tra nhanh $y(0^+)$!" }
    ],
    formulas: R`
      <ul>
        <li>$e^{-at}u(t) \xleftrightarrow{\mathcal{F}} \dfrac{1}{a+j\omega}\ (a>0)$</li>
        <li>$t\,e^{-at}u(t) \xleftrightarrow{\mathcal{F}} \dfrac{1}{(a+j\omega)^2}\ (a>0)$</li>
        <li>$e^{-a|t|} \xleftrightarrow{\mathcal{F}} \dfrac{2a}{a^2+\omega^2}\ (a>0)$</li>
        <li>$\text{rect}\!\left(\dfrac{t}{\tau}\right) \xleftrightarrow{\mathcal{F}} \tau\,\text{Sa}\!\left(\dfrac{\omega\tau}{2}\right),\ \text{Sa}(u)=\dfrac{\sin u}{u}$</li>
        <li>$\left|\dfrac{1}{a+j\omega}\right| = \dfrac{1}{\sqrt{a^2+\omega^2}},\quad \arg\!\left(\dfrac{1}{a+j\omega}\right) = -\arctan\!\left(\dfrac{\omega}{a}\right)$</li>
      </ul>
    `,
    pitfall: "Không viết $\\arg Y(\\omega) = -\\arctan(\\frac{\\text{Im}}{\\text{Re}})$ một cách máy móc khi $\\text{Re} < 0$ (vì $\\arctan$ chỉ cho góc trong $(-\\frac{\\pi}{2}, \\frac{\\pi}{2})$). Cách an toàn nhất là tách thành tổng các pha nhân tử $-\\arctan(\\omega/a) - \\arctan(\\omega/b)$!",
    staticIds: ["dc1", "dc2"]
  },
  pdf_d2: {
    key: "pdf_d2",
    group: "BT2 · DTFT",
    badge: "Dạng 2 · Phần 2 PDF",
    title: "Tích chập rời rạc & Biến đổi DTFT của hệ LTI rời rạc",
    subtitle: "Tính $y[n]=x[n]*h[n]$ từ tổng xung $\\to$ Tìm $X(e^{j\\omega}), H(e^{j\\omega}) \\to$ Nhân $Y(e^{j\\omega})$ & IDTFT kiểm chứng",
    checklist: [
      "Tính tích chập $y[n] = x[n] * h[n]$ khi $x[n]$ và $h[n]$ được biểu diễn bằng tổng các xung đơn vị.",
      "Tìm DTFT $X(e^{j\\omega})$ và $H(e^{j\\omega})$ trực tiếp từ biểu thức $x[n], h[n]$.",
      "Tính $Y(e^{j\\omega}) = X(e^{j\\omega})H(e^{j\\omega})$; khai triển thành tổng các lũy thừa $e^{-j\\omega n}$.",
      "Dùng DTFT ngược xác định lại $y[n]$ và đối chiếu khớp hoàn toàn với kết quả tích chập."
    ],
    methodSteps: [
      { title: "Bước 1: Liệt kê dãy mẫu & tính tích chập $y[n]$", body: "Dùng tính chất $\\delta[n-k]*\\delta[n-m] = \\delta[n-(k+m)]$ hoặc kẻ bảng nhân đa thức. Kiểm tra độ dài $L_y = L_x + L_h - 1$ và tổng mẫu $\\sum y[n] = (\\sum x[n])(\\sum h[n])$." },
      { title: "Bước 2: Viết DTFT $X(e^{j\\omega})$ và $H(e^{j\\omega})$", body: "Áp dụng trực tiếp định nghĩa $X(e^{j\\omega}) = \\sum_n x[n]e^{-j\\omega n}$, tức mỗi xung $c\\,\\delta[n-k]$ biến thành $c\\,e^{-jk\\omega}$." },
      { title: "Bước 3: Nhân đa thức tìm $Y(e^{j\\omega})$", body: "Nhân phân phối $Y(e^{j\\omega}) = X(e^{j\\omega})H(e^{j\\omega})$ rồi gom các số hạng có cùng bậc $e^{-jm\\omega}$." },
      { title: "Bước 4: DTFT ngược tìm lại $y[n]$", body: "Áp dụng $e^{-jm\\omega} \\xleftrightarrow{\\text{IDTFT}} \\delta[n-m]$. Khẳng định biểu thức $y[n]$ thu được trùng khớp 100% với Bước 1." }
    ],
    formulas: R`
      <ul>
        <li>$y[n] = x[n]*h[n] = \sum_{k=-\infty}^{\infty} x[k]\,h[n-k]$</li>
        <li>$\delta[n-k] * \delta[n-m] = \delta[n-(k+m)]$</li>
        <li>$X(e^{j\omega}) = \sum_{n=-\infty}^{\infty} x[n]\,e^{-j\omega n}$ (tuần hoàn chu kỳ $2\pi$)</li>
        <li>$c\,\delta[n-k] \xleftrightarrow{\text{DTFT}} c\,e^{-jk\omega}$</li>
        <li>Kiểm tra chéo nhanh: $\sum y[n] = Y(e^{j0}) = X(e^{j0})\cdot H(e^{j0}) = \left(\sum x[n]\right)\left(\sum h[n]\right)$</li>
      </ul>
    `,
    pitfall: "Nhầm dấu mũ khi viết DTFT (viết thành $e^{+jk\\omega}$ thay vì $e^{-jk\\omega}$ cho $\\delta[n-k]$) hoặc quên chỉ số âm nếu có $\\delta[n+1]$ ($\\leftrightarrow e^{+j\\omega}$).",
    staticIds: ["dc3", "dc4"]
  },
  pdf_d3: {
    key: "pdf_d3",
    group: "BT3 · Sơ đồ Z",
    badge: "Dạng 3 · Phần 2 PDF",
    title: "Sơ đồ khối Z, Cực – Zero, ROC & Ổn định BIBO hệ rời rạc",
    subtitle: "Đọc sơ đồ hồi tiếp $\\to H(z) \\to$ Cực/Zero & ROC $\\to$ Xét ổn định BIBO $\\to h[n]$ & PT sai phân",
    checklist: [
      "Từ sơ đồ khối có nhánh hồi tiếp, thiết lập biểu thức hàm truyền đạt $H(z)$ theo các khối thành phần.",
      "Xác định các điểm cực (poles), điểm không (zeros) và miền hội tụ ROC của $H(z)$.",
      "Dựa vào ROC, xét tính ổn định BIBO của hệ thống (ROC phải chứa đường tròn đơn vị $|z|=1$).",
      "Tìm đáp ứng xung $h[n]$ bằng biến đổi Z ngược và xác định phương trình sai phân mô tả hệ thống."
    ],
    methodSteps: [
      { title: "Bước 1: Đọc sơ đồ khối lập $H(z)$", body: "Gọi tín hiệu ra bộ cộng là $Y(z)$ (hoặc biến trung gian $W(z)$). Chú ý cực kỳ kỹ dấu $+$ / $-$ ở mỗi nhánh hồi tiếp vào bộ cộng! Rút ra $H(z) = \\frac{Y(z)}{X(z)}$ dưới cả hai dạng $z^{-1}$ và $z$." },
      { title: "Bước 2: Tìm điểm không (Zeros), điểm cực (Poles) & ROC", body: "Quy đổi $H(z)$ sang lũy thừa dương của $z$ để không bỏ sót điểm $0$ tại $z=0$! Tử $=0 \\Rightarrow$ zeros; Mẫu $=0 \\Rightarrow$ poles. Với hệ nhân quả: $\\text{ROC}: |z| > r_{\\max} = \\max_i |p_i|$." },
      { title: "Bước 3: Xét ổn định BIBO từ ROC", body: "Đối chiếu ROC với đường tròn đơn vị $|z|=1$. Nếu $|z|=1 \\subset \\text{ROC}$ (tức $r_{\\max} < 1$) $\\Rightarrow$ hệ <b>ổn định BIBO</b>; ngược lại ($r_{\\max} \\ge 1$) $\\Rightarrow$ <b>không ổn định</b>." },
      { title: "Bước 4: Biến đổi Z ngược $h[n]$ & PT sai phân", body: "Tách phân thức theo $z^{-1}$: $H(z) = \\frac{A}{1-p_1 z^{-1}} + \\frac{B}{1-p_2 z^{-1}} \\Rightarrow h[n] = (A p_1^n + B p_2^n)u[n]$. Nhân chéo $Y(z)/X(z)$ rồi thay $z^{-k}Y(z) \\to y[n-k]$ để viết PT sai phân." }
    ],
    formulas: R`
      <ul>
        <li>Hồi tiếp đơn: $H(z) = \dfrac{G(z)}{1 \mp G(z)F(z)}$ (dấu $-$ nếu hồi tiếp dương, $+$ nếu hồi tiếp âm)</li>
        <li>$a^n u[n] \xleftrightarrow{\mathcal{Z}} \dfrac{1}{1-az^{-1}} = \dfrac{z}{z-a},\quad \text{ROC: } |z|>|a|$</li>
        <li>$n\,a^n u[n] \xleftrightarrow{\mathcal{Z}} \dfrac{az^{-1}}{(1-az^{-1})^2},\quad \text{ROC: } |z|>|a|$</li>
        <li>Ổn định BIBO $\iff |z|=1 \subset \text{ROC}$ (hệ nhân quả $\iff |p_i| < 1\ \forall i$)</li>
        <li>$z^{-k}Y(z) \xleftrightarrow{\mathcal{Z}^{-1}} y[n-k]$</li>
      </ul>
    `,
    pitfall: "1) Bỏ quên điểm zero tại $z=0$ vì không quy đồng $z^{-1}$ sang lũy thừa dương $z$; 2) Kết luận ổn định mà không ghi rõ ROC chứa hay không chứa $|z|=1$; 3) Nhầm dấu khi chuyển vế lập PT sai phân.",
    staticIds: ["dc5", "dc6"]
  },
  pdf_d4: {
    key: "pdf_d4",
    group: "BT4 · Laplace",
    badge: "Dạng 4 · Phần 2 PDF",
    title: "Sơ đồ khối tích phân, PT vi phân & Biến đổi Laplace",
    subtitle: "Đọc sơ đồ bộ tích phân $\\to$ Lập PT vi phân $\\to$ Laplace (điều kiện nghỉ $=0$) $\\to x(t)=u(t) \\to$ Tìm $y(t)$",
    checklist: [
      "Từ sơ đồ khối gồm các bộ tích phân ($\\int$) và các nhánh hồi tiếp, thiết lập phương trình vi phân liên hệ $x(t)$ và $y(t)$.",
      "Với điều kiện nghỉ ban đầu ($y(0^-)=0, y'(0^-)=0$), biến đổi Laplace PT vi phân để tìm $Y(s)$.",
      "Khi $x(t) = u(t)$, xác định $Y(s)$, phân tích thành các phân thức đơn giản và dùng LT ngược tìm $y(t)$.",
      "Chú ý sử dụng đúng điều kiện đầu bằng $0$ và đúng dấu các hệ số hồi tiếp trên sơ đồ khối."
    ],
    methodSteps: [
      { title: "Bước 1: Đọc sơ đồ tích phân lập PT vi phân", body: "Đọc ngược từ đầu ra: sau bộ tích phân cuối là $y(t)$, trước nó là $y'(t)$, trước bộ tích phân đầu là $y''(t)$ (đầu ra bộ cộng). Viết phương trình tại bộ cộng rồi chuyển hết $y$ sang vế trái." },
      { title: "Bước 2: Biến đổi Laplace với điều kiện nghỉ $=0$", body: "Ghi rõ: do điều kiện nghỉ ban đầu $y(0^-)=0, y'(0^-)=0$ nên $\\mathcal{L}\\{y'(t)\\}=sY(s)$, $\\mathcal{L}\\{y''(t)\\}=s^2Y(s)$. Suy ra $Y(s) = H(s)X(s)$." },
      { title: "Bước 3: Thay $x(t)=u(t)$ & tách phân thức đơn giản", body: "Với $x(t)=u(t) \\Rightarrow X(s)=\\frac{1}{s}$. Phân tích mẫu thành nhân tử rồi dùng phương pháp che (Heaviside): $Y(s) = \\frac{A}{s} + \\frac{B}{s+\\alpha} + \\frac{C}{s+\\beta}$." },
      { title: "Bước 4: LT ngược tìm $y(t)$ & kiểm tra 2 giá trị biên", body: "Biến đổi ngược: $y(t) = (A + Be^{-\\alpha t} + Ce^{-\\beta t})u(t)$. Kiểm tra ngay: $y(0^+) = A+B+C$ phải bằng $0$ (với bậc mẫu hơn bậc tử $\\ge 2$) và $y(\\infty) = A = H(0)$!" }
    ],
    formulas: R`
      <ul>
        <li>Bộ tích phân: đầu vào $v(t) \xrightarrow{\int} \int v(t)\,dt \iff \text{nhân } \dfrac{1}{s}$ trong miền Laplace</li>
        <li>$\mathcal{L}\{y^{(k)}(t)\} = s^k Y(s)$ (khi điều kiện nghỉ ban đầu $=0$)</li>
        <li>$u(t) \xleftrightarrow{\mathcal{L}} \dfrac{1}{s},\quad e^{-at}u(t) \xleftrightarrow{\mathcal{L}} \dfrac{1}{s+a},\quad t\,e^{-at}u(t) \xleftrightarrow{\mathcal{L}} \dfrac{1}{(s+a)^2}$</li>
        <li>$e^{-at}\cos(\omega_0 t)u(t) \xleftrightarrow{\mathcal{L}} \dfrac{s+a}{(s+a)^2+\omega_0^2},\quad e^{-at}\sin(\omega_0 t)u(t) \xleftrightarrow{\mathcal{L}} \dfrac{\omega_0}{(s+a)^2+\omega_0^2}$</li>
        <li>Định lý giá trị đầu/cuối: $y(0^+) = \lim_{s\to\infty} sY(s)$, $y(\infty) = \lim_{s\to 0} sY(s)$</li>
      </ul>
    `,
    pitfall: "1) Gán nhầm đầu ra bộ cộng là $y(t)$ thay vì $y''(t)$; 2) Quên ghi dòng 'với điều kiện nghỉ ban đầu $y(0^-)=y'(0^-)=0$'; 3) Nhân thiếu $\\frac{1}{s}$ của $X(s)$ khi $x(t)=u(t)$.",
    staticIds: ["dc7", "dc8"]
  }
};

/* ==================== HELPERS TOÁN HỌC CHÍNH XÁC ==================== */
function _gcd(a, b) {
  a = Math.abs(Math.round(a));
  b = Math.abs(Math.round(b));
  while (b) { const t = b; b = a % b; a = t; }
  return a || 1;
}

function fmtFrac(num, den) {
  if (den < 0) { num = -num; den = -den; }
  if (num === 0) return "0";
  const g = _gcd(num, den);
  num = Math.round(num / g);
  den = Math.round(den / g);
  if (den === 1) return `${num}`;
  return num < 0 ? `-\\dfrac{${-num}}{${den}}` : `\\dfrac{${num}}{${den}}`;
}

function fmtSignedFrac(num, den, isFirst = false) {
  if (den < 0) { num = -num; den = -den; }
  const g = _gcd(num, den);
  num = Math.round(num / g);
  den = Math.round(den / g);
  const absN = Math.abs(num);
  const body = den === 1 ? `${absN}` : `\\dfrac{${absN}}{${den}}`;
  if (isFirst) return num < 0 ? `-${body}` : body;
  return num < 0 ? ` - ${body}` : ` + ${body}`;
}

function fmtDec(v) {
  const s = Number(v.toFixed(4)).toString();
  return s.replace(".", "{,}");
}

function fmtPolyTerm(coeff, varStr, isFirst) {
  if (coeff === 0) return "";
  const absC = Math.abs(coeff);
  const sign = coeff < 0 ? (isFirst ? "-" : " - ") : (isFirst ? "" : " + ");
  if (!varStr) return `${sign}${absC}`;
  const cStr = absC === 1 ? "" : `${absC}`;
  return `${sign}${cStr}${varStr}`;
}

/* ==================== BỘ SINH BÀI TẬP NGẪU NHIÊN 4 DẠNG ==================== */
const pdfModeState = {
  // active sub-tab inside each pdf_d1..pdf_d4: 'm1' | 'm2' | 'gen'
  subTab: { pdf_d1: "m1", pdf_d2: "m1", pdf_d3: "m1", pdf_d4: "m1" },
  // step reveal count per exercise/gen key
  stepCount: {},
  // generated problem cache
  genData: {},
  // self-check feedback cache
  checkMsg: {},
  // quiz answers for pdf_theory
  quizSelected: {},
  // hide/show theory answers drill mode
  theoryHideMode: false
};

function genPdfD1() {
  const pairs = [[1, 3], [1, 4], [2, 5], [2, 3], [1, 5], [3, 5], [2, 6], [1, 2], [3, 4]];
  const [a, b] = pairs[Math.floor(Math.random() * pairs.length)];
  const ks = [1, 2, 3, 4, 6];
  const K = ks[Math.floor(Math.random() * ks.length)];
  const kStr = K === 1 ? "" : `${K}`;
  const ab = a * b;
  const apb = a + b;
  const bma = b - a;
  const coeffLatex = fmtFrac(K, bma);
  const y0Val = K / ab;
  const w0Val = Math.sqrt(ab);

  return {
    id: "gen_d1",
    title: `Bài tự sinh: $x(t)=${kStr}e^{-${a}t}u(t)$, $h(t)=e^{-${b}t}u(t)$`,
    promptHtml: `
      <p>Cho hệ thống LTI liên tục có tín hiệu vào $x(t) = ${kStr}e^{-${a}t}u(t)$ và đáp ứng xung $h(t) = e^{-${b}t}u(t)$.</p>
      <ol>
        <li>Tìm $X(\\omega)$ và $H(\\omega)$ bằng cách tra bảng CTFT.</li>
        <li>Tìm $Y(\\omega)$, phổ biên độ $|Y(\\omega)|$ và phổ pha $\\arg Y(\\omega)$ (chú ý dấu của $\\text{Re}\\{Y(\\omega)\\}$ và điểm phổ bằng $0$).</li>
        <li>Dùng CTFT ngược tìm biểu thức tín hiệu ra $y(t)$.</li>
      </ol>
    `,
    hintHtml: `Tra bảng $e^{-\\alpha t}u(t) \\leftrightarrow \\frac{1}{\\alpha+j\\omega}$. Khi tách phân thức: $\\frac{${K}}{(${a}+j\\omega)(${b}+j\\omega)} = ${coeffLatex}\\left(\\frac{1}{${a}+j\\omega} - \\frac{1}{${b}+j\\omega}\\right)$.`,
    steps: [
      {
        title: "Bước 1: Tra bảng CTFT cho $x(t)$ và $h(t)$",
        html: `$$X(\\omega) = \\dfrac{${K}}{${a} + j\\omega}, \\qquad H(\\omega) = \\dfrac{1}{${b} + j\\omega}$$`
      },
      {
        title: "Bước 2: Xác định $Y(\\omega)$",
        html: `$$Y(\\omega) = X(\\omega)H(\\omega) = \\dfrac{${K}}{(${a}+j\\omega)(${b}+j\\omega)} = \\dfrac{${K}}{(${ab} - \\omega^2) + j${apb}\\omega}$$`
      },
      {
        title: "Bước 3: Phổ biên độ $|Y(\\omega)|$ và phổ pha $\\arg Y(\\omega)$",
        html: `
          <p><b>Phổ biên độ:</b> $|Y(\\omega)| = \\dfrac{${K}}{\\sqrt{(${a*a}+\\omega^2)(${b*b}+\\omega^2)}} > 0$ với mọi $\\omega \\in \\mathbb{R}$ (không có điểm phổ bằng $0$ hữu hạn; đạt cực đại $|Y(0)| = ${fmtFrac(K, ab)} \\approx ${fmtDec(y0Val)}$).</p>
          <p><b>Phổ pha:</b></p>
          $$\\arg Y(\\omega) = -\\arctan\\!\\left(\\dfrac{\\omega}{${a}}\\right) - \\arctan\\!\\left(\\dfrac{\\omega}{${b}}\\right)$$
          <p><i>Chú ý dấu phần thực:</i> $\\text{Re}\\{Y(\\omega)\\} = \\frac{${K}(${ab}-\\omega^2)}{(${a*a}+\\omega^2)(${b*b}+\\omega^2)}$ đổi dấu tại $|\\omega| = \\sqrt{${ab}} \\approx ${fmtDec(w0Val)}$ rad/s. Tại $\\omega = \\pm\\sqrt{${ab}}$, pha đi qua $\\mp\\frac{\\pi}{2}$; khi $|\\omega|>\\sqrt{${ab}}$, pha nằm ngoài $(-\\frac{\\pi}{2}, \\frac{\\pi}{2})$ và tiến tới $\\mp\\pi$.</p>
        `
      },
      {
        title: "Bước 4: Tách phân thức & Biến đổi CTFT ngược tìm $y(t)$",
        html: `
          $$Y(\\omega) = ${coeffLatex}\\left(\\dfrac{1}{${a}+j\\omega} - \\dfrac{1}{${b}+j\\omega}\\right)$$
          $$\\Rightarrow y(t) = ${coeffLatex}\\left(e^{-${a}t} - e^{-${b}t}\\right)u(t)$$
          <p><i>Kiểm tra nhanh:</i> $y(0^+) = 0$, $y(t) > 0$ với mọi $t > 0$ và $\\lim_{t\\to\\infty} y(t) = 0$.</p>
        `
      }
    ],
    checkFields: [
      { id: "y0", label: "Giá trị $|Y(0)|$ (số thập phân, vd 0.5)", expected: y0Val, tol: 0.02 },
      { id: "w0", label: "Tần số $\\omega_0 > 0$ để $\\text{Re}\\{Y(\\omega_0)\\}=0$ (rad/s)", expected: w0Val, tol: 0.03 },
      { id: "c", label: "Hệ số $C$ trong $y(t) = C(e^{-" + a + "t}-e^{-" + b + "t})u(t)$", expected: K / bma, tol: 0.02 }
    ]
  };
}

function genPdfD2() {
  const pool = [-2, -1, 1, 2, 3];
  const pick = () => pool[Math.floor(Math.random() * pool.length)];
  const x = [pick(), pick(), pick()];
  const h = [pick(), pick(), Math.random() < 0.5 ? pick() : 0];
  if (h[2] === 0) h.pop();
  const y = new Array(x.length + h.length - 1).fill(0);
  for (let i = 0; i < x.length; i++) {
    for (let j = 0; j < h.length; j++) y[i + j] += x[i] * h[j];
  }

  const seqToDelta = arr => {
    let out = "";
    arr.forEach((v, idx) => {
      if (v === 0) return;
      const d = idx === 0 ? "\\delta[n]" : `\\delta[n-${idx}]`;
      out += fmtPolyTerm(v, d, out === "");
    });
    return out || "0";
  };
  const seqToExp = arr => {
    let out = "";
    arr.forEach((v, idx) => {
      if (v === 0) return;
      const e = idx === 0 ? "" : (idx === 1 ? "e^{-j\\omega}" : `e^{-j${idx}\\omega}`);
      out += fmtPolyTerm(v, e, out === "");
    });
    return out || "0";
  };

  const sumX = x.reduce((a, b) => a + b, 0);
  const sumH = h.reduce((a, b) => a + b, 0);
  const sumY = y.reduce((a, b) => a + b, 0);

  return {
    id: "gen_d2",
    title: `Bài tự sinh: $x[n]$ dài ${x.length} mẫu, $h[n]$ dài ${h.length} mẫu`,
    promptHtml: `
      <p>Cho hệ thống LTI rời rạc có:</p>
      $$x[n] = ${seqToDelta(x)}, \\qquad h[n] = ${seqToDelta(h)}$$
      <ol>
        <li>Tính tích chập $y[n] = x[n] * h[n]$.</li>
        <li>Tìm DTFT $X(e^{j\\omega})$ và $H(e^{j\\omega})$.</li>
        <li>Tính $Y(e^{j\\omega}) = X(e^{j\\omega})H(e^{j\\omega})$, khai triển và dùng DTFT ngược để xác định lại $y[n]$.</li>
      </ol>
    `,
    hintHtml: `Dãy $x[n] = \\{${x.join(", ")}\\}$, $h[n] = \\{${h.join(", ")}\\}$ (bắt đầu từ $n=0$). Độ dài $y[n]$ là $${x.length}+${h.length}-1=${y.length}$ mẫu và tổng mẫu phải bằng $(${sumX})(${sumH})=${sumY}$.`,
    steps: [
      {
        title: "Bước 1: Tính tích chập rời rạc $y[n] = x[n] * h[n]$",
        html: `
          <p>Viết dạng dãy mẫu từ $n=0$: $x[n] = \\{${x.join(", ")}\\}$, $h[n] = \\{${h.join(", ")}\\}$.</p>
          <ul>
            ${y.map((val, n) => {
              const terms = [];
              for (let k = 0; k < x.length; k++) {
                const m = n - k;
                if (m >= 0 && m < h.length) terms.push(`(${x[k]})(${h[m]})`);
              }
              return `<li>$y[${n}] = ${terms.join(" + ")} = ${val}$</li>`;
            }).join("")}
          </ul>
          $$\\Rightarrow y[n] = ${seqToDelta(y)}$$
          <p><i>Kiểm tra tổng mẫu:</i> $\\sum y[n] = ${sumY} = (${sumX})\\cdot(${sumH})$ (Khớp!).</p>
        `
      },
      {
        title: "Bước 2: Tìm DTFT $X(e^{j\\omega})$ và $H(e^{j\\omega})$",
        html: `
          <p>Áp dụng $\\delta[n-k] \\xleftrightarrow{\\text{DTFT}} e^{-jk\\omega}$:</p>
          $$X(e^{j\\omega}) = ${seqToExp(x)}, \\qquad H(e^{j\\omega}) = ${seqToExp(h)}$$
        `
      },
      {
        title: "Bước 3: Nhân khai triển $Y(e^{j\\omega}) = X(e^{j\\omega})H(e^{j\\omega})$",
        html: `
          $$Y(e^{j\\omega}) = \\left(${seqToExp(x)}\\right)\\left(${seqToExp(h)}\\right) = ${seqToExp(y)}$$
        `
      },
      {
        title: "Bước 4: Biến đổi DTFT ngược tìm lại $y[n]$",
        html: `
          <p>Áp dụng $e^{-jm\\omega} \\xleftrightarrow{\\text{IDTFT}} \\delta[n-m]$:</p>
          $$y[n] = ${seqToDelta(y)}$$
          <p>Kết quả trùng khớp hoàn toàn với kết quả tích chập ở Bước 1.</p>
        `
      }
    ],
    checkFields: [
      { id: "seq", label: `Dãy $y[0..${y.length - 1}]$ cách nhau bằng dấu phẩy (vd: ${y.map(() => "?").join(", ")})`, expectedSeq: y },
      { id: "sum", label: "Tổng các mẫu $\\sum y[n]$", expected: sumY, tol: 0.001 }
    ]
  };
}

function buildD3Svg(a1, a2) {
  // y[n] = x[n] + a1*y[n-1] + a2*y[n-2]
  const s1 = a1 >= 0 ? "+" : "−";
  const s2 = a2 >= 0 ? "+" : "−";
  const v1 = Math.abs(a1).toString().replace(".", ",");
  const v2 = Math.abs(a2).toString().replace(".", ",");
  return `
    <div class="block-diagram">
      <svg class="bd-svg" viewBox="0 0 600 220" role="img" aria-label="Sơ đồ khối hệ rời rạc hồi tiếp bậc 2">
        <defs><marker id="arr-gd3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,1 L9,5 L0,9 z" class="bd-arrow"/></marker></defs>
        <text x="18" y="49" class="bd-text">x[n]</text>
        <line x1="52" y1="45" x2="112" y2="45" class="bd-line" marker-end="url(#arr-gd3)"/>
        <circle cx="128" cy="45" r="14" class="bd-sum"/>
        <text x="128" y="50" text-anchor="middle" class="bd-text">Σ</text>
        <text x="103" y="38" class="bd-sub">+</text>
        <text x="139" y="72" class="bd-sub">${s1} / ${s2}</text>
        <line x1="142" y1="45" x2="545" y2="45" class="bd-line" marker-end="url(#arr-gd3)"/>
        <text x="554" y="49" class="bd-text">y[n]</text>
        <circle cx="380" cy="45" r="3.5" class="bd-arrow"/>
        <line x1="380" y1="45" x2="380" y2="82" class="bd-line" marker-end="url(#arr-gd3)"/>
        <rect x="348" y="84" width="64" height="32" rx="6" class="bd-box"/>
        <text x="380" y="105" text-anchor="middle" class="bd-text">z⁻¹</text>
        <line x1="380" y1="116" x2="380" y2="152" class="bd-line" marker-end="url(#arr-gd3)"/>
        <rect x="348" y="154" width="64" height="32" rx="6" class="bd-box"/>
        <text x="380" y="175" text-anchor="middle" class="bd-text">z⁻¹</text>
        <line x1="380" y1="132" x2="275" y2="132" class="bd-line" marker-end="url(#arr-gd3)"/>
        <rect x="210" y="116" width="62" height="32" rx="6" class="bd-box"/>
        <text x="241" y="137" text-anchor="middle" class="bd-text">${v1}</text>
        <text x="200" y="125" class="bd-sub">${s1}</text>
        <polyline points="210,132 128,132 128,62" class="bd-line" marker-end="url(#arr-gd3)"/>
        <line x1="380" y1="196" x2="275" y2="196" class="bd-line" marker-end="url(#arr-gd3)"/>
        <rect x="210" y="180" width="62" height="32" rx="6" class="bd-box"/>
        <text x="241" y="201" text-anchor="middle" class="bd-text">${v2}</text>
        <text x="200" y="189" class="bd-sub">${s2}</text>
        <polyline points="210,196 128,196 128,132" class="bd-line"/>
        <text x="394" y="136" class="bd-sub">y[n-1]</text>
        <text x="394" y="200" class="bd-sub">y[n-2]</text>
      </svg>
      <div class="bd-caption">Hồi tiếp nhánh 1: dấu (${s1}) hệ số ${v1} · Hồi tiếp nhánh 2: dấu (${s2}) hệ số ${v2}</div>
    </div>
  `;
}

function genPdfD3() {
  const configs = [
    { p1: 0.5, p2: 0.25 },
    { p1: 0.5, p2: -0.25 },
    { p1: 0.8, p2: -0.4 },
    { p1: 0.75, p2: 0.25 },
    { p1: 1.5, p2: 0.5 },
    { p1: 1.25, p2: -0.5 },
    { p1: -0.5, p2: -0.2 }
  ];
  const cfg = configs[Math.floor(Math.random() * configs.length)];
  const p1 = cfg.p1, p2 = cfg.p2;
  // H(z) = 1 / ((1 - p1 z^-1)(1 - p2 z^-1)) = 1 / (1 - (p1+p2)z^-1 + p1*p2 z^-2)
  // y[n] = x[n] + a1 y[n-1] + a2 y[n-2] where a1 = p1+p2, a2 = -p1*p2
  const a1 = Number((p1 + p2).toFixed(4));
  const a2 = Number((-p1 * p2).toFixed(4));
  const c1 = Number((-a1).toFixed(4)); // coeff of z^-1 in denominator
  const c2 = Number((-a2).toFixed(4)); // coeff of z^-2 in denominator
  const rMax = Math.max(Math.abs(p1), Math.abs(p2));
  const isStable = rMax < 1;

  // Partial fractions: A/(1 - p1 z^-1) + B/(1 - p2 z^-1)
  // A = p1 / (p1 - p2), B = -p2 / (p1 - p2)
  const A = Number((p1 / (p1 - p2)).toFixed(4));
  const B = Number((-p2 / (p1 - p2)).toFixed(4));

  const fmtCoeff = (val, term) => {
    if (val === 0) return "";
    const sign = val > 0 ? " + " : " - ";
    const absV = fmtDec(Math.abs(val));
    return `${sign}${absV === "1" ? "" : absV}${term}`;
  };

  const denomZInv = `1${fmtCoeff(c1, "z^{-1}")}${fmtCoeff(c2, "z^{-2}")}`;
  const denomZ = `z^2${fmtCoeff(c1, "z")}${fmtCoeff(c2, "")}`;
  const diffEq = `y[n]${fmtCoeff(c1, "y[n-1]")}${fmtCoeff(c2, "y[n-2]")} = x[n]`;

  return {
    id: "gen_d3",
    title: `Bài tự sinh: Hệ hồi tiếp 2 nhánh trễ (cực $p_1=${fmtDec(p1)},\\ p_2=${fmtDec(p2)}$)`,
    promptHtml: `
      <p>Cho hệ thống LTI rời rạc <b>nhân quả</b> có sơ đồ khối hồi tiếp như hình dưới:</p>
      ${buildD3Svg(a1, a2)}
      <ol>
        <li>Thiết lập hàm truyền đạt $H(z) = \\dfrac{Y(z)}{X(z)}$ và phương trình sai phân mô tả hệ thống.</li>
        <li>Xác định các điểm không (zeros), điểm cực (poles) và miền hội tụ ROC của $H(z)$.</li>
        <li>Dựa vào ROC, xét tính ổn định BIBO của hệ thống.</li>
        <li>Tìm đáp ứng xung $h[n]$ bằng biến đổi Z ngược.</li>
      </ol>
    `,
    hintHtml: `Từ bộ cộng: $Y(z) = X(z) ${fmtCoeff(a1, "z^{-1}Y(z)")} ${fmtCoeff(a2, "z^{-2}Y(z)")}$. Chuyển vế để tìm $H(z)$, phân tích mẫu theo $(1-p_1z^{-1})(1-p_2z^{-1})$.`,
    steps: [
      {
        title: "Bước 1: Thiết lập $H(z)$ và phương trình sai phân",
        html: `
          <p>Tại bộ cộng: $Y(z) = X(z)${fmtCoeff(a1, "z^{-1}Y(z)")}${fmtCoeff(a2, "z^{-2}Y(z)")}$.</p>
          $$\\Rightarrow Y(z)\\left(${denomZInv}\\right) = X(z)$$
          $$\\Rightarrow H(z) = \\dfrac{Y(z)}{X(z)} = \\dfrac{1}{${denomZInv}} = \\dfrac{z^2}{${denomZ}}$$
          <p><b>Phương trình sai phân:</b> $${diffEq}$$</p>
        `
      },
      {
        title: "Bước 2: Xác định Zeros, Poles và ROC",
        html: `
          <p>Phân tích mẫu: $${denomZ} = (z ${p1 >= 0 ? "-" : "+"} ${fmtDec(Math.abs(p1))})(z ${p2 >= 0 ? "-" : "+"} ${fmtDec(Math.abs(p2))})$.</p>
          <ul>
            <li><b>Điểm không (Zeros):</b> $z = 0$ (bội 2).</li>
            <li><b>Điểm cực (Poles):</b> $p_1 = ${fmtDec(p1)}$, $p_2 = ${fmtDec(p2)}$.</li>
            <li><b>Miền hội tụ (ROC):</b> Do hệ nhân quả nên $\\text{ROC}: |z| > \\max(|p_1|, |p_2|) = ${fmtDec(rMax)}$.</li>
          </ul>
        `
      },
      {
        title: "Bước 3: Xét tính ổn định BIBO dựa vào ROC",
        html: isStable
          ? `<p>Vì $r_{\\max} = ${fmtDec(rMax)} < 1$, nên đường tròn đơn vị $|z| = 1$ <b>nằm trong</b> miền hội tụ $\\text{ROC}: |z| > ${fmtDec(rMax)}$.</p><p>$\\Rightarrow$ Hệ thống <b>ổn định BIBO</b>.</p>`
          : `<p>Vì $r_{\\max} = ${fmtDec(rMax)} \\ge 1$, nên đường tròn đơn vị $|z| = 1$ <b>KHÔNG nằm trong</b> miền hội tụ $\\text{ROC}: |z| > ${fmtDec(rMax)}$.</p><p>$\\Rightarrow$ Hệ thống <b>KHÔNG ổn định BIBO</b>.</p>`
      },
      {
        title: "Bước 4: Biến đổi Z ngược tìm đáp ứng xung $h[n]$",
        html: `
          $$H(z) = \\dfrac{${fmtDec(A)}}{1 ${p1 >= 0 ? "-" : "+"} ${fmtDec(Math.abs(p1))}z^{-1}} ${B >= 0 ? "+" : "-"} \\dfrac{${fmtDec(Math.abs(B))}}{1 ${p2 >= 0 ? "-" : "+"} ${fmtDec(Math.abs(p2))}z^{-1}}$$
          <p>Với $\\text{ROC}: |z| > ${fmtDec(rMax)}$ (cả hai thành phần đều nhân quả):</p>
          $$h[n] = \\left[${fmtDec(A)}(${fmtDec(p1)})^n ${B >= 0 ? "+" : "-"} ${fmtDec(Math.abs(B))}(${fmtDec(p2)})^n\\right]u[n]$$
        `
      }
    ],
    checkFields: [
      { id: "rmax", label: "Bán kính hội tụ $r_{\\max}$ trong $\\text{ROC}: |z| > r_{\\max}$", expected: rMax, tol: 0.01 },
      { id: "bibo", label: "Hệ nhân quả có ổn định BIBO không?", expectedSelect: isStable ? "yes" : "no" }
    ]
  };
}

function buildD4Svg(K, c1, c0) {
  return `
    <div class="block-diagram">
      <svg class="bd-svg" viewBox="0 0 640 220" role="img" aria-label="Sơ đồ khối bộ tích phân bậc 2">
        <defs><marker id="arr-gd4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,1 L9,5 L0,9 z" class="bd-arrow"/></marker></defs>
        <text x="14" y="49" class="bd-text">x(t)</text>
        <line x1="46" y1="45" x2="78" y2="45" class="bd-line" marker-end="url(#arr-gd4)"/>
        <rect x="80" y="29" width="42" height="32" rx="6" class="bd-box"/>
        <text x="101" y="50" text-anchor="middle" class="bd-text">${K}</text>
        <line x1="122" y1="45" x2="162" y2="45" class="bd-line" marker-end="url(#arr-gd4)"/>
        <circle cx="178" cy="45" r="14" class="bd-sum"/>
        <text x="178" y="50" text-anchor="middle" class="bd-text">Σ</text>
        <text x="152" y="38" class="bd-sub">+</text>
        <text x="188" y="72" class="bd-sub">− / −</text>
        <line x1="192" y1="45" x2="262" y2="45" class="bd-line" marker-end="url(#arr-gd4)"/>
        <text x="225" y="36" text-anchor="middle" class="bd-sub">y''(t)</text>
        <rect x="264" y="29" width="64" height="32" rx="6" class="bd-box"/>
        <text x="296" y="50" text-anchor="middle" class="bd-text">∫ dt</text>
        <line x1="328" y1="45" x2="412" y2="45" class="bd-line" marker-end="url(#arr-gd4)"/>
        <text x="370" y="36" text-anchor="middle" class="bd-sub">y'(t)</text>
        <rect x="414" y="29" width="64" height="32" rx="6" class="bd-box"/>
        <text x="446" y="50" text-anchor="middle" class="bd-text">∫ dt</text>
        <line x1="478" y1="45" x2="585" y2="45" class="bd-line" marker-end="url(#arr-gd4)"/>
        <text x="594" y="49" class="bd-text">y(t)</text>
        <circle cx="370" cy="45" r="3.5" class="bd-arrow"/>
        <polyline points="370,45 370,122 315,122" class="bd-line" marker-end="url(#arr-gd4)"/>
        <rect x="255" y="106" width="58" height="32" rx="6" class="bd-box"/>
        <text x="284" y="127" text-anchor="middle" class="bd-text">${c1}</text>
        <polyline points="255,122 178,122 178,62" class="bd-line" marker-end="url(#arr-gd4)"/>
        <circle cx="525" cy="45" r="3.5" class="bd-arrow"/>
        <polyline points="525,45 525,186 315,186" class="bd-line" marker-end="url(#arr-gd4)"/>
        <rect x="255" y="170" width="58" height="32" rx="6" class="bd-box"/>
        <text x="284" y="191" text-anchor="middle" class="bd-text">${c0}</text>
        <polyline points="255,186 178,186 178,122" class="bd-line"/>
      </svg>
      <div class="bd-caption">Hệ số đầu vào ${K} · Hồi tiếp âm: nhánh $y'(t)$ hệ số ${c1}, nhánh $y(t)$ hệ số ${c0}</div>
    </div>
  `;
}

function genPdfD4() {
  const pairs = [[1, 2], [1, 3], [1, 4], [2, 3], [2, 5], [1, 5], [3, 4], [2, 4]];
  const [al, be] = pairs[Math.floor(Math.random() * pairs.length)];
  const c1 = al + be;
  const c0 = al * be;
  const K = [1, 2, 3, 4, 6][Math.floor(Math.random() * 5)];
  // Y(s) = K / (s(s+al)(s+be)) = A/s + B/(s+al) + C/(s+be)
  // A = K / (al*be), B = -K / (al*(be-al)), C = K / (be*(be-al))
  const d = be - al;
  const A_num = K, A_den = al * be;
  const B_num = -K, B_den = al * d;
  const C_num = K, C_den = be * d;
  const yInf = K / (al * be);

  return {
    id: "gen_d4",
    title: `Bài tự sinh: $y'' + ${c1}y' + ${c0}y = ${K}x(t)$ với $x(t)=u(t)$`,
    promptHtml: `
      <p>Cho hệ thống LTI liên tục có sơ đồ khối gồm 2 bộ tích phân và hồi tiếp âm như hình dưới (ban đầu hệ ở <b>trạng thái nghỉ</b>):</p>
      ${buildD4Svg(K, c1, c0)}
      <ol>
        <li>Thiết lập phương trình vi phân liên hệ giữa $x(t)$ và $y(t)$.</li>
        <li>Với điều kiện nghỉ ban đầu ($y(0^-)=0, y'(0^-)=0$), biến đổi Laplace để tìm $Y(s)$ theo $X(s)$.</li>
        <li>Khi $x(t) = u(t)$, tìm $Y(s)$, tách phân thức đơn giản và dùng biến đổi Laplace ngược tìm $y(t)$.</li>
      </ol>
    `,
    hintHtml: `Từ bộ cộng: $y''(t) = ${K}x(t) - ${c1}y'(t) - ${c0}y(t)$. Phương trình đặc trưng $s^2+${c1}s+${c0}=(s+${al})(s+${be})$.`,
    steps: [
      {
        title: "Bước 1: Lập phương trình vi phân từ sơ đồ khối",
        html: `
          <p>Đầu ra bộ tích phân cuối là $y(t)$, trước đó là $y'(t)$, đầu ra bộ cộng là $y''(t)$. Tại bộ cộng:</p>
          $$y''(t) = ${K}x(t) - ${c1}y'(t) - ${c0}y(t)$$
          $$\\Rightarrow y''(t) + ${c1}y'(t) + ${c0}y(t) = ${K}x(t)$$
        `
      },
      {
        title: "Bước 2: Biến đổi Laplace với điều kiện nghỉ ban đầu",
        html: `
          <p>Do điều kiện nghỉ ban đầu $y(0^-) = 0,\\ y'(0^-) = 0$, biến đổi Laplace hai vế:</p>
          $$(s^2 + ${c1}s + ${c0})Y(s) = ${K}X(s) \\Rightarrow Y(s) = \\dfrac{${K}}{(s+${al})(s+${be})}X(s)$$
        `
      },
      {
        title: "Bước 3: Thay $x(t)=u(t)$ và phân tích phân thức đơn giản",
        html: `
          <p>Với $x(t) = u(t) \\Rightarrow X(s) = \\dfrac{1}{s}$:</p>
          $$Y(s) = \\dfrac{${K}}{s(s+${al})(s+${be})} = \\dfrac{A}{s} + \\dfrac{B}{s+${al}} + \\dfrac{C}{s+${be}}$$
          <p>Dùng phương pháp che (Heaviside):</p>
          <ul>
            <li>$A = \\left.\\dfrac{${K}}{(s+${al})(s+${be})}\\right|_{s=0} = ${fmtFrac(A_num, A_den)}$</li>
            <li>$B = \\left.\\dfrac{${K}}{s(s+${be})}\\right|_{s=-${al}} = ${fmtFrac(B_num, B_den)}$</li>
            <li>$C = \\left.\\dfrac{${K}}{s(s+${al})}\\right|_{s=-${be}} = ${fmtFrac(C_num, C_den)}$</li>
          </ul>
          $$\\Rightarrow Y(s) = \\dfrac{${fmtFrac(A_num, A_den)}}{s} ${fmtSignedFrac(B_num, B_den)}\\cdot\\dfrac{1}{s+${al}} ${fmtSignedFrac(C_num, C_den)}\\cdot\\dfrac{1}{s+${be}}$$
        `
      },
      {
        title: "Bước 4: Biến đổi Laplace ngược tìm $y(t)$ & kiểm tra biên",
        html: `
          $$y(t) = \\left(${fmtFrac(A_num, A_den)} ${fmtSignedFrac(B_num, B_den)}e^{-${al}t} ${fmtSignedFrac(C_num, C_den)}e^{-${be}t}\\right)u(t)$$
          <p><i>Kiểm tra nhanh:</i> $y(0^+) = A + B + C = 0$ (khớp điều kiện nghỉ) và $y(\\infty) = A = ${fmtFrac(A_num, A_den)} \\approx ${fmtDec(yInf)}$ (khớp $H(0)$).</p>
        `
      }
    ],
    checkFields: [
      { id: "yinf", label: "Giá trị xác lập $y(\\infty) = A$ (số thập phân, vd 0.5)", expected: yInf, tol: 0.02 },
      { id: "p1", label: "Cực âm lớn hơn $-\\alpha$ (nhập số âm, vd -1)", expected: -al, tol: 0.01 },
      { id: "p2", label: "Cực âm nhỏ hơn $-\\beta$ (nhập số âm, vd -2)", expected: -be, tol: 0.01 }
    ]
  };
}

function getOrCreateGen(dangKey) {
  if (!pdfModeState.genData[dangKey]) {
    regeneratePdfDang(dangKey, false);
  }
  return pdfModeState.genData[dangKey];
}

function regeneratePdfDang(dangKey, rerender = true) {
  if (dangKey === "pdf_d1") pdfModeState.genData[dangKey] = genPdfD1();
  else if (dangKey === "pdf_d2") pdfModeState.genData[dangKey] = genPdfD2();
  else if (dangKey === "pdf_d3") pdfModeState.genData[dangKey] = genPdfD3();
  else if (dangKey === "pdf_d4") pdfModeState.genData[dangKey] = genPdfD4();
  pdfModeState.stepCount[dangKey + "_gen"] = 0;
  pdfModeState.checkMsg[dangKey] = "";
  pdfModeState.subTab[dangKey] = "gen";
  if (rerender) renderCurrentView();
}

function setPdfDangSubTab(dangKey, tab) {
  pdfModeState.subTab[dangKey] = tab;
  if (tab === "gen" && !pdfModeState.genData[dangKey]) {
    regeneratePdfDang(dangKey, false);
  }
  renderCurrentView();
}

function revealNextStep(key, maxSteps) {
  const cur = pdfModeState.stepCount[key] || 0;
  pdfModeState.stepCount[key] = Math.min(maxSteps, cur + 1);
  renderCurrentView();
}

function revealAllSteps(key, maxSteps) {
  const cur = pdfModeState.stepCount[key] || 0;
  pdfModeState.stepCount[key] = cur >= maxSteps ? 0 : maxSteps;
  renderCurrentView();
}

function verifyPdfGen(dangKey) {
  const g = pdfModeState.genData[dangKey];
  if (!g || !g.checkFields) return;
  let allOk = true;
  const details = [];
  for (const f of g.checkFields) {
    const el = document.getElementById(`check-${dangKey}-${f.id}`);
    if (!el) continue;
    const raw = (el.value || "").trim();
    if (!raw) {
      allOk = false;
      details.push(`⚪ ${f.label}: chưa nhập`);
      continue;
    }
    if (f.expectedSeq) {
      const parsed = raw.split(/[\s,;]+/).filter(Boolean).map(Number);
      const ok = parsed.length === f.expectedSeq.length && parsed.every((v, i) => Math.abs(v - f.expectedSeq[i]) < 1e-6);
      if (!ok) allOk = false;
      details.push(ok ? `✅ Đúng dãy $y[n]$!` : `❌ Dãy $y[n]$ chưa đúng (gợi ý kiểm tra lại độ dài ${f.expectedSeq.length} mẫu).`);
    } else if (f.expectedSelect) {
      const ok = raw === f.expectedSelect;
      if (!ok) allOk = false;
      details.push(ok ? `✅ Kết luận ổn định BIBO chính xác!` : `❌ Kết luận BIBO chưa đúng — hãy kiểm tra xem $|z|=1$ có nằm trong ROC không.`);
    } else {
      const val = Number(raw.replace(",", "."));
      const ok = !Number.isNaN(val) && Math.abs(val - f.expected) <= Math.max(f.tol || 0.02, Math.abs(f.expected) * 0.02);
      if (!ok) allOk = false;
      details.push(ok ? `✅ ${f.label}: Chính xác!` : `❌ ${f.label}: Chưa khớp (sai số vượt ±2%).`);
    }
  }
  pdfModeState.checkMsg[dangKey] = `
    <div class="callout ${allOk ? "callout-solution" : "callout-hint"}" style="margin-top:10px">
      <div class="callout-title">${allOk ? "🎉 Chính xác hoàn toàn!" : "🔎 Kết quả kiểm tra"}</div>
      <ul style="margin:0;padding-left:18px">${details.map(d => `<li>${d}</li>`).join("")}</ul>
    </div>
  `;
  const box = document.getElementById(`check-result-${dangKey}`);
  if (box) {
    box.innerHTML = pdfModeState.checkMsg[dangKey];
    renderMath(box);
  }
}

/* ==================== RENDER PHẦN 1: LÝ THUYẾT PDF ==================== */
function renderPdfTheory(root) {
  const answeredCount = Object.keys(pdfModeState.quizSelected).length;
  const correctCount = PDF_THEORY_QUIZ.filter(q => pdfModeState.quizSelected[q.id] === q.answer).length;

  root.innerHTML = `
    <div class="page-header">
      <div>
        <h2>Phần 1 · Lý thuyết chuẩn Đề cương PDF (4 mục)</h2>
        <p>Tóm tắt cô đọng đúng 4 mục trong <code>De_cuong_on_tap_Tin_hieu_va_he_thong.pdf</code> kèm chế độ che đáp án tự nhẩm &amp; 8 câu kiểm tra nhanh.</p>
      </div>
      <div class="action-row" style="margin-bottom:0">
        <button class="btn btn-sm" onclick="togglePdfTheoryHide()">${pdfModeState.theoryHideMode ? "👁️ Hiện hết nội dung" : "🙈 Che nội dung để tự nhẩm"}</button>
        <button class="btn btn-primary btn-sm" onclick="setView('pdf_d1')">Sang Dạng 1 · CTFT →</button>
      </div>
    </div>

    <div class="grid-2">
      ${DECUONG_THEORY_SUMMARY.map((item, idx) => `
        <div class="card">
          <div class="item-header" style="margin-bottom:8px">
            <div>
              <span class="badge badge-blue">Phần 1 · Mục ${idx + 1}</span>
              <h3 class="item-title" style="margin-top:4px">${item.title}</h3>
            </div>
            ${pdfModeState.theoryHideMode ? `<button class="btn btn-sm" onclick="toggleEl('pdf-th-body-${item.id}', this, '👁️ Mở xem', '🙈 Che lại')">👁️ Mở xem</button>` : ""}
          </div>
          <div id="pdf-th-body-${item.id}" class="${pdfModeState.theoryHideMode ? "hidden" : ""}">
            ${item.html}
          </div>
        </div>
      `).join("")}
    </div>

    <div class="card" style="margin-top:8px">
      <div class="item-header">
        <div>
          <span class="badge badge-purple">Mini-Drill · Kiểm tra nhanh lý thuyết PDF</span>
          <h3 class="item-title" style="margin-top:4px">8 câu hỏi chốt ý (Nhận diện tín hiệu, 4 tính chất, ROC/BIBO, Tích chập)</h3>
        </div>
        <div class="action-row" style="margin-bottom:0">
          <span class="badge ${correctCount === PDF_THEORY_QUIZ.length ? "badge-green" : "badge-blue"}">Đúng: ${correctCount}/${PDF_THEORY_QUIZ.length} (đã làm ${answeredCount})</span>
          <button class="btn btn-sm" onclick="resetPdfQuiz()">↺ Làm lại</button>
        </div>
      </div>

      <div class="grid-2" style="margin-top:12px">
        ${PDF_THEORY_QUIZ.map((q, qi) => {
          const picked = pdfModeState.quizSelected[q.id];
          const hasPicked = picked !== undefined;
          return `
            <div class="drill-card">
              <div class="item-meta"><span class="badge badge-gray">Câu ${qi + 1}</span><span class="badge badge-blue">${q.topic}</span></div>
              <div style="font-weight:600;margin-bottom:10px">${q.question}</div>
              <div class="quiz-options">
                ${q.options.map((opt, oi) => {
                  let cls = "";
                  if (hasPicked) {
                    if (oi === q.answer) cls = "correct";
                    else if (oi === picked) cls = "wrong";
                  }
                  return `<button class="quiz-option ${cls}" onclick="pickPdfQuiz('${q.id}', ${oi})"><b>${String.fromCharCode(65 + oi)}.</b> ${opt}</button>`;
                }).join("")}
              </div>
              ${hasPicked ? `<div class="callout ${picked === q.answer ? "callout-solution" : "callout-hint"}" style="margin-top:10px;padding:10px 12px;font-size:13px">${picked === q.answer ? "✅ <b>Chính xác!</b> " : "❌ <b>Chưa đúng.</b> "}${q.explain}</div>` : ""}
            </div>
          `;
        }).join("")}
      </div>
    </div>
  `;
}

function togglePdfTheoryHide() {
  pdfModeState.theoryHideMode = !pdfModeState.theoryHideMode;
  renderCurrentView();
}

function pickPdfQuiz(qId, optIdx) {
  pdfModeState.quizSelected[qId] = optIdx;
  renderCurrentView();
}

function resetPdfQuiz() {
  pdfModeState.quizSelected = {};
  renderCurrentView();
}

/* ==================== RENDER TỪNG DẠNG BÀI TẬP PDF (DẠNG 1–4) ==================== */
function renderPdfDang(root, dangKey) {
  const meta = PDF_DANG_META[dangKey];
  if (!meta) return;
  const sub = pdfModeState.subTab[dangKey] || "m1";
  const staticItems = meta.staticIds.map(id => DECUONG_EXERCISES.find(x => x.id === id)).filter(Boolean);
  const nextMap = { pdf_d1: ["pdf_d2", "Dạng 2 · DTFT"], pdf_d2: ["pdf_d3", "Dạng 3 · Sơ đồ Z"], pdf_d3: ["pdf_d4", "Dạng 4 · Laplace"], pdf_d4: ["exam", "Thi thử Đề 3"] };
  const [nextView, nextLabel] = nextMap[dangKey];

  let bodyHtml = "";
  if (sub === "gen") {
    const g = getOrCreateGen(dangKey);
    const stepKey = dangKey + "_gen";
    const shown = pdfModeState.stepCount[stepKey] || 0;
    const total = g.steps.length;

    bodyHtml = `
      <div class="card">
        <div class="item-header">
          <div>
            <div class="item-meta">
              <span class="badge badge-purple">🎲 Bài tự sinh ngẫu nhiên</span>
              <span class="badge badge-blue">${meta.group}</span>
            </div>
            <h3 class="item-title">${g.title}</h3>
          </div>
          <button class="btn btn-primary btn-sm" onclick="regeneratePdfDang('${dangKey}')">🎲 Đổi số sinh bài khác</button>
        </div>

        <div class="prompt-box">${g.promptHtml}</div>

        <div class="self-check-box">
          <div style="font-weight:700;font-size:13.5px;margin-bottom:8px">🧪 Tự kiểm tra kết quả của bạn (trước khi mở lời giải)</div>
          <div class="grid-2" style="gap:10px">
            ${g.checkFields.map(f => `
              <div>
                <label style="display:block;font-size:12.5px;color:var(--text-muted);margin-bottom:4px">${f.label}</label>
                ${f.expectedSelect
                  ? `<select id="check-${dangKey}-${f.id}" class="check-input"><option value="">-- Chọn kết luận --</option><option value="yes">Có, ổn định BIBO</option><option value="no">Không ổn định BIBO</option></select>`
                  : `<input id="check-${dangKey}-${f.id}" type="text" class="check-input" placeholder="Nhập kết quả..." />`
                }
              </div>
            `).join("")}
          </div>
          <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn btn-primary btn-sm" onclick="verifyPdfGen('${dangKey}')">✔️ Kiểm tra đáp số</button>
            <button class="btn btn-sm" onclick="toggleEl('gen-hint-${dangKey}', this, '💡 Xem gợi ý', '🙈 Ẩn gợi ý')">💡 Xem gợi ý</button>
            <button class="btn btn-sm" onclick="revealNextStep('${stepKey}', ${total})" ${shown >= total ? "disabled" : ""}>👣 Mở bước tiếp theo (${shown}/${total})</button>
            <button class="btn btn-sm" onclick="revealAllSteps('${stepKey}', ${total})">${shown >= total ? "🙈 Ẩn lời giải" : "✅ Hiện cả " + total + " bước"}</button>
          </div>
          <div id="check-result-${dangKey}">${pdfModeState.checkMsg[dangKey] || ""}</div>
        </div>

        <div id="gen-hint-${dangKey}" class="callout callout-hint hidden">
          <div class="callout-title">💡 Gợi ý hướng giải</div>
          <div>${g.hintHtml}</div>
        </div>

        ${shown > 0 ? `
          <div class="steps-wrap">
            ${g.steps.slice(0, shown).map(st => `
              <div class="step-card">
                <div class="step-card-title">${st.title}</div>
                <div>${st.html}</div>
              </div>
            `).join("")}
          </div>
        ` : ""}
      </div>
    `;
  } else {
    const p = sub === "m2" ? (staticItems[1] || staticItems[0]) : staticItems[0];
    if (p) {
      const st = state.decuongStatus[p.id] || "todo";
      const note = state.decuongNotes[p.id] || "";
      const checks = state.decuongRubric[p.id] || [];
      const maxPts = p.rubric.reduce((a, r) => a + r.pts, 0);
      const earnedPts = p.rubric.reduce((a, r, i) => a + (checks[i] ? r.pts : 0), 0);

      bodyHtml = `
        <div class="card">
          <div class="item-header">
            <div>
              <div class="item-meta">
                <span class="badge badge-blue">${p.group}</span>
                <span class="badge badge-purple">${p.chapter}</span>
                <span class="badge badge-gray">${p.source}</span>
              </div>
              <h3 class="item-title">${p.tag}: ${p.title}</h3>
            </div>
            <div class="status-group">
              <button class="status-btn ${st === "todo" ? "active-todo" : ""}" onclick="setDecuongStatus('${p.id}','todo')">Chưa làm</button>
              <button class="status-btn ${st === "review" ? "active-review" : ""}" onclick="setDecuongStatus('${p.id}','review')">Cần xem lại</button>
              <button class="status-btn ${st === "done" ? "active-done" : ""}" onclick="setDecuongStatus('${p.id}','done')">Đã xong</button>
            </div>
          </div>

          <div class="prompt-box">${p.promptHtml}</div>

          <textarea class="scratchpad" placeholder="Ghi nháp các bước làm hoặc đáp số của bạn tại đây (tự động lưu)..." oninput="saveDecuongNote('${p.id}', this.value)">${escapeHtml(note)}</textarea>

          <div class="action-row">
            <button class="btn btn-sm" onclick="toggleEl('pd-hint-${p.id}', this, '💡 Xem gợi ý', '🙈 Ẩn gợi ý')">💡 Xem gợi ý</button>
            <button class="btn btn-primary btn-sm" onclick="toggleEl('pd-sol-${p.id}', this, '✅ Xem lời giải &amp; Tự chấm', '🙈 Ẩn lời giải')">✅ Xem lời giải &amp; Tự chấm</button>
          </div>

          <div id="pd-hint-${p.id}" class="callout callout-hint hidden">
            <div class="callout-title">💡 Gợi ý hướng giải</div>
            <div>${p.hintHtml}</div>
          </div>

          <div id="pd-sol-${p.id}" class="hidden">
            <div class="callout callout-solution">
              <div class="callout-title">✅ Lời giải chi tiết chuẩn tự luận</div>
              ${p.solutionHtml}
            </div>
            <div class="callout callout-remark">
              <div class="callout-title">⭐ Nhận xét &amp; Chốt lỗi hay mất điểm</div>
              ${p.remarkHtml}
            </div>
            <div class="rubric-box">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
                <strong>✔️ Thang điểm tự chấm:</strong>
                <span class="badge badge-green" id="pd-score-${p.id}">${earnedPts.toFixed(2)} / ${maxPts.toFixed(2)} đ</span>
              </div>
              ${p.rubric.map((r, i) => `
                <label class="rubric-item">
                  <input type="checkbox" ${checks[i] ? "checked" : ""} onchange="toggleDecuongRubric('${p.id}', ${i}, this.checked)" />
                  <span>${r.text}</span>
                  <span class="rubric-pts">+${r.pts.toFixed(2)}đ</span>
                </label>
              `).join("")}
            </div>
          </div>
        </div>
      `;
    }
  }

  root.innerHTML = `
    <div class="page-header">
      <div>
        <div class="item-meta" style="margin-bottom:4px">
          <span class="badge badge-blue">${meta.badge}</span>
          <span class="badge badge-gray">De_cuong_on_tap_Tin_hieu_va_he_thong.pdf</span>
        </div>
        <h2>${meta.title}</h2>
        <p>${meta.subtitle}</p>
      </div>
      <div class="action-row" style="margin-bottom:0">
        <button class="btn btn-sm" onclick="toggleEl('method-box-${dangKey}', this, '📖 Hiện quy trình 4 bước &amp; Công thức', '🙈 Thu gọn quy trình')">🙈 Thu gọn quy trình</button>
        <button class="btn btn-primary btn-sm" onclick="${nextView === "exam" ? "openExamById('exam3')" : `setView('${nextView}')`}">Tiếp: ${nextLabel} →</button>
      </div>
    </div>

    <div id="method-box-${dangKey}" class="card method-box">
      <div class="grid-2">
        <div>
          <h3 style="margin-top:0;font-size:15px">🧭 Quy trình giải 4 bước chuẩn phòng thi</h3>
          <div class="steps-wrap" style="margin-top:8px">
            ${meta.methodSteps.map(s => `
              <div class="step-card">
                <div class="step-card-title">${s.title}</div>
                <div style="font-size:13.5px">${s.body}</div>
              </div>
            `).join("")}
          </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:12px">
          <div class="callout callout-solution" style="margin-top:0">
            <div class="callout-title">📐 Công thức cốt lõi của dạng này</div>
            ${meta.formulas}
          </div>
          <div class="callout callout-remark" style="margin-top:0">
            <div class="callout-title">🚨 Lỗi sai kinh điển cần tránh</div>
            <div>${meta.pitfall}</div>
          </div>
          <div class="callout callout-hint" style="margin-top:0">
            <div class="callout-title">📋 4 yêu cầu trong Đề cương PDF</div>
            <ul style="margin:0;padding-left:18px;font-size:13px">${meta.checklist.map(c => `<li>${c}</li>`).join("")}</ul>
          </div>
        </div>
      </div>
    </div>

    <div class="filter-bar">
      <button class="filter-chip ${sub === "m1" ? "active" : ""}" onclick="setPdfDangSubTab('${dangKey}', 'm1')">📝 Bài mẫu 1 (${staticItems[0] ? staticItems[0].tag : "Chuẩn PDF"})</button>
      <button class="filter-chip ${sub === "m2" ? "active" : ""}" onclick="setPdfDangSubTab('${dangKey}', 'm2')">🔥 Bài mẫu 2 (${staticItems[1] ? staticItems[1].tag : "Nâng cao"})</button>
      <button class="filter-chip ${sub === "gen" ? "active" : ""}" onclick="setPdfDangSubTab('${dangKey}', 'gen')">🎲 Luyện sinh bài mới &amp; Tự chấm số</button>
    </div>

    ${bodyHtml}
  `;
}
