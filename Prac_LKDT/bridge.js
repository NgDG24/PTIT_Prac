/* ==========================================================================
   Prac_LKDT — Học từ gốc (Cầu nối từ LTM & THHT) + Kho Mẹo Casio fx-580VN X
   ========================================================================== */

let bridgeSubTab = "all"; // 'all' | 'concept' | 'casio' | 'quiz'
let bridgeQuizAnswers = {};

const BRIDGE_STAGES = [
  {
    step: "Chặng 1 (Dễ nhất)",
    title: "Op-Amp (KĐTT) — Thực chất là KCL tại nút của LTM",
    dangKey: "d3",
    dangLabel: "Mở Dạng 3 · Op-Amp →",
    ltmLink: "KCL tại nút (LTM) + Hàm truyền H(jω) (THHT)",
    intuition: "Op-Amp lý tưởng có độ lợi vòng hở vô cùng lớn ($A_{OL} \\to \\infty$). Khi mắc hồi tiếp âm, nó tự điều chỉnh ngõ ra để kéo hai đầu vào bằng nhau.",
    rulesHtml: `
      <ul style="margin:6px 0 0 18px;line-height:1.65">
        <li><strong>2 quy tắc vàng duy nhất:</strong> $I_+ = I_- = 0$ (không có dòng chảy vào chân Op-Amp) và $V_+ = V_-$ (ngắn mạch ảo).</li>
        <li><strong>Cách giải 3 dòng:</strong> (1) Tìm $V_+$ → (2) Gán $V_- = V_+$ → (3) Viết 1 phương trình KCL tại nút $(-)$ giống hệt LTM là ra ngay $U_{\\text{ra}}$.</li>
        <li><strong>Ví dụ mạch đảo:</strong> $V_+ = 0 \\Rightarrow V_- = 0$. KCL tại $(-)$: $\\dfrac{U_v - 0}{R_1} + \\dfrac{U_r - 0}{R_f} = 0 \\Rightarrow U_r = -\\dfrac{R_f}{R_1} U_v$.</li>
      </ul>
    `
  },
  {
    step: "Chặng 2",
    title: "Diode & Ổn áp Zener — Công tắc 1 chiều theo ngưỡng áp",
    dangKey: "d6",
    dangLabel: "Mở Dạng 6 · Diode & Zener →",
    ltmLink: "Mạch DC 1 vòng + Thévenin (LTM)",
    intuition: "Diode giống như van 1 chiều của ống nước: đẩy thuận đủ $0.7\\text{ V}$ thì mở, đẩy ngược thì khóa. Riêng Zener được thiết kế để mở ngược ổn định tại đúng mức áp $V_Z$.",
    rulesHtml: `
      <ul style="margin:6px 0 0 18px;line-height:1.65">
        <li><strong>Diode thường (Si):</strong> Dẫn thuận $\\equiv$ nguồn $0.7\\text{ V}$ ngược chiều dòng; phân cực ngược $\\equiv$ hở mạch ($I_D = 0$).</li>
        <li><strong>Zener ổn áp:</strong> Tách tạm Zener ra, tính điện áp hở mạch $V_{th}$ (cầu phân áp LTM). Nếu $V_{th} \\ge V_Z$ thì Zener ổn áp ($U_L = V_Z$); ngược lại Zener ngắt ($I_Z = 0$).</li>
        <li><strong>Công thức KCL tại nút Zener:</strong> $I_s = I_Z + I_L \\Rightarrow I_Z = \\dfrac{U_v - V_Z}{R_s} - \\dfrac{V_Z}{R_L}$, công suất $P_Z = V_Z \\cdot I_Z$.</li>
      </ul>
    `
  },
  {
    step: "Chặng 3",
    title: "Phân cực BJT — Van dòng điện điều khiển bằng KVL & Thévenin",
    dangKey: "d1",
    dangLabel: "Mở Dạng 1 · Phân cực BJT →",
    ltmLink: "KVL 2 vòng + Biến đổi Thévenin (LTM)",
    intuition: "BJT (NPN) là một cái van dòng: một dòng nhỏ $I_B$ chảy vào cực B sẽ mở cho dòng lớn $I_C = \\beta I_B$ chảy từ C xuống E. Mạch phân cực DC chỉ để đặt sẵn điểm tĩnh $Q(I_{CQ}, V_{CEQ})$.",
    rulesHtml: `
      <ul style="margin:6px 0 0 18px;line-height:1.65">
        <li><strong>3 phương trình lõi:</strong> $V_{BE} \\approx 0.7\\text{ V}$; &nbsp; $I_C = \\beta I_B$; &nbsp; $I_E = (\\beta + 1)I_B \\approx I_C$.</li>
        <li><strong>Gặp cầu phân áp $R_1, R_2$:</strong> Biến đổi Thévenin ngay: $V_{th} = V_{CC}\\dfrac{R_2}{R_1 + R_2}$, &nbsp; $R_{th} = R_1 \\parallel R_2$.</li>
        <li><strong>KVL vòng B–E tìm $I_B$:</strong> $V_{th} = I_B R_{th} + 0.7 + (\\beta + 1)I_B R_E \\Rightarrow I_B = \\dfrac{V_{th} - 0.7}{R_{th} + (\\beta + 1)R_E}$.</li>
        <li><strong>KVL vòng C–E tìm $V_{CE}$:</strong> $V_{CE} = V_{CC} - I_C R_C - I_E R_E$. Nếu $V_{CE} > 0.2\\text{ V}$ → chế độ khuếch đại (đạt).</li>
      </ul>
    `
  },
  {
    step: "Chặng 4",
    title: "Phân cực JFET / MOSFET — Van điện áp (dễ hơn BJT vì $I_G = 0$)",
    dangKey: "d2",
    dangLabel: "Mở Dạng 2 · JFET / MOSFET →",
    ltmLink: "KVL mạch DC + Giải phương trình bậc 2",
    intuition: "Khác BJT (điều khiển bằng dòng $I_B$), FET điều khiển bằng điện áp $V_{GS}$ và cực cổng cách ly hoàn toàn nên $I_G = 0$ và $I_D = I_S$.",
    rulesHtml: `
      <ul style="margin:6px 0 0 18px;line-height:1.65">
        <li><strong>Đặc tuyến Shockley (JFET / D-MOS):</strong> $I_D = I_{DSS}\\left(1 - \\dfrac{V_{GS}}{V_P}\\right)^2$, với $I_G = 0 \\Rightarrow V_G = V_{DD}\\dfrac{R_2}{R_1+R_2}$ (hoặc $0$ nếu tự phân cực).</li>
        <li><strong>KVL vòng G–S:</strong> $V_{GS} = V_G - I_D R_S$. Thay vào Shockley là 1 phương trình 1 ẩn theo $I_D$.</li>
        <li><strong>Quy tắc chọn nghiệm duy nhất:</strong> Chọn nghiệm thỏa $0 < I_D < I_{DSS}$ (tương đương $V_{GS}$ nằm giữa $0$ và $V_P$).</li>
      </ul>
    `
  },
  {
    step: "Chặng 5",
    title: "KĐ Công suất (OTL) & Dao động Cầu Wien — Tổng hợp LTM + THHT",
    dangKey: "d5",
    dangLabel: "Mở Dạng 5 · Cầu Wien →",
    ltmLink: "Công suất hiệu dụng (LTM) + Hồi tiếp dương (THHT)",
    intuition: "OTL ghép 1 NPN + 1 PNP mỗi con gánh nửa chu kỳ sóng sin để tăng hiệu suất; còn Cầu Wien chính là hệ hồi tiếp dương trong THHT tự sinh sóng sin khi đạt điều kiện Barkhausen.",
    rulesHtml: `
      <ul style="margin:6px 0 0 18px;line-height:1.65">
        <li><strong>OTL (Dạng 4):</strong> $P_L = \\dfrac{U_{Lm}^2}{2R_L}$; nguồn đơn $V_{CC}$ có $P_{DC} = \\dfrac{V_{CC} U_{Lm}}{\\pi R_L}$ (nguồn đôi $\\pm V_{CC}$ nhân thêm 2); hiệu suất $\\eta = \\dfrac{P_L}{P_{DC}}$ (tối đa $78.5\\%$).</li>
        <li><strong>Cầu Wien (Dạng 5 — Barkhausen $K\\cdot\\beta(j\\omega_0) = 1$):</strong> Điều kiện pha $= 0^\\circ \\Rightarrow f_0 = \\dfrac{1}{2\\pi RC}$ (khi $R_1=R_2=R, C_1=C_2=C$); điều kiện biên độ $|\\beta(j\\omega_0)| = \\dfrac{1}{3} \\Rightarrow K = 1 + \\dfrac{R_f}{R_a} \\ge 3 \\iff R_f \\ge 2R_a$.</li>
      </ul>
    `
  }
];

const CASIO_TRICKS = [
  {
    id: "c1",
    badge: "Dạng 2 · JFET / MOSFET",
    saving: "Tiết kiệm ~5–7 phút / bài",
    title: "Bấm thẳng phương trình Shockley bằng SHIFT + SOLVE (không cần khai triển bậc 2)",
    whySlow: "Khai triển $I_D = I_{DSS}(1 - (V_G - I_D R_S)/V_P)^2$ thành $aI_D^2 + bI_D + c = 0$ rồi tính $\\Delta$ cực dễ nhầm dấu âm của $V_P$ và nhầm đơn vị $\\text{mA} \\leftrightarrow \\text{k}\\Omega$.",
    keysHtml: `
      <ol style="margin:6px 0 0 18px;line-height:1.7">
        <li><strong>Mẹo đơn vị vàng:</strong> Giữ nguyên $I_D, I_{DSS}$ theo <strong>mA</strong> và $R_S$ theo <strong>kΩ</strong> (vì $\\text{mA}\\cdot\\text{k}\\Omega = \\text{V}$!).</li>
        <li>Nhập thẳng vào màn hình: <code>X = I_DSS × (1 - (V_G - X × R_S) ÷ V_P)²</code> (dấu <code>=</code> nhập bằng <code>ALPHA + CALC</code>).</li>
        <li>Bấm <code>SHIFT + CALC</code> (SOLVE), nhập giá trị đoán đầu <code>X = I_DSS ÷ 2</code> rồi bấm <code>=</code>.</li>
        <li><strong>Kiểm tra nghiệm hợp lệ:</strong> Nghiệm đúng phải thỏa $0 < X < I_{DSS}$. Nếu máy ra nghiệm $> I_{DSS}$, bấm lại <code>SHIFT + CALC</code> và nhập đoán đầu <code>X = 0.1</code> rồi <code>=</code>.</li>
      </ol>
    `,
    writeInExam: "Ghi rõ: (1) Phương trình Shockley và $V_{GS} = V_G - I_D R_S$ → (2) Thay số vào phương trình → (3) \"Giải phương trình bậc 2 kết hợp điều kiện $0 < I_D < I_{DSS}$ ta được $I_{DQ} = \\dots\\text{ mA}$, suy ra $V_{GSQ} = \\dots\\text{ V}$\". Hoàn toàn hợp lệ, đạt điểm tối đa!"
  },
  {
    id: "c2",
    badge: "Dạng 1 · Phân cực BJT",
    saving: "Tránh lệch 0.5–1 V ở V_CE",
    title: "Chuỗi lưu biến nhớ STO (A, B, C, D) giải mạch cầu phân áp không sai số làm tròn",
    whySlow: "Nếu làm tròn $I_B$ quá sớm (ví dụ $0.0234\\text{ mA} \\to 0.02\\text{ mA}$), khi nhân với $\\beta = 100$ sẽ làm lệch $I_C$ và $V_{CE}$ rất nặng.",
    keysHtml: `
      <ol style="margin:6px 0 0 18px;line-height:1.7">
        <li>Tính $R_{th}$ (kΩ): nhập <code>(R1⁻¹ + R2⁻¹)⁻¹ =</code> rồi bấm <code>STO A</code>.</li>
        <li>Tính $V_{th}$ (V): nhập <code>V_CC × R2 ÷ (R1 + R2) =</code> rồi bấm <code>STO B</code>.</li>
        <li>Tính $I_B$ (mA): nhập <code>(B - 0.7) ÷ (A + (β + 1) × R_E) =</code> rồi bấm <code>STO C</code>.</li>
        <li>Tính $I_C$ (mA): <code>β × C =</code> → <code>STO D</code>. Tính ngay $V_{CE}$ (V): <code>V_CC - D × R_C - (β + 1) × C × R_E =</code>.</li>
      </ol>
    `,
    writeInExam: "Ghi công thức $R_{th}, V_{th}, I_B, I_C, V_{CE}$ rồi ghi kết quả làm tròn 3–4 chữ số thập phân (riêng $I_B$ nên đổi sang $\\mu\\text{A}$ cho đẹp), vẫn dùng số lưu trong `STO` để tính các bước tiếp theo."
  },
  {
    id: "c3",
    badge: "Dạng 3 · Op-Amp (KĐTT)",
    saving: "Giải mọi mạch cộng/trừ/lọc trong 10 giây",
    title: "Dùng SOLVE cho mạch Op-Amp nhiều nhánh DC & MODE 2 (CMPLX) cho mạch lọc AC",
    whySlow: "Mạch Op-Amp có 3–4 điện trở nối vào nút $(-)$ hoặc mạch lọc tích cực có tụ $C$ nếu biến đổi đại số tay rất dễ nhầm dấu trừ.",
    keysHtml: `
      <ol style="margin:6px 0 0 18px;line-height:1.7">
        <li><strong>Mạch DC nhiều nhánh:</strong> Viết 1 dòng KCL tại nút $(-)$ (với $V_- = V_+$), đặt $U_{\\text{ra}}$ là <code>X</code>, nhập thẳng vào máy rồi <code>SHIFT + CALC → =</code>.</li>
        <li><strong>Mạch lọc tích cực có tụ $C$:</strong> Vào <code>MENU → 2</code> (CMPLX), đặt $Z_C = \\frac{1}{2\\pi f C\\, i}$ (bấm <code>ENG</code> để nhập <code>i</code>). Tính $K_u = -Z_f / Z_1$.</li>
        <li>Lấy biên độ $|K_u|$: <code>SHIFT + (</code> (<code>Abs</code>); lấy góc pha chuẩn góc phần tư: <code>OPTN → 1</code> (<code>Arg</code>).</li>
      </ol>
    `,
    writeInExam: "Ghi rõ: \"Vì Op-Amp lý tưởng có hồi tiếp âm nên $I_+ = I_- = 0,\\; V_- = V_+$\", viết phương trình KCL tại nút $(-)$, thay số và ghi thẳng đáp số $U_{\\text{ra}}$."
  },
  {
    id: "c4",
    badge: "Dạng 6 · Ổn áp Zener",
    saving: "Kiểm tra 4 biên trong 15 giây",
    title: "Dùng phím CALC thay liên tiếp 4 biên (U_vmin, U_vmax, R_Lmin, R_Lmax)",
    whySlow: "Bài Zener hay hỏi dải dòng $I_{Z,\\min}, I_{Z,\\max}$ và công suất $P_{Z,\\max}$ khi cả $U_v$ lẫn $R_L$ cùng biến thiên — bấm lại 4 lần rất dễ bấm nhầm số.",
    keysHtml: `
      <ol style="margin:6px 0 0 18px;line-height:1.7">
        <li>Nhập đúng 1 lần biểu thức: <code>(X - V_Z) ÷ R_s - V_Z ÷ Y</code> (với <code>X</code> là $U_v$, <code>Y</code> là $R_L$; lưu ý đồng bộ $\\Omega$ hoặc $\\text{k}\\Omega$).</li>
        <li>Bấm phím <code>CALC</code>: nhập <code>X = U_vmin</code>, <code>Y = R_Lmin</code> → ra ngay $I_{Z,\\min}$ (kiểm tra $I_{Z,\\min} \\ge I_{Z\\text{min(đề)}}$).</li>
        <li>Bấm <code>=</code> để <code>CALC</code> tiếp: nhập <code>X = U_vmax</code>, <code>Y = R_Lmax</code> → ra ngay $I_{Z,\\max}$, rồi nhân $V_Z$ ra $P_{Z,\\max}$.</li>
      </ol>
    `,
    writeInExam: "Ghi rõ 2 trường hợp cực trị: (1) $I_{Z,\\min}$ xảy ra khi $U_v$ nhỏ nhất & $R_L$ nhỏ nhất ($I_L$ lớn nhất); (2) $I_{Z,\\max}$ xảy ra khi $U_v$ lớn nhất & $R_L$ lớn nhất ($I_L$ nhỏ nhất), rồi ghi số từ phím `CALC`."
  },
  {
    id: "c5",
    badge: "Dạng 4 & 5 · OTL & Cầu Wien",
    saving: "Không nhầm đơn vị nF, µF, kΩ và π",
    title: "Phím ×10ˣ / ENG giải ngược f₀ = 1/(2πRC) và kiểm tra nhanh hiệu suất OTL",
    whySlow: "Sai số hay gặp nhất ở Cầu Wien là đếm nhầm số 0 của $10\\text{ nF} = 10\\times 10^{-9}\\text{ F}$, còn ở OTL hay nhầm biên độ $U_{Lm}$ với trị hiệu dụng $U_L$.",
    keysHtml: `
      <ol style="margin:6px 0 0 18px;line-height:1.7">
        <li><strong>Cầu Wien:</strong> Nhập <code>f_0 = 1 ÷ (2π × X × C)</code> (dùng phím <code>×10ˣ</code> ở hàng cuối: $\\text{k}\\Omega \\to 10^3$, $\\mu\\text{F} \\to 10^{-6}$, $\\text{nF} \\to 10^{-9}$), bấm <code>SHIFT + CALC → =</code>. Bấm <code>ENG</code> để đổi kết quả sang $\\text{k}\\Omega$ / $\\text{nF}$ tự động!</li>
        <li><strong>OTL:</strong> Lưu biên độ $U_{Lm}$ vào <code>STO A</code>. Tính $P_L = A^2 / (2R_L)$ → <code>STO B</code>; tính $P_{DC}$ → <code>STO C</code>; bấm <code>B ÷ C × 100</code>. Nếu thấy $\\eta > 78.5\\%$ là chắc chắn nhầm hệ số 2 hoặc $\\sqrt{2}$!</li>
      </ol>
    `,
    writeInExam: "Ghi công thức tổng quát $f_0 = \\frac{1}{2\\pi RC}$ (hoặc $P_L, P_{DC}, \\eta$), thay số kèm đơn vị chuẩn SI, rồi ghi kết quả đã đổi gọn bằng phím `ENG`."
  }
];

const BRIDGE_QUIZ = [
  {
    q: "1. Khi phân tích chế độ một chiều (DC) để tìm điểm làm việc tĩnh Q của mạch khuếch đại BJT/FET, ta xử lý các tụ điện nối tầng $C$ như thế nào?",
    options: [
      "Coi tụ $C$ là ngắn mạch ($Z_C = 0$).",
      "Coi tụ $C$ là hở mạch ($Z_C = \\infty$, dòng DC qua tụ bằng $0$).",
      "Giữ nguyên $Z_C = 1/(j\\omega C)$."
    ],
    ans: 1,
    explain: "Giống hệt trong LTM: ở tần số $\\omega = 0$ (DC), dung kháng $X_C = 1/(\\omega C) \\to \\infty$ nên tụ điện hở mạch hoàn toàn."
  },
  {
    q: "2. Trong mạch Op-Amp lý tưởng có hồi tiếp âm, hai quy tắc vàng giúp giải mạch bằng KCL của LTM là gì?",
    options: [
      "$I_+ = I_- = 0$ và $V_+ = V_-$.",
      "$I_+ = I_- \\neq 0$ và $V_{\\text{ra}} = 0$.",
      "$V_+ = V_{CC}$ và $V_- = 0$."
    ],
    ans: 0,
    explain: "Tổng trở vào vô cùng lớn nên $I_+ = I_- = 0$; độ lợi vòng hở vô cùng lớn kèm hồi tiếp âm nên $V_+ = V_-$."
  },
  {
    q: "3. Tại sao giải phân cực JFET/MOSFET thường nhanh hơn BJT nếu biết dùng Casio `SHIFT + SOLVE`?",
    options: [
      "Vì $V_{GS}$ luôn bằng $0.7\\text{ V}$.",
      "Vì cực cổng cách ly ($I_G = 0$, $I_D = I_S$) nên chỉ cần giải 1 phương trình Shockley 1 ẩn $I_D$.",
      "Vì JFET không có điện trở $R_S$."
    ],
    ans: 1,
    explain: "Do $I_G = 0$, ta biết ngay $V_G$ từ cầu phân áp, viết $V_{GS} = V_G - I_D R_S$ rồi thay thẳng vào Shockley và bấm `SHIFT + SOLVE`."
  },
  {
    q: "4. Khi bấm Casio giải phương trình Shockley cho JFET ra 2 nghiệm $I_D$, ta chọn nghiệm nào?",
    options: [
      "Luôn chọn nghiệm lớn hơn.",
      "Chọn nghiệm thỏa $0 < I_D < I_{DSS}$ (tương ứng $V_{GS}$ nằm giữa $0$ và $V_P$).",
      "Chọn nghiệm âm."
    ],
    ans: 1,
    explain: "Parabol Shockley chỉ có nghĩa vật lý trên nhánh $0 < I_D < I_{DSS}$ (với JFET kênh N: $V_P < V_{GS} < 0$). Nghiệm lớn hơn $I_{DSS}$ là nghiệm ảo toán học."
  },
  {
    q: "5. Mạch dao động Cầu Wien liên hệ trực tiếp với kiến thức nào của Tín hiệu & Hệ thống (THHT)?",
    options: [
      "Biến đổi Z ngược.",
      "Hệ thống hồi tiếp dương đạt tiêu chuẩn Barkhausen $K\\cdot\\beta(j\\omega_0) = 1$ (pha $= 0^\\circ$, biên độ $= 1$).",
      "Lấy mẫu Nyquist."
    ],
    ans: 1,
    explain: "Mạch hồi tiếp dương duy trì dao động điều hòa khi vòng lặp có tổng góc pha bằng $0^\\circ$ (ra $f_0 = \\frac{1}{2\\pi RC}$) và độ lợi vòng $\\ge 1$ (ra $K \\ge 3$)."
  }
];

function setBridgeSub(sub) {
  bridgeSubTab = sub;
  const root = document.getElementById("appView");
  if (root) {
    renderBridgeView(root);
    if (typeof renderMath === "function") renderMath(root);
  }
}

function answerBridgeQuiz(idx, choice) {
  bridgeQuizAnswers[idx] = choice;
  const root = document.getElementById("appView");
  if (root) {
    renderBridgeView(root);
    if (typeof renderMath === "function") renderMath(root);
  }
}

function renderBridgeView(root) {
  const showConcept = bridgeSubTab === "all" || bridgeSubTab === "concept";
  const showCasio = bridgeSubTab === "all" || bridgeSubTab === "casio";
  const showQuiz = bridgeSubTab === "all" || bridgeSubTab === "quiz";

  const correctCount = BRIDGE_QUIZ.filter((q, i) => bridgeQuizAnswers[i] === q.ans).length;
  const answeredCount = Object.keys(bridgeQuizAnswers).length;

  root.innerHTML = `
    <div class="page-header">
      <div>
        <h2>Học từ gốc (từ LTM &amp; THHT) &amp; Mẹo Casio tự luận</h2>
        <p>Cầu nối nhanh cho người đã hiểu Lý thuyết mạch &amp; Tín hiệu Hệ thống — kèm bí kíp bấm Casio fx-580VN X hợp lệ 100% trong bài thi tự luận.</p>
      </div>
      <div class="action-row">
        <button class="btn btn-primary btn-sm" onclick="setView('d3')">Bắt đầu từ Dạng 3 (Op-Amp) →</button>
      </div>
    </div>

    <!-- Filter bar -->
    <div class="filter-bar" style="margin-bottom:16px">
      <button class="filter-chip ${bridgeSubTab === "all" ? "active" : ""}" onclick="setBridgeSub('all')">Xem tất cả</button>
      <button class="filter-chip ${bridgeSubTab === "concept" ? "active" : ""}" onclick="setBridgeSub('concept')">🧭 1. Hiểu từ gốc (LTM &amp; THHT → LKDT)</button>
      <button class="filter-chip ${bridgeSubTab === "casio" ? "active" : ""}" onclick="setBridgeSub('casio')">🧮 2. Mẹo Casio fx-580VN X tự luận</button>
      <button class="filter-chip ${bridgeSubTab === "quiz" ? "active" : ""}" onclick="setBridgeSub('quiz')">⚡ 3. Mini-Quiz 5 câu (${correctCount}/${BRIDGE_QUIZ.length})</button>
    </div>

    ${showConcept ? `
      <!-- Core Mental Model -->
      <div class="card" style="border-left:4px solid var(--primary)">
        <div class="item-meta">
          <span class="badge badge-teal">Tư duy cốt lõi</span>
          <span class="badge badge-amber">LTM + THHT → LKDT</span>
        </div>
        <h3 style="margin:6px 0 8px">Bản chất toàn bộ môn LKDT chỉ gói trong 1 nguyên lý xếp chồng (DC + AC)</h3>
        <div class="grid-2" style="margin-top:10px">
          <div style="background:var(--surface-alt);border:1px solid var(--border);border-radius:10px;padding:12px;font-size:13.5px">
            <strong style="color:var(--primary)">Lớp 1 · Chế độ một chiều (DC — Phân cực)</strong>
            <p style="margin:6px 0 0">Cấp nguồn $V_{CC}$ để đặt điểm làm việc tĩnh $Q$ (mở sẵn "van" ở mức giữa để tín hiệu không bị méo). Khi giải DC: <strong>mọi tụ $C$ hở mạch</strong>, nguồn AC nối đất → quay về <strong>KCL / KVL / Thévenin thuần túy của LTM</strong>.</p>
          </div>
          <div style="background:var(--surface-alt);border:1px solid var(--border);border-radius:10px;padding:12px;font-size:13.5px">
            <strong style="color:var(--accent)">Lớp 2 · Chế độ xoay chiều tín hiệu nhỏ (AC)</strong>
            <p style="margin:6px 0 0">Xung quanh điểm $Q$, linh kiện phi tuyến được <strong>tuyến tính hóa</strong> thành mạch tương đương (nguồn dòng phụ thuộc $g_m v$). Khi giải AC: tụ nối tầng <strong>ngắn mạch</strong>, nguồn $V_{CC}$ nối đất → quay về <strong>mạng 4 cực &amp; hàm truyền $H(j\\omega)$ của LTM + THHT</strong>.</p>
          </div>
        </div>
      </div>

      <!-- 5 Stages -->
      <div style="margin:14px 0 8px;font-size:13px;font-weight:700;color:var(--text-muted);letter-spacing:.03em;text-transform:uppercase">
        Lộ trình 5 chặng học từ dễ → khó (nhảy thẳng vào bài tập sau mỗi chặng)
      </div>
      <div style="display:flex;flex-direction:column;gap:12px;margin-bottom:20px">
        ${BRIDGE_STAGES.map(st => `
          <div class="card" style="margin-bottom:0">
            <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px">
              <div class="item-meta" style="margin:0">
                <span class="badge badge-teal">${st.step}</span>
                <span class="badge badge-gray">Gốc: ${st.ltmLink}</span>
              </div>
              <button class="btn btn-primary btn-sm" onclick="setView('${st.dangKey}')">${st.dangLabel}</button>
            </div>
            <h3 style="margin:4px 0 6px;font-size:15.5px">${st.title}</h3>
            <p style="font-size:13.5px;color:var(--text-muted);margin:0 0 6px"><em>Trực giác:</em> ${st.intuition}</p>
            <div style="font-size:13.5px">${st.rulesHtml}</div>
          </div>
        `).join("")}
      </div>
    ` : ""}

    ${showCasio ? `
      <div class="card" style="border-left:4px solid var(--accent)">
        <div class="item-meta">
          <span class="badge badge-amber">Quy tắc vàng tự luận</span>
          <span class="badge badge-green">100% hợp lệ phòng thi</span>
        </div>
        <h3 style="margin:6px 0 6px">Cách trình bày khi dùng Casio bấm tắc để KHÔNG BAO GIỜ bị trừ điểm</h3>
        <p style="font-size:13.5px;margin:0">
          Trong thi tự luận LKDT, giảng viên chấm điểm theo <strong>phương trình vật lý (KCL/KVL/Shockley/Barkhausen) + kết quả cuối + điều kiện chọn nghiệm</strong>, không bắt bạn giải $\\Delta$ bậc 2 hay nhân chia số thập phân bằng tay.
          Hãy luôn viết đủ 3 dòng: <strong>(1) Công thức / phương trình theo ký hiệu → (2) Thay số → (3) Ghi kết quả bấm Casio + đơn vị + kiểm tra điều kiện</strong>.
        </p>
      </div>

      <div style="display:flex;flex-direction:column;gap:12px;margin-bottom:20px">
        ${CASIO_TRICKS.map(tr => `
          <div class="card" style="margin-bottom:0">
            <div class="item-meta">
              <span class="badge badge-teal">${tr.badge}</span>
              <span class="badge badge-green">⚡ ${tr.saving}</span>
            </div>
            <h3 style="margin:6px 0 6px;font-size:15.5px">${tr.title}</h3>
            <p style="font-size:13px;color:var(--text-muted);margin:0 0 8px"><strong>Vì sao làm tay tốn thời gian:</strong> ${tr.whySlow}</p>
            <div style="background:var(--surface-alt);border:1px solid var(--border);border-radius:10px;padding:10px 12px;font-size:13.5px;margin-bottom:8px">
              <strong style="color:var(--primary)">Thao tác Casio fx-580VN X:</strong>
              ${tr.keysHtml}
            </div>
            <div style="font-size:13px;padding:8px 10px;border-radius:8px;background:var(--success-soft);color:var(--text)">
              <strong>✍️ Cách ghi vào bài tự luận:</strong> ${tr.writeInExam}
            </div>
          </div>
        `).join("")}
      </div>
    ` : ""}

    ${showQuiz ? `
      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px">
          <div>
            <h3 style="margin:0">Mini-Quiz 5 câu — Kiểm tra bạn đã "thông" bản chất chưa</h3>
            <p style="font-size:13px;color:var(--text-muted);margin:4px 0 0">Đã trả lời: ${answeredCount}/${BRIDGE_QUIZ.length} · Đúng: <strong>${correctCount}/${BRIDGE_QUIZ.length}</strong></p>
          </div>
          ${answeredCount > 0 ? `<button class="btn btn-ghost btn-sm" onclick="bridgeQuizAnswers={}; setBridgeSub(bridgeSubTab)">↺ Làm lại</button>` : ""}
        </div>

        <div style="display:flex;flex-direction:column;gap:12px">
          ${BRIDGE_QUIZ.map((item, idx) => {
            const picked = bridgeQuizAnswers[idx];
            const isAnswered = picked !== undefined;
            return `
              <div style="border:1px solid var(--border);border-radius:10px;padding:12px;background:var(--surface-alt)">
                <div style="font-weight:600;font-size:13.5px;margin-bottom:8px">${item.q}</div>
                <div style="display:flex;flex-direction:column;gap:6px">
                  ${item.options.map((opt, oi) => {
                    let style = "text-align:left;justify-content:flex-start;padding:8px 10px;font-size:13px;border:1px solid var(--border);border-radius:8px;background:var(--surface);color:var(--text);cursor:pointer;";
                    if (isAnswered) {
                      if (oi === item.ans) style += "border-color:var(--success);background:var(--success-soft);font-weight:600;";
                      else if (oi === picked) style += "border-color:#dc2626;background:rgba(220,38,38,.12);";
                    }
                    return `<button style="${style}" onclick="answerBridgeQuiz(${idx}, ${oi})">${opt}</button>`;
                  }).join("")}
                </div>
                ${isAnswered ? `
                  <div style="margin-top:8px;font-size:12.5px;color:${picked === item.ans ? "var(--success)" : "#dc2626"}">
                    ${picked === item.ans ? "✅ Chính xác! " : "❌ Chưa đúng. "}${item.explain}
                  </div>
                ` : ""}
              </div>
            `;
          }).join("")}
        </div>
      </div>
    ` : ""}
  `;
}
