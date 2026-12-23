/* ==========================================================================
   Prac_LKDT — Bộ Ôn Tập Chuẩn Giảng Viên (D25CQVT02N — 4 Câu / 16 Bài)
   Bám sát 100% file: Ôn_tập_môn_LK_va_MDT_D25VT02.pdf
   ========================================================================== */

let gvFilter = "all"; // 'all' | 'c1' | 'c2' | 'c3' | 'c4' | 'formulas'
let gvOpenSolutions = {};
let gvDoneMap = JSON.parse(localStorage.getItem("prac_lkdt_gv_done_v1") || "{}");

function saveGvDone() {
  try { localStorage.setItem("prac_lkdt_gv_done_v1", JSON.stringify(gvDoneMap)); } catch (e) {}
}

const GV_PROBLEMS = [
  /* ==================== CÂU 1: KĐ ĐA TẦNG (4 MẠCH) ==================== */
  {
    id: "gv_1_1", group: "c1", badge: "Câu 1 · Mạch 1.1", tag: "JFET (CS) + BJT (CE) · Ghép RC",
    title: "Mạch KĐ 2 tầng ghép RC: JFET (tự phân cực) + BJT (phân áp)",
    promptHtml: `
      <strong>Thông số từ đề (Trang 1–2):</strong> Nguồn $+20\\text{ V}$.<br/>
      • <strong>Tầng 1 (JFET):</strong> $R_D = 2{,}4\\text{ k}\\Omega$, $R_G = 3{,}3\\text{ M}\\Omega$, $R_S = 680\\,\\Omega$, $C_S = 100\\,\\mu\\text{F}$, $I_{DSS} = 10\\text{ mA}$, $V_P = -4\\text{ V}$.<br/>
      • <strong>Tầng 2 (BJT):</strong> $R_1 = 15\\text{ k}\\Omega$, $R_2 = 4{,}7\\text{ k}\\Omega$, $R_C = 2{,}2\\text{ k}\\Omega$, $R_E = 1\\text{ k}\\Omega$, $C_E = 100\\,\\mu\\text{F}$, $\\beta = 200$.<br/>
      <strong>Yêu cầu (a → e):</strong> (a) Đọc 4 vạch màu $R_D = 2{,}4\\text{ k}\\Omega \\pm 5\\%$; (b) Tên gọi mạch; (c) Phân tích DC 2 tầng &amp; hệ số ổn định nhiệt $S$ tầng 2; (d) Mạch tương đương AC tín hiệu nhỏ; (e) Tính $A_v, V_o$ (với $V_i = 1\\text{ mV}$ trên hình và $10\\text{ mV}$ theo câu e), $Z_{\\text{in}}, Z_{\\text{out}}$.
    `,
    solutionHtml: `
      <p><strong>a) Đọc 4 vạch màu cho $R_D = 2{,}4\\text{ k}\\Omega = 24 \\times 10^2\\,\\Omega \\pm 5\\%$:</strong><br/>
      Vạch 1: <strong>Đỏ (2)</strong> – Vạch 2: <strong>Vàng (4)</strong> – Vạch 3: <strong>Đỏ ($\\times 10^2$)</strong> – Vạch 4: <strong>Vàng kim / Nhũ vàng ($\\pm 5\\%$)</strong>.</p>
      <p><strong>b) Tên gọi:</strong> Mạch khuếch đại đa tầng (2 tầng) <strong>ghép tụ RC</strong> gồm Tầng 1 JFET mắc <strong>nguồn chung (CS)</strong> + Tầng 2 BJT mắc <strong>cực phát chung (CE)</strong>.</p>
      <p><strong>c) Phân tích DC (mọi tụ điện hở mạch) &amp; Hệ số ổn định nhiệt $S$:</strong></p>
      <ul style="margin:4px 0 6px 18px">
        <li><strong>Tầng 1 (JFET tự phân cực):</strong> $V_G = 0 \\Rightarrow V_{GS} = -I_D R_S = -0{,}68 I_D$.<br/>
        Shockley: $I_D = 10\\left(1 - \\dfrac{-0{,}68 I_D}{-4}\\right)^2 = 10(1 - 0{,}17 I_D)^2$.<br/>
        <em>Mẹo Casio (SOLVE):</em> Nhập <code>X = 10(1 - 0.17X)²</code>, đoán <code>X = 3</code> → chọn nghiệm $0 < I_D < 10\\text{ mA}$:<br/>
        $\\Rightarrow I_{DQ} \\approx \\mathbf{2{,}78\\text{ mA}}$; &nbsp; $V_{GSQ} = -0{,}68\\times 2{,}78 \\approx \\mathbf{-1{,}89\\text{ V}}$; &nbsp; $V_{DSQ} = 20 - 2{,}78(2{,}4 + 0{,}68) \\approx \\mathbf{11{,}44\\text{ V}}$.</li>
        <li><strong>Tầng 2 (BJT phân áp):</strong><br/>
        $V_{th} = 20\\cdot\\dfrac{4{,}7}{15 + 4{,}7} \\approx 4{,}772\\text{ V}$; &nbsp; $R_{th} = 15 \\parallel 4{,}7 \\approx 3{,}579\\text{ k}\\Omega$.<br/>
        $I_{BQ} = \\dfrac{4{,}772 - 0{,}7}{3{,}579 + 201\\cdot 1} \\approx \\mathbf{19{,}9\\,\\mu\\text{A}}$; &nbsp; $I_{CQ} = 200 I_{BQ} \\approx \\mathbf{3{,}98\\text{ mA}}$; &nbsp; $I_{EQ} \\approx \\mathbf{4{,}00\\text{ mA}}$.<br/>
        $V_{CEQ} = 20 - 3{,}98(2{,}2) - 4{,}00(1) \\approx \\mathbf{7{,}24\\text{ V}}$ (chế độ khuếch đại).</li>
        <li><strong>Hệ số ổn định nhiệt $S$ tầng 2:</strong><br/>
        $S = \\dfrac{(1 + \\beta)(1 + R_{th}/R_E)}{1 + \\beta + R_{th}/R_E} = \\dfrac{201(1 + 3{,}579/1)}{201 + 3{,}579} \\approx \\mathbf{4{,}50}$.</li>
      </ul>
      <p><strong>d) Mạch tương đương AC tín hiệu nhỏ:</strong> Tụ nối tầng và tụ rẽ mạch $C_S, C_E$ đều <strong>ngắn mạch</strong>; nguồn $+20\\text{ V}$ nối đất. Tầng 1 thay JFET bằng nguồn dòng $g_m v_{gs}$ song song $R_D$ nối vào ngõ vào tầng 2 ($R_1 \\parallel R_2 \\parallel \\beta r_e$); tầng 2 thay BJT bằng $\\beta r_e$ và nguồn dòng $\\beta i_b$ song song $R_C$.</p>
      <p><strong>e) Tính tham số AC:</strong></p>
      <ul style="margin:4px 0 0 18px">
        <li><strong>Hỗ dẫn JFET:</strong> $g_{m0} = \\dfrac{2 I_{DSS}}{|V_P|} = 5\\text{ mS} \\Rightarrow g_m = 5\\left(1 - \\dfrac{-1{,}891}{-4}\\right) \\approx \\mathbf{2{,}64\\text{ mS}}$.</li>
        <li><strong>Tầng 2 (BJT):</strong> $r_e = \\dfrac{26\\text{ mV}}{I_{EQ}} = \\dfrac{26}{4{,}00} = \\mathbf{6{,}50\\,\\Omega}$; &nbsp; $\\beta r_e = 200\\times 6{,}5 = 1{,}30\\text{ k}\\Omega$.<br/>
        $Z_{\\text{in2}} = R_{th} \\parallel \\beta r_e = 3{,}579 \\parallel 1{,}30 \\approx \\mathbf{0{,}954\\text{ k}\\Omega}$; &nbsp; $A_{v2} = -\\dfrac{R_C}{r_e} = -\\dfrac{2200}{6{,}5} \\approx \\mathbf{-338{,}5}$.</li>
        <li><strong>Tầng 1 (tải là $R_D \\parallel Z_{\\text{in2}}$):</strong> $R_{L1} = 2{,}4 \\parallel 0{,}954 \\approx 0{,}682\\text{ k}\\Omega \\Rightarrow A_{v1} = -g_m R_{L1} = -2{,}64\\times 0{,}682 \\approx \\mathbf{-1{,}80}$.</li>
        <li><strong>Toàn mạch:</strong> $A_v = A_{v1}\\cdot A_{v2} = (-1{,}80)(-338{,}5) \\approx \\mathbf{+609}$ (đồng pha).<br/>
        Nếu $V_i = 1\\text{ mV} \\Rightarrow V_o \\approx \\mathbf{0{,}609\\text{ V}}$ (nếu lấy $V_i = 10\\text{ mV}$ theo đề câu e: $V_o \\approx 6{,}09\\text{ V}$).<br/>
        $Z_{\\text{in}} = R_G = \\mathbf{3{,}3\\text{ M}\\Omega}$; &nbsp; $Z_{\\text{out}} = R_C = \\mathbf{2{,}2\\text{ k}\\Omega}$.</li>
      </ul>
    `
  },
  {
    id: "gv_1_2", group: "c1", badge: "Câu 1 · Mạch 1.2", tag: "JFET (CS) + JFET (CS) · Ghép RC",
    title: "Mạch KĐ 2 tầng ghép RC giống nhau: JFET + JFET",
    promptHtml: `
      <strong>Thông số (Trang 1):</strong> Nguồn $+20\\text{ V}$, hai tầng JFET tự phân cực giống hệt nhau: $R_D = 2{,}4\\text{ k}\\Omega$, $R_G = 3{,}3\\text{ M}\\Omega$, $R_S = 680\\,\\Omega$, $C_S = 20\\,\\mu\\text{F}$, $I_{DSS} = 10\\text{ mA}$, $V_P = -4\\text{ V}$, $V_i = 10\\text{ mV}$.<br/>
      <strong>Yêu cầu:</strong> Điểm tĩnh DC 2 tầng, độ lợi áp $A_v$, điện áp ra $V_o$, $Z_{\\text{in}}$, $Z_{\\text{out}}$.
    `,
    solutionHtml: `
      <ul style="margin:4px 0 0 18px">
        <li><strong>Tên mạch:</strong> Khuếch đại 2 tầng JFET nguồn chung (CS–CS) ghép tụ RC.</li>
        <li><strong>Phân tích DC (2 tầng giống hệt nhau):</strong><br/>
        $I_{DQ1} = I_{DQ2} \\approx \\mathbf{2{,}78\\text{ mA}}$; &nbsp; $V_{GSQ1} = V_{GSQ2} \\approx \\mathbf{-1{,}89\\text{ V}}$; &nbsp; $V_{DSQ1} = V_{DSQ2} \\approx \\mathbf{11{,}44\\text{ V}}$.</li>
        <li><strong>Tham số AC:</strong> $g_{m1} = g_{m2} \\approx \\mathbf{2{,}64\\text{ mS}}$.<br/>
        Do $Z_{\\text{in2}} = R_G = 3{,}3\\text{ M}\\Omega \\gg R_D = 2{,}4\\text{ k}\\Omega$ nên tầng 2 hầu như <strong>không gây tải</strong> cho tầng 1:<br/>
        $R_{L1} = 2{,}4\\text{ k}\\Omega \\parallel 3{,}3\\text{ M}\\Omega \\approx 2{,}398\\text{ k}\\Omega \\Rightarrow A_{v1} \\approx A_{v2} = -2{,}637 \\times 2{,}4 \\approx \\mathbf{-6{,}33}$.</li>
        <li><strong>Toàn mạch:</strong> $A_v = (-6{,}32)(-6{,}33) \\approx \\mathbf{+40{,}0}$; &nbsp; $V_o = 40 \\times 10\\text{ mV} = \\mathbf{0{,}40\\text{ V}}$.<br/>
        $Z_{\\text{in}} = R_G = \\mathbf{3{,}3\\text{ M}\\Omega}$; &nbsp; $Z_{\\text{out}} = R_D = \\mathbf{2{,}4\\text{ k}\\Omega}$.</li>
      </ul>
    `
  },
  {
    id: "gv_1_3", group: "c1", badge: "Câu 1 · Mạch 1.3", tag: "BJT (CE) + BJT (CE) · Ghép RC",
    title: "Mạch KĐ 2 tầng ghép RC giống nhau: BJT + BJT",
    promptHtml: `
      <strong>Thông số (Trang 2):</strong> Nguồn $+20\\text{ V}$, hai tầng BJT phân áp giống hệt nhau: $R_1 = 15\\text{ k}\\Omega$, $R_2 = 4{,}7\\text{ k}\\Omega$, $R_C = 2{,}2\\text{ k}\\Omega$, $R_E = 1\\text{ k}\\Omega$, $C_E = 20\\,\\mu\\text{F}$, $\\beta = 200$, $V_i = 25\\,\\mu\\text{V}$.<br/>
      <strong>Yêu cầu:</strong> Điểm tĩnh DC, hệ số ổn định nhiệt $S$, $A_v, V_o, Z_{\\text{in}}, Z_{\\text{out}}$.
    `,
    solutionHtml: `
      <ul style="margin:4px 0 0 18px">
        <li><strong>Tên mạch:</strong> Khuếch đại 2 tầng BJT cực phát chung (CE–CE) ghép tụ RC.</li>
        <li><strong>Phân tích DC (2 tầng giống nhau):</strong><br/>
        $V_{th} = 4{,}772\\text{ V}$, $R_{th} = 3{,}579\\text{ k}\\Omega \\Rightarrow I_{BQ} \\approx 19{,}9\\,\\mu\\text{A}$, $I_{CQ} \\approx 3{,}98\\text{ mA}$, $I_{EQ} = \\mathbf{4{,}00\\text{ mA}}$, $V_{CEQ} \\approx \\mathbf{7{,}24\\text{ V}}$.<br/>
        <strong>Hệ số ổn định nhiệt $S$:</strong> $S = \\dfrac{201(1 + 3{,}579)}{201 + 3{,}579} \\approx \\mathbf{4{,}50}$.</li>
        <li><strong>Tham số AC:</strong> $r_e = \\dfrac{26}{4} = 6{,}50\\,\\Omega$, $\\beta r_e = 1{,}30\\text{ k}\\Omega \\Rightarrow Z_{\\text{in1}} = Z_{\\text{in2}} = 3{,}579 \\parallel 1{,}30 \\approx \\mathbf{0{,}954\\text{ k}\\Omega}$.<br/>
        – Tầng 1: $R_{L1} = R_C \\parallel Z_{\\text{in2}} = 2{,}2 \\parallel 0{,}954 \\approx 0{,}665\\text{ k}\\Omega \\Rightarrow A_{v1} = -\\dfrac{665}{6{,}5} \\approx \\mathbf{-102{,}4}$.<br/>
        – Tầng 2: $A_{v2} = -\\dfrac{2200}{6{,}5} \\approx \\mathbf{-338{,}5}$.</li>
        <li><strong>Toàn mạch:</strong> $A_v = (-102{,}35)(-338{,}49) \\approx \\mathbf{+34\\,644}$.<br/>
        $V_o = 34\\,644 \\times 25\\,\\mu\\text{V} \\approx \\mathbf{0{,}866\\text{ V}}$; &nbsp; $Z_{\\text{in}} \\approx \\mathbf{0{,}954\\text{ k}\\Omega}$; &nbsp; $Z_{\\text{out}} = R_C = \\mathbf{2{,}2\\text{ k}\\Omega}$.</li>
      </ul>
    `
  },
  {
    id: "gv_1_4", group: "c1", badge: "Câu 1 · Mạch 1.4", tag: "Mạch Cascode (CE – CB)",
    title: "Mạch khuếch đại Cascode (Q1 mắc CE nối tiếp Q2 mắc CB)",
    promptHtml: `
      <strong>Thông số (Trang 2):</strong> $V_{CC} = 18\\text{ V}$, $R_{B1} = 6{,}8\\text{ k}\\Omega$, $R_{B2} = 5{,}6\\text{ k}\\Omega$, $R_{B3} = 4{,}7\\text{ k}\\Omega$, $R_C = 1{,}8\\text{ k}\\Omega$, $R_E = 1{,}1\\text{ k}\\Omega$, $\\beta_1 = \\beta_2 = 200$, $C_1 = 10\\,\\mu\\text{F}$, $C_E = 2\\,\\mu\\text{F}$.<br/>
      <strong>Yêu cầu:</strong> Tên mạch, phân tích DC ($Q_1, Q_2$), phân tích AC ($A_v, Z_{\\text{in}}, Z_{\\text{out}}$).
    `,
    solutionHtml: `
      <ul style="margin:4px 0 0 18px">
        <li><strong>Tên mạch:</strong> Mạch khuếch đại <strong>Cascode (CE – CB)</strong>: $Q_1$ mắc cực phát chung (CE), $Q_2$ mắc cực gốc chung (CB, vì $C_1$ nối tắt chân $B_2$ xuống đất ở AC) → triệt hiệu ứng Miller, mở rộng băng thông cao tần.</li>
        <li><strong>Phân tích DC (dùng xấp xỉ cầu phân áp cứng vì $\\beta = 200$ lớn):</strong><br/>
        Tổng cầu phân áp: $R_{\\Sigma} = 6{,}8 + 5{,}6 + 4{,}7 = 17{,}1\\text{ k}\\Omega$.<br/>
        $V_{B1} \\approx 18\\cdot\\dfrac{4{,}7}{17{,}1} \\approx \\mathbf{4{,}95\\text{ V}}$; &nbsp; $V_{B2} \\approx 18\\cdot\\dfrac{4{,}7 + 5{,}6}{17{,}1} \\approx \\mathbf{10{,}84\\text{ V}}$.<br/>
        $V_{E1} = V_{B1} - 0{,}7 \\approx 4{,}25\\text{ V} \\Rightarrow I_{E1} = \\dfrac{4{,}25}{1{,}1} \\approx \\mathbf{3{,}86\\text{ mA}} \\approx I_{C1} \\approx I_{C2}$.<br/>
        $V_{C1} = V_{E2} = V_{B2} - 0{,}7 \\approx 10{,}14\\text{ V} \\Rightarrow V_{CE1} = 10{,}14 - 4{,}25 = \\mathbf{5{,}89\\text{ V}}$.<br/>
        $V_{C2} = 18 - 3{,}86\\times 1{,}8 \\approx 11{,}05\\text{ V} \\Rightarrow V_{CE2} = 11{,}05 - 10{,}14 = \\mathbf{0{,}91\\text{ V}}$ (cả 2 BJT ở vùng khuếch đại).</li>
        <li><strong>Phân tích AC:</strong> $r_{e1} = r_{e2} = \\dfrac{26}{3{,}86} \\approx \\mathbf{6{,}73\\,\\Omega}$.<br/>
        – Tầng 1 (CE, tải là tổng trở vào cực E của CB bằng $r_{e2}$): $A_{v1} = -\\dfrac{r_{e2}}{r_{e1}} = \\mathbf{-1}$.<br/>
        – Tầng 2 (CB, không đảo pha): $A_{v2} = +\\dfrac{R_C}{r_{e2}} = \\dfrac{1800}{6{,}73} \\approx \\mathbf{+267{,}3}$.<br/>
        – Toàn mạch: $A_v = A_{v1}\\cdot A_{v2} \\approx \\mathbf{-267{,}3}$; &nbsp; $Z_{\\text{in}} = R_{B3} \\parallel R_{B2} \\parallel \\beta r_{e1} = 4{,}7 \\parallel 5{,}6 \\parallel 1{,}35 \\approx \\mathbf{0{,}88\\text{ k}\\Omega}$; &nbsp; $Z_{\\text{out}} = R_C = \\mathbf{1{,}8\\text{ k}\\Omega}$.</li>
      </ul>
    `
  },

  /* ==================== CÂU 2: OP-AMP NHIỀU TẦNG (4 MẠCH) ==================== */
  {
    id: "gv_2_1", group: "c2", badge: "Câu 2 · Mạch 2.1", tag: "3 tầng Op-Amp nối tiếp",
    title: "Mạch 3 tầng Op-Amp: Không đảo → Đảo → Đảo (Tính V₀)",
    promptHtml: `
      <strong>Thông số (Trang 3, hình 1):</strong> $V_1 = 20\\,\\mu\\text{V}$ vào cửa $(+)$ tầng 1.<br/>
      • Tầng 1 (KĐ không đảo): $R_1 = 18\\text{ k}\\Omega$, $R_{f1} = 510\\text{ k}\\Omega$.<br/>
      • Tầng 2 (KĐ đảo): $R_2 = 22\\text{ k}\\Omega$, $R_{f2} = 680\\text{ k}\\Omega$.<br/>
      • Tầng 3 (KĐ đảo): $R_3 = 33\\text{ k}\\Omega$, $R_{f3} = 750\\text{ k}\\Omega$.
    `,
    solutionHtml: `
      <p><strong>Trình bày tự luận chuẩn:</strong> Giả thiết cả 3 KĐTT đều lý tưởng và có hồi tiếp âm nên dòng vào bằng không ($I_+ = I_- = 0$) và $U_+ = U_-$. Gọi điện áp ngõ ra các tầng lần lượt là $V_{o1}, V_{o2}, V_o$:</p>
      <ul style="margin:4px 0 0 18px">
        <li><strong>Bước 1 — Xét tầng 1 (KĐ không đảo):</strong><br/>
        Có $U_{+1} = V_1 \\Rightarrow U_{-1} = V_1$. Viết KCL tại nút $(-)$ tầng 1:<br/>
        $\\dfrac{0 - V_1}{18\\text{k}} + \\dfrac{V_{o1} - V_1}{510\\text{k}} = 0 \\Rightarrow V_{o1} = \\left(1 + \\dfrac{510}{18}\\right)V_1 \\Rightarrow A_{v1} = \\dfrac{V_{o1}}{V_1} = 1 + \\dfrac{510}{18} \\approx \\mathbf{29{,}333}$.</li>
        <li><strong>Bước 2 — Xét tầng 2 (KĐ đảo):</strong><br/>
        Cửa $(+)$ nối đất nên $U_{-2} = U_{+2} = 0$. Viết KCL tại nút $(-)$ tầng 2:<br/>
        $\\dfrac{V_{o1} - 0}{22\\text{k}} + \\dfrac{V_{o2} - 0}{680\\text{k}} = 0 \\Rightarrow V_{o2} = -\\dfrac{680}{22}V_{o1} \\Rightarrow A_{v2} = \\dfrac{V_{o2}}{V_{o1}} = -\\dfrac{680}{22} \\approx \\mathbf{-30{,}909}$.</li>
        <li><strong>Bước 3 — Xét tầng 3 (KĐ đảo):</strong><br/>
        Tương tự, $U_{-3} = U_{+3} = 0$. KCL tại nút $(-)$ tầng 3:<br/>
        $\\dfrac{V_{o2}}{33\\text{k}} + \\dfrac{V_o}{750\\text{k}} = 0 \\Rightarrow V_o = -\\dfrac{750}{33}V_{o2} \\Rightarrow A_{v3} = -\\dfrac{750}{33} \\approx \\mathbf{-22{,}727}$.</li>
        <li><strong>Bước 4 — Hệ số khuếch đại toàn mạch &amp; $V_o$:</strong><br/>
        $A_v = A_{v1}\\cdot A_{v2}\\cdot A_{v3} = 29{,}333\\times(-30{,}909)\\times(-22{,}727) \\approx \\mathbf{+20\\,606{,}1}$.<br/>
        $V_o = A_v\\cdot V_1 = 20\\,606{,}1\\times 20\\times 10^{-6} \\approx \\mathbf{0{,}412\\text{ V}}$ ($412{,}1\\text{ mV}$).</li>
      </ul>
    `
  },
  {
    id: "gv_2_2", group: "c2", badge: "Câu 2 · Mạch 2.2", tag: "Lặp áp + Cộng đảo + Cộng đảo",
    title: "Mạch 3 IC (IC₁ lặp áp, IC₂ cộng đảo, IC₃ cộng đảo) — Tìm Ura1, Ura2, Ura",
    promptHtml: `
      <strong>Cấu trúc (Trang 3, hình 2):</strong> $U_1, U_2$ vào tầng cộng đảo $IC_2$ qua $R_1, R_2$ (hồi tiếp $R_3$) tạo $U_{ra2}$; đồng thời $U_2$ vào cửa $(+)$ của $IC_1$ (mắc lặp điện áp) tạo $U_{ra1}$. Sau đó $U_{ra2}$ (qua $R_4$) và $U_{ra1}$ (qua $R_5$) cùng đưa vào cửa $(-)$ của $IC_3$ (hồi tiếp $R_6$) tạo $U_{ra}$.
    `,
    solutionHtml: `
      <p><strong>Trình bày tự luận chuẩn:</strong> Giả thiết $IC_1, IC_2, IC_3$ là KĐTT lý tưởng có hồi tiếp âm nên $I_+ = I_- = 0$ và $U_+ = U_-$.</p>
      <ul style="margin:4px 0 0 18px">
        <li><strong>Bước 1 — Tìm $U_{ra1}$ (tại $IC_1$ — mạch lặp điện áp):</strong><br/>
        Cửa $(+)$ nối với $U_2$ nên $U_{+1} = U_2$. Ngõ ra $U_{ra1}$ nối trực tiếp về cửa $(-)$ nên $U_{-1} = U_{ra1}$.<br/>
        Vì $U_{-1} = U_{+1} \\Rightarrow \\mathbf{U_{ra1} = U_2}$.</li>
        <li><strong>Bước 2 — Tìm $U_{ra2}$ (tại $IC_2$ — mạch cộng đảo):</strong><br/>
        Cửa $(+)$ nối đất $\\Rightarrow U_{-2} = U_{+2} = 0$ (đất ảo). Viết KCL tại nút $(-)$ của $IC_2$:<br/>
        $\\dfrac{U_1 - 0}{R_1} + \\dfrac{U_2 - 0}{R_2} + \\dfrac{U_{ra2} - 0}{R_3} = 0 \\Rightarrow \\dfrac{U_{ra2}}{R_3} = -\\left(\\dfrac{U_1}{R_1} + \\dfrac{U_2}{R_2}\\right) \\Rightarrow \\mathbf{U_{ra2} = -R_3\\left(\\dfrac{U_1}{R_1} + \\dfrac{U_2}{R_2}\\right)}$.</li>
        <li><strong>Bước 3 — Tìm $U_{ra}$ (tại $IC_3$ — mạch cộng đảo):</strong><br/>
        Cửa $(+)$ nối đất $\\Rightarrow U_{-3} = U_{+3} = 0$. Viết KCL tại nút $(-)$ của $IC_3$:<br/>
        $\\dfrac{U_{ra2} - 0}{R_4} + \\dfrac{U_{ra1} - 0}{R_5} + \\dfrac{U_{ra} - 0}{R_6} = 0 \\Rightarrow \\mathbf{U_{ra} = -R_6\\left(\\dfrac{U_{ra2}}{R_4} + \\dfrac{U_{ra1}}{R_5}\\right)}$.</li>
        <li><strong>Bước 4 — Thế $U_{ra1}, U_{ra2}$ vào $U_{ra}$:</strong><br/>
        $U_{ra} = -R_6\\left[-\\dfrac{R_3}{R_4}\\left(\\dfrac{U_1}{R_1} + \\dfrac{U_2}{R_2}\\right) + \\dfrac{U_2}{R_5}\\right] = \\mathbf{\\dfrac{R_3 R_6}{R_1 R_4}U_1 + \\left(\\dfrac{R_3 R_6}{R_2 R_4} - \\dfrac{R_6}{R_5}\\right)U_2}$.</li>
      </ul>
    `
  },
  {
    id: "gv_2_3", group: "c2", badge: "Câu 2 · Mạch 2.3", tag: "KĐ đảo chia 2 nhánh (Đảo + Không đảo)",
    title: "Mạch 3 IC (IC₁ KĐ đảo → chia nhánh IC₂ đảo & IC₃ không đảo) — Tìm Ura1, Ura2",
    promptHtml: `
      <strong>Cấu trúc (Trang 3, hình 3):</strong> $U_v$ qua $R_1$ vào cửa $(-)$ của $IC_1$ (hồi tiếp $R_2$). Ngõ ra $IC_1$ đi qua $R_3$ rồi chia làm 2 nhánh: nhánh trên qua $R_4$ vào cửa $(-)$ của $IC_2$ (hồi tiếp $R_5$) cho $U_{ra1}$; nhánh dưới vào thẳng cửa $(+)$ của $IC_3$ (KĐ không đảo với $R_6, R_7$) cho $U_{ra2}$.
    `,
    solutionHtml: `
      <p><strong>Trình bày tự luận chuẩn:</strong> Giả thiết $IC_1, IC_2, IC_3$ là KĐTT lý tưởng có hồi tiếp âm nên $I_+ = I_- = 0$ và $U_+ = U_-$. Gọi điện áp ngõ ra của $IC_1$ là $U_{1o}$, điện áp tại nút chia nhánh sau $R_3$ là $V_x$:</p>
      <ul style="margin:4px 0 0 18px">
        <li><strong>Bước 1 — Xét $IC_1$ (KĐ đảo):</strong><br/>
        Cửa $(+)$ nối đất $\\Rightarrow U_{-1} = U_{+1} = 0$. Viết KCL tại nút $(-)$ của $IC_1$:<br/>
        $\\dfrac{U_v - 0}{R_1} + \\dfrac{U_{1o} - 0}{R_2} = 0 \\Rightarrow U_{1o} = -\\dfrac{R_2}{R_1}U_v$.</li>
        <li><strong>Bước 2 — Tìm điện áp nút chia nhánh $V_x$:</strong><br/>
        Tại $IC_2$, cửa $(+)$ nối đất $\\Rightarrow U_{-2} = U_{+2} = 0$ (đất ảo). Tại $IC_3$, dòng vào cửa $(+)$ bằng $0$ ($I_{+3} = 0$).<br/>
        Viết KCL tại nút $V_x$: $\\dfrac{V_x - U_{1o}}{R_3} + \\dfrac{V_x - 0}{R_4} + 0 = 0 \\Rightarrow V_x\\left(\\dfrac{1}{R_3} + \\dfrac{1}{R_4}\\right) = \\dfrac{U_{1o}}{R_3}$<br/>
        $\\Rightarrow V_x = U_{1o}\\cdot\\dfrac{R_4}{R_3 + R_4} = -\\dfrac{R_2 R_4}{R_1(R_3 + R_4)}U_v$.</li>
        <li><strong>Bước 3 — Tìm $U_{ra1}$ (tại $IC_2$ — KĐ đảo):</strong><br/>
        Viết KCL tại nút $(-)$ của $IC_2$ ($U_{-2} = 0$):<br/>
        $\\dfrac{V_x - 0}{R_4} + \\dfrac{U_{ra1} - 0}{R_5} = 0 \\Rightarrow U_{ra1} = -\\dfrac{R_5}{R_4}V_x = \\mathbf{+\\dfrac{R_2 R_5}{R_1(R_3 + R_4)}U_v}$.</li>
        <li><strong>Bước 4 — Tìm $U_{ra2}$ (tại $IC_3$ — KĐ không đảo):</strong><br/>
        Có $U_{+3} = V_x \\Rightarrow U_{-3} = V_x$. Viết KCL tại nút $(-)$ của $IC_3$:<br/>
        $\\dfrac{0 - V_x}{R_7} + \\dfrac{U_{ra2} - V_x}{R_6} = 0 \\Rightarrow U_{ra2} = \\left(1 + \\dfrac{R_6}{R_7}\\right)V_x = \\mathbf{-\\left(1 + \\dfrac{R_6}{R_7}\\right)\\dfrac{R_2 R_4}{R_1(R_3 + R_4)}U_v}$.</li>
      </ul>
      <p style="margin:6px 0 0;color:var(--accent)"><strong>⚠️ Bẫy cực hay nhầm:</strong> Không được bỏ qua $R_3$ vì $R_4$ kéo dòng về đất ảo $0\\text{ V}$ của $IC_2$, tạo thành cầu phân áp $R_3, R_4$ cho nút $V_x$!</p>
    `
  },
  {
    id: "gv_2_4", group: "c2", badge: "Câu 2 · Mạch 2.4", tag: "KĐ không đảo (IC₁) + Cộng đảo (IC₂)",
    title: "Mạch 2 IC (IC₁ KĐ không đảo qua R₂, R₃ → IC₂ cộng đảo với U₂) — Tìm Ura1, Ura",
    promptHtml: `
      <strong>Cấu trúc (Trang 3, hình 4):</strong> $U_1$ qua $R_1$ vào cửa $(+)$ của $IC_1$. Ngõ ra $U_{ra1}$ của $IC_1$ hồi tiếp về cửa $(-)$ qua cầu phân áp $R_2$ (nối từ $U_{ra1}$) và $R_3$ (xuống đất). Sau đó $U_{ra1}$ (qua $R_4$) và nguồn độc lập $U_2$ (qua $R_5$) cùng đưa vào cửa $(-)$ của $IC_2$ (hồi tiếp $R_6$) tạo $U_{ra}$.
    `,
    solutionHtml: `
      <p><strong>Trình bày tự luận chuẩn:</strong> Giả thiết $IC_1, IC_2$ là KĐTT lý tưởng có hồi tiếp âm nên $I_+ = I_- = 0$ và $U_+ = U_-$.</p>
      <ul style="margin:4px 0 0 18px">
        <li><strong>Bước 1 — Tìm $U_{ra1}$ (tại $IC_1$ — mạch KĐ không đảo):</strong><br/>
        – Do $I_{+1} = 0$ nên không có dòng qua $R_1 \\Rightarrow$ không có sụt áp trên $R_1 \\Rightarrow U_{+1} = U_1$.<br/>
        – Vì $IC_1$ có hồi tiếp âm qua $R_2, R_3$ nên $U_{-1} = U_{+1} = U_1$.<br/>
        – Viết KCL tại nút $(-)$ của $IC_1$ (điểm giữa $R_2$ và $R_3$):<br/>
        $\\dfrac{0 - U_1}{R_3} + \\dfrac{U_{ra1} - U_1}{R_2} = 0 \\Rightarrow \\dfrac{U_{ra1}}{R_2} = U_1\\left(\\dfrac{1}{R_2} + \\dfrac{1}{R_3}\\right) \\Rightarrow \\mathbf{U_{ra1} = \\left(1 + \\dfrac{R_2}{R_3}\\right)U_1}$.</li>
        <li><strong>Bước 2 — Tìm $U_{ra}$ (tại $IC_2$ — mạch cộng đảo):</strong><br/>
        – Cửa $(+)$ của $IC_2$ nối đất $\\Rightarrow U_{-2} = U_{+2} = 0$ (đất ảo).<br/>
        – Viết KCL tại nút $(-)$ của $IC_2$:<br/>
        $\\dfrac{U_{ra1} - 0}{R_4} + \\dfrac{U_2 - 0}{R_5} + \\dfrac{U_{ra} - 0}{R_6} = 0 \\Rightarrow \\mathbf{U_{ra} = -R_6\\left(\\dfrac{U_{ra1}}{R_4} + \\dfrac{U_2}{R_5}\\right)}$.</li>
        <li><strong>Bước 3 — Thế $U_{ra1}$ vào $U_{ra}$:</strong><br/>
        $\\mathbf{U_{ra} = -\\dfrac{R_6}{R_4}\\left(1 + \\dfrac{R_2}{R_3}\\right)U_1 - \\dfrac{R_6}{R_5}U_2}$.</li>
      </ul>
      <p style="margin:6px 0 0;color:var(--primary)"><strong>💡 Lưu ý nhìn kỹ hình gốc:</strong> Dây hồi tiếp từ cửa $(-)$ của $IC_1$ nối xuống điểm giữa $R_2$ và $R_3$ nên $IC_1$ là <strong>KĐ không đảo</strong> ($1 + R_2/R_3$), không phải mạch lặp áp!</p>
    `
  },

  /* ==================== CÂU 3: MẠCH TẠO DAO ĐỘNG (4 BÀI) ==================== */
  {
    id: "gv_3_1", group: "c3", badge: "Câu 3 · Bài 3.1", tag: "Dao động Cầu Wien cơ bản",
    title: "Cầu Wien: R = 36 kΩ, C = 10 nF, R₁ = 63 kΩ → Tìm f₀ và R_N",
    promptHtml: `
      <strong>Đề bài (Trang 4):</strong> Cho mạch dao động cầu Wien, biết $R = 36\\text{ k}\\Omega$, $C = 10\\text{ nF}$.<br/>
      a) Xác định tần số dao động $f_0$?<br/>
      b) Tính trị số $R_N$ nếu cho $R_1 = 63\\text{ k}\\Omega$?
    `,
    solutionHtml: `
      <ul style="margin:4px 0 0 18px">
        <li><strong>a) Tần số dao động (điều kiện pha $\\varphi_\\beta = 0^\\circ$):</strong><br/>
        $f_0 = \\dfrac{1}{2\\pi R C} = \\dfrac{1}{2\\pi \\times 36\\times 10^3 \\times 10\\times 10^{-9}} \\approx \\mathbf{442{,}10\\text{ Hz}}$.</li>
        <li><strong>b) Trị số $R_N$ (điều kiện biên độ $|K\\beta| \\ge 1$, với $\\beta(f_0) = 1/3$):</strong><br/>
        $K_u = 1 + \\dfrac{R_N}{R_1} \\ge 3 \\Leftrightarrow \\dfrac{R_N}{R_1} \\ge 2 \\Rightarrow R_N \\ge 2 R_1 = 2 \\times 63 = \\mathbf{126\\text{ k}\\Omega}$.</li>
      </ul>
    `
  },
  {
    id: "gv_3_2", group: "c3", badge: "Câu 3 · Bài 3.2", tag: "Di pha RC 3 khâu dùng FET",
    title: "Dao động di pha RC 3 khâu dùng FET (g_m = 8 mS, r_ds = 50 kΩ, R = 20 kΩ)",
    promptHtml: `
      <strong>Đề bài (Trang 4):</strong> Mạch dao động RC di pha 3 khâu dùng FET, biết $g_m = 8\\text{ mS}$, $r_{ds} = 50\\text{ k}\\Omega$, $R = 20\\text{ k}\\Omega$.<br/>
      a) Xác định trị số tụ $C$ để mạch dao động ở $f_0 = 1000\\text{ Hz}$?<br/>
      b) Tính trị số điện trở $R_D$?
    `,
    solutionHtml: `
      <ul style="margin:4px 0 0 18px">
        <li><strong>a) Tính tụ $C$ (mạch di pha RC 3 khâu quay pha $180^\\circ$):</strong><br/>
        $f_0 = \\dfrac{1}{2\\pi R C \\sqrt{6}} \\Rightarrow C = \\dfrac{1}{2\\pi f_0 R \\sqrt{6}} = \\dfrac{1}{2\\pi \\times 1000 \\times 20\\times 10^3 \\times \\sqrt{6}} \\approx \\mathbf{3{,}25\\text{ nF}}$.</li>
        <li><strong>b) Tính $R_D$ (điều kiện biên độ $|A_v| \\ge 29$ do hệ số truyền đạt 3 khâu RC tại $f_0$ là $\\beta = -1/29$):</strong><br/>
        Tầng khuếch đại FET mắc CS có tụ $C_S$ rẽ mạch: $|A_v| = g_m (R_D \\parallel r_{ds}) \\ge 29$.<br/>
        $\\Rightarrow R_D \\parallel r_{ds} \\ge \\dfrac{29}{g_m} = \\dfrac{29}{8\\text{ mS}} = 3{,}625\\text{ k}\\Omega$.<br/>
        Giải $\\dfrac{1}{R_D} + \\dfrac{1}{50} \\le \\dfrac{1}{3{,}625} \\Rightarrow R_D \\ge \\dfrac{1}{1/3{,}625 - 1/50} \\approx \\mathbf{3{,}91\\text{ k}\\Omega}$.</li>
      </ul>
      <p style="margin:4px 0 0;font-size:12.5px;color:var(--primary)"><strong>🧮 Mẹo Casio:</strong> Nhập <code>(3.625⁻¹ - 50⁻¹)⁻¹ =</code> ra thẳng <code>3.908 kΩ</code> trong 2 giây!</p>
    `
  },
  {
    id: "gv_3_3", group: "c3", badge: "Câu 3 · Bài 3.3", tag: "Cầu Wien + Diode ổn định biên độ",
    title: "Cầu Wien có Diode D₁, D₂ (R₁ = 22 kΩ, R = 5,1 kΩ, f₀ = 100 Hz → 2000 Hz)",
    promptHtml: `
      <strong>Đề bài (Trang 4–5):</strong> Mạch dao động cầu Wien có 2 diode $D_1, D_2$ mắc song song ngược với $R_N$, biết $R_1 = 22\\text{ k}\\Omega$, $R = 5{,}1\\text{ k}\\Omega$.<br/>
      a) Xác định $R_N$ cần thiết? Giải thích tác dụng của $D_1, D_2$?<br/>
      b) Tính khoảng biến đổi của tụ $C$ để $f_0$ thay đổi từ $100\\text{ Hz}$ đến $2000\\text{ Hz}$?
    `,
    solutionHtml: `
      <ul style="margin:4px 0 0 18px">
        <li><strong>a) Trị số $R_N$ &amp; tác dụng $D_1, D_2$:</strong><br/>
        – Điều kiện khởi động dao động: $K_u = 1 + \\dfrac{R_N}{R_1} > 3 \\Rightarrow R_N \\ge 2 R_1 = 2\\times 22 = \\mathbf{44\\text{ k}\\Omega}$ (thực tế chọn hơi lớn hơn $44\\text{ k}\\Omega$, ví dụ $47\\text{ k}\\Omega$, để dễ khởi động).<br/>
        – <strong>Tác dụng của $D_1, D_2$:</strong> <strong>Ổn định biên độ dao động và giảm méo dạng sóng sin</strong>. Khi biên độ ngõ ra tăng lớn (vượt ngưỡng mở $\\approx 0{,}7\\text{ V}$ trên $R_N$), $D_1$ dẫn ở bán kỳ dương và $D_2$ dẫn ở bán kỳ âm → giảm điện trở hồi tiếp tương đương $R_{N,\\text{td}}$ → kéo hệ số khuếch đại $K_u$ giảm về đúng $3$ để duy trì dao động sin ổn định không bị xén ngọn bão hòa.</li>
        <li><strong>b) Khoảng biến đổi của tụ $C$ ($C = \\dfrac{1}{2\\pi f_0 R}$):</strong><br/>
        – Tại $f_{\\min} = 100\\text{ Hz}$: $C_{\\max} = \\dfrac{1}{2\\pi \\times 100 \\times 5{,}1\\times 10^3} \\approx \\mathbf{312{,}07\\text{ nF}}$ ($0{,}312\\,\\mu\\text{F}$).<br/>
        – Tại $f_{\\max} = 2000\\text{ Hz}$: $C_{\\min} = \\dfrac{1}{2\\pi \\times 2000 \\times 5{,}1\\times 10^3} \\approx \\mathbf{15{,}60\\text{ nF}}$.<br/>
        Vậy $C$ biến thiên từ $\\mathbf{15{,}60\\text{ nF}}$ đến $\\mathbf{312{,}07\\text{ nF}}$.</li>
      </ul>
    `
  },
  {
    id: "gv_3_4", group: "c3", badge: "Câu 3 · Bài 3.4", tag: "Dao động 3 điểm điện cảm (Hartley)",
    title: "Dao động 3 điểm điện cảm Hartley (L = L₁ + L₂ = 0,1 mH)",
    promptHtml: `
      <strong>Đề bài (Trang 5):</strong> Cho mạch dao động 3 điểm điện cảm (Hartley), biết $L = L_1 + L_2 = 0{,}1\\text{ mH}$.<br/>
      a) Với $C = 0{,}47\\,\\mu\\text{F}$, xác định tần số dao động $f_0$?<br/>
      b) Xác định khoảng biến thiên của tụ $C$ để mạch dao động từ $12\\text{ kHz}$ đến $120\\text{ kHz}$?
    `,
    solutionHtml: `
      <ul style="margin:4px 0 0 18px">
        <li><strong>a) Tần số dao động:</strong><br/>
        $f_0 = \\dfrac{1}{2\\pi\\sqrt{L C}} = \\dfrac{1}{2\\pi\\sqrt{0{,}1\\times 10^{-3} \\times 0{,}47\\times 10^{-6}}} \\approx \\mathbf{23{,}22\\text{ kHz}}$.</li>
        <li><strong>b) Khoảng biến thiên của tụ $C$ ($C = \\dfrac{1}{(2\\pi f_0)^2 L}$):</strong><br/>
        – Tại $f_{\\min} = 12\\text{ kHz}$: $C_{\\max} = \\dfrac{1}{(2\\pi \\times 12\\times 10^3)^2 \\times 0{,}1\\times 10^{-3}} \\approx \\mathbf{1{,}759\\,\\mu\\text{F}}$.<br/>
        – Tại $f_{\\max} = 120\\text{ kHz}$ (tần số tăng 10 lần $\\Rightarrow C$ giảm $10^2 = 100$ lần!): $C_{\\min} = \\dfrac{1{,}759\\,\\mu\\text{F}}{100} = \\mathbf{17{,}59\\text{ nF}}$.<br/>
        Vậy $C \\in [\\mathbf{17{,}59\\text{ nF}},\\; \\mathbf{1{,}759\\,\\mu\\text{F}}]$.</li>
      </ul>
    `
  },

  /* ==================== CÂU 4: CHUYỂN ĐỔI DAC & ADC (4 BÀI) ==================== */
  {
    id: "gv_4_1", group: "c4", badge: "Câu 4 · Bài 4.1", tag: "DAC thang điện trở trọng số 4-bit",
    title: "DAC trọng số nhị phân 4-bit (R_N = R = 20 kΩ, U_ch = 4 V)",
    promptHtml: `
      <strong>Đề bài (Trang 5–6):</strong> Mạch chuyển đổi DAC thang điện trở trọng số nhị phân (Op-Amp đảo), $N = 4\\text{ bit}$, $R_N = R = 20\\text{ k}\\Omega$ (các nhánh $b_1\\to 20\\text{ k}\\Omega$, $b_2\\to 40\\text{ k}\\Omega$, $b_3\\to 80\\text{ k}\\Omega$, $b_4\\to 160\\text{ k}\\Omega$), $U_{ch} = 4\\text{ V}$.<br/>
      a) Xác định $1\\,U_{\\text{LSB}}$? Tính $U_A$ khi $U_D = 0110$ và $U_D = 0011$?<br/>
      b) Tính điện áp toàn thang ($U_{FS}$)?
    `,
    solutionHtml: `
      <p><strong>Công thức mạch cộng đảo trọng số:</strong> $U_A = -U_{ch}\\cdot R_N\\left(\\dfrac{b_1}{R} + \\dfrac{b_2}{2R} + \\dfrac{b_3}{4R} + \\dfrac{b_4}{8R}\\right) = -U_{ch}\\dfrac{R_N}{8R}\\,(8b_1 + 4b_2 + 2b_3 + b_4)$.</p>
      <ul style="margin:4px 0 0 18px">
        <li><strong>a) Bit có nghĩa nhỏ nhất $1\\,U_{\\text{LSB}}$ (ứng với $U_D = 0001$):</strong><br/>
        $|1\\,U_{\\text{LSB}}| = U_{ch}\\dfrac{R_N}{8R} = 4\\cdot\\dfrac{20}{160} = \\mathbf{0{,}5\\text{ V}}$ (ngõ ra Op-Amp đảo có dấu âm: $U_{\\text{LSB}} = -0{,}5\\text{ V}$).<br/>
        – Với $U_D = 0110_2 = 6_{10}$: $U_A = -6 \\times 0{,}5 = \\mathbf{-3{,}0\\text{ V}}$ (độ lớn $3\\text{ V}$).<br/>
        – Với $U_D = 0011_2 = 3_{10}$: $U_A = -3 \\times 0{,}5 = \\mathbf{-1{,}5\\text{ V}}$ (độ lớn $1{,}5\\text{ V}$).</li>
        <li><strong>b) Điện áp toàn thang (Full-Scale, ứng với $U_D = 1111_2 = 15_{10}$):</strong><br/>
        $U_{FS} = (2^4 - 1)\\cdot U_{\\text{LSB}} = 15 \\times (-0{,}5) = \\mathbf{-7{,}5\\text{ V}}$ (độ lớn $7{,}5\\text{ V}$).</li>
      </ul>
    `
  },
  {
    id: "gv_4_2", group: "c4", badge: "Câu 4 · Bài 4.2", tag: "DAC 8-bit dùng IC DA806 (DAC0808)",
    title: "DAC 8-bit dùng IC DA806 (R₁₄ = R₁₅ = R_N = R = 10 kΩ, U_REF = 5 V)",
    promptHtml: `
      <strong>Đề bài (Trang 6):</strong> Mạch chuyển đổi DA 8 bit dùng IC DA806, biết $R_{14} = R_{15} = R_N = R = 10\\text{ k}\\Omega$, $U_{\\text{REF}} = U_{ch} = 5\\text{ V}$.<br/>
      a) Xác định bit có nghĩa nhỏ nhất $1\\,U_{\\text{LSB}}$?<br/>
      b) Xác định điện áp toàn thang?
    `,
    solutionHtml: `
      <p>Với IC DA806 (DAC0808) và tầng chuyển dòng–áp Op-Amp có $R_N = R_{14} = R$:<br/>
      $U_A = U_{\\text{REF}}\\dfrac{R_N}{R_{14}}\\left(\\dfrac{A_1}{2} + \\dfrac{A_2}{4} + \\dots + \\dfrac{A_8}{256}\\right) = \\dfrac{U_{\\text{REF}}}{2^8}\\cdot D_{10}$ (với $D_{10} \\in [0, 255]$).</p>
      <ul style="margin:4px 0 0 18px">
        <li><strong>a) Bit có nghĩa nhỏ nhất $1\\,U_{\\text{LSB}}$:</strong><br/>
        $1\\,U_{\\text{LSB}} = \\dfrac{U_{\\text{REF}}}{2^8} = \\dfrac{5}{256} \\approx \\mathbf{19{,}53\\text{ mV}}$ ($0{,}01953\\text{ V}$).</li>
        <li><strong>b) Điện áp toàn thang ($D_{10} = 2^8 - 1 = 255$):</strong><br/>
        $U_{FS} = \\dfrac{255}{256} U_{\\text{REF}} = 255 \\times 19{,}53125\\text{ mV} \\approx \\mathbf{4{,}98\\text{ V}}$.</li>
      </ul>
      <p style="margin:4px 0 0;font-size:12.5px;color:var(--text-muted)"><em>Lưu ý:</em> Trên hình vẽ gốc ghi $5{,}12\\text{ V}$ (nếu đề thi đổi sang $5{,}12\\text{ V}$ thì $1\\,U_{\\text{LSB}} = 5{,}12/256 = 20\\text{ mV}$ và $U_{FS} = 5{,}10\\text{ V}$ rất tròn số).</p>
    `
  },
  {
    id: "gv_4_3", group: "c4", badge: "Câu 4 · Bài 4.3", tag: "Chuyển đổi AD tiệm cận (4-bit)",
    title: "Chuyển đổi AD tiệm cận / bộ đếm xung 4-bit (U_Amax = 6 V → Tìm U_D cho 6 V và 1,75 V)",
    promptHtml: `
      <strong>Đề bài (Trang 6–7):</strong> Cho mạch chuyển đổi (gồm bộ so sánh $U_A$ với $U_M$, cổng AND, bộ đếm xung và DAC hồi tiếp), $N = 4\\text{ bit}$, $U_{A\\max} = 6\\text{ V}$.<br/>
      Xác định mã nhị phân $U_D$ cho: $U_A = 6\\text{ V}$ và $U_A = 1{,}75\\text{ V}$.
    `,
    solutionHtml: `
      <ul style="margin:4px 0 0 18px">
        <li><strong>Bước lượng tử (độ phân giải):</strong> Với $N = 4\\text{ bit}$ có $2^4 - 1 = 15$ bước (từ $0000$ đến $1111$):<br/>
        $1\\,U_{\\text{LSB}} = \\Delta U = \\dfrac{U_{A\\max}}{2^4 - 1} = \\dfrac{6}{15} = \\mathbf{0{,}4\\text{ V}}$.</li>
        <li><strong>Trường hợp 1 ($U_A = 6\\text{ V}$):</strong><br/>
        Số bước $k = \\dfrac{6}{0{,}4} = 15_{10} \\Rightarrow \\mathbf{U_D = 1111_2}$.</li>
        <li><strong>Trường hợp 2 ($U_A = 1{,}75\\text{ V}$):</strong><br/>
        Ta có $k = \\dfrac{1{,}75}{0{,}4} = 4{,}375$.<br/>
        – <em>Theo nguyên lý bộ đếm xung trên hình (dừng ngay khi $U_M \\ge U_A$):</em> Tại xung 4: $U_M = 4\\times 0{,}4 = 1{,}6\\text{ V} < 1{,}75\\text{ V}$ (đếm tiếp); tại xung 5: $U_M = 5\\times 0{,}4 = 2{,}0\\text{ V} \\ge 1{,}75\\text{ V}$ (cổng AND khóa, dừng đếm) $\\Rightarrow \\mathbf{U_D = 0101_2}$ (nếu quy ước làm tròn gần nhất thì $4_{10} = \\mathbf{0100_2}$).</li>
      </ul>
      <p style="margin:4px 0 0;font-size:12.5px;color:var(--text-muted)"><em>Mẹo ghi điểm tối đa:</em> Ghi rõ bước lượng tử $\\Delta U = 0{,}4\\text{ V}$ và bảng so sánh từng xung $k = 1, 2, 3, 4, 5$ ($U_M = 0{,}4; 0{,}8; 1{,}2; 1{,}6; 2{,}0\\text{ V}$) để giảng viên thấy bạn hiểu đúng nguyên lý mạch!</p>
    `
  },
  {
    id: "gv_4_4", group: "c4", badge: "Câu 4 · Bài 4.4", tag: "Lấy mẫu Nyquist & Độ rộng bit ADC",
    title: "Hệ xử lý ADC: f_max = 2,5 kHz, f_s lớn hơn cực tiểu 50%, N = 8 bit",
    promptHtml: `
      <strong>Đề bài (Trang 7):</strong> Tín hiệu tương tự $U_A$ có tần số từ $0$ đến $2{,}5\\text{ kHz}$. Tốc độ lấy mẫu thực tế lớn hơn tần số lấy mẫu cực tiểu theo lý thuyết là $50\\%$.<br/>
      a) Xác định tần số lấy mẫu $f_s$ và chu kỳ lấy mẫu $T_s$?<br/>
      b) Nếu sử dụng chuyển đổi AD với $N = 8\\text{ bit}$, hãy xác định độ rộng mỗi bit?
    `,
    solutionHtml: `
      <ul style="margin:4px 0 0 18px">
        <li><strong>a) Tần số lấy mẫu &amp; chu kỳ lấy mẫu (Định lý Nyquist — giống hệt THHT!):</strong><br/>
        – Tần số lấy mẫu cực tiểu: $f_{s,\\min} = 2 f_{\\max} = 2 \\times 2{,}5 = \\mathbf{5\\text{ kHz}}$.<br/>
        – Tần số lấy mẫu thực tế (lớn hơn $50\\%$): $f_s = (1 + 0{,}5)\\,f_{s,\\min} = 1{,}5 \\times 5 = \\mathbf{7{,}5\\text{ kHz}}$.<br/>
        – Chu kỳ lấy mẫu: $T_s = \\dfrac{1}{f_s} = \\dfrac{1}{7500} \\approx \\mathbf{133{,}33\\,\\mu\\text{s}}$ ($0{,}1333\\text{ ms}$).</li>
        <li><strong>b) Độ rộng mỗi bit ($N = 8\\text{ bit}$ trong 1 chu kỳ lấy mẫu):</strong><br/>
        – Tốc độ bit: $R_b = N\\cdot f_s = 8 \\times 7{,}5 = 60\\text{ kbps}$.<br/>
        – Độ rộng mỗi bit: $T_b = \\dfrac{T_s}{N} = \\dfrac{133{,}33\\,\\mu\\text{s}}{8} \\approx \\mathbf{16{,}67\\,\\mu\\text{s}}$.</li>
      </ul>
    `
  }
];

function setGvFilter(f) {
  gvFilter = f;
  const root = document.getElementById("appView");
  if (root) {
    renderGvReviewView(root);
    if (typeof renderMath === "function") renderMath(root);
  }
}

function toggleGvSolution(id) {
  gvOpenSolutions[id] = !gvOpenSolutions[id];
  const root = document.getElementById("appView");
  if (root) {
    renderGvReviewView(root);
    if (typeof renderMath === "function") renderMath(root);
  }
}

function toggleAllGvSolutions(open) {
  GV_PROBLEMS.forEach(p => { gvOpenSolutions[p.id] = open; });
  const root = document.getElementById("appView");
  if (root) {
    renderGvReviewView(root);
    if (typeof renderMath === "function") renderMath(root);
  }
}

function toggleGvDone(id, checked) {
  gvDoneMap[id] = checked;
  saveGvDone();
  const root = document.getElementById("appView");
  if (root) {
    renderGvReviewView(root);
    if (typeof renderMath === "function") renderMath(root);
  }
}

function renderGvReviewView(root) {
  const doneCount = GV_PROBLEMS.filter(p => gvDoneMap[p.id]).length;
  const pct = Math.round((doneCount / GV_PROBLEMS.length) * 100);
  const filtered = gvFilter === "all"
    ? GV_PROBLEMS
    : gvFilter === "formulas"
      ? []
      : GV_PROBLEMS.filter(p => p.group === gvFilter);

  const showFormulas = gvFilter === "all" || gvFilter === "formulas";

  root.innerHTML = `
    <div class="page-header">
      <div>
        <h2>🎯 Ôn thi D25CQVT02N — Bộ Đề Giảng Viên (4 Câu · 16 Bài)</h2>
        <p>Giải chi tiết 100% file <strong>Ôn_tập_môn_LK_va_MDT_D25VT02.pdf</strong> do giảng viên gửi: KĐ đa tầng AC/DC, Op-Amp nhiều tầng, Dao động (Wien, Di pha FET, Hartley), DAC &amp; ADC.</p>
      </div>
      <div class="action-row">
        <button class="btn btn-sm" onclick="toggleAllGvSolutions(true)">👁️ Mở hết lời giải</button>
        <button class="btn btn-ghost btn-sm" onclick="toggleAllGvSolutions(false)">🙈 Ẩn lời giải</button>
      </div>
    </div>

    <!-- Progress bar -->
    <div class="card" style="margin-bottom:14px">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;font-size:13.5px">
        <strong>Tiến độ ôn bộ đề giảng viên: ${doneCount}/${GV_PROBLEMS.length} bài (${pct}%)</strong>
        <span class="badge ${pct === 100 ? "badge-green" : "badge-teal"}">${pct === 100 ? "Đã phủ 100%!" : "Ưu tiên học trước khi thi"}</span>
      </div>
      <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
    </div>

    <!-- Filter bar -->
    <div class="filter-bar" style="margin-bottom:16px">
      <button class="filter-chip ${gvFilter === "all" ? "active" : ""}" onclick="setGvFilter('all')">Tất cả (16 bài)</button>
      <button class="filter-chip ${gvFilter === "c1" ? "active" : ""}" onclick="setGvFilter('c1')">Câu 1 · KĐ Đa tầng (4)</button>
      <button class="filter-chip ${gvFilter === "c2" ? "active" : ""}" onclick="setGvFilter('c2')">Câu 2 · Op-Amp (4)</button>
      <button class="filter-chip ${gvFilter === "c3" ? "active" : ""}" onclick="setGvFilter('c3')">Câu 3 · Dao động (4)</button>
      <button class="filter-chip ${gvFilter === "c4" ? "active" : ""}" onclick="setGvFilter('c4')">Câu 4 · DAC &amp; ADC (4)</button>
      <button class="filter-chip ${gvFilter === "formulas" ? "active" : ""}" onclick="setGvFilter('formulas')">📌 Công thức riêng Đề GV</button>
    </div>

    ${showFormulas ? `
      <div class="card" style="border-left:4px solid var(--primary);margin-bottom:16px">
        <div class="item-meta">
          <span class="badge badge-teal">Công thức bổ sung riêng cho Đề GV D25VT02</span>
          <span class="badge badge-amber">Rất hay hỏi trong đề thi</span>
        </div>
        <div class="grid-2" style="margin-top:8px;font-size:13px">
          <div style="background:var(--surface-alt);border:1px solid var(--border);border-radius:10px;padding:10px 12px">
            <strong>1. Mã màu điện trở 4 vạch &amp; Hệ số ổn định nhiệt $S$</strong><br/>
            • <strong>0–9:</strong> Đen(0), Nâu(1), Đỏ(2), Cam(3), Vàng(4), Lục(5), Lam(6), Tím(7), Xám(8), Trắng(9).<br/>
            • <strong>Sai số:</strong> Vàng kim ($\\pm 5\\%$), Bạc ($\\pm 10\\%$). <em>VD: $2{,}4\\text{ k}\\Omega \\pm 5\\% =$ Đỏ – Vàng – Đỏ – Vàng kim.</em><br/>
            • <strong>Ổn định nhiệt BJT phân áp:</strong> $S = \\dfrac{(1+\\beta)(1+R_{th}/R_E)}{1+\\beta+R_{th}/R_E}$.
          </div>
          <div style="background:var(--surface-alt);border:1px solid var(--border);border-radius:10px;padding:10px 12px">
            <strong>2. Phân tích AC tín hiệu nhỏ 2 tầng ($A_v = A_{v1}\\cdot A_{v2}$)</strong><br/>
            • <strong>BJT (CE có tụ $C_E$):</strong> $r_e = \\dfrac{26\\text{ mV}}{I_E}$; $Z_{\\text{in}} = R_{th}\\parallel\\beta r_e$; $A_v = -\\dfrac{R_C\\parallel Z_{\\text{in,sau}}}{r_e}$; $Z_{\\text{out}} = R_C$.<br/>
            • <strong>JFET (CS có tụ $C_S$):</strong> $g_{m0}=\\dfrac{2I_{DSS}}{|V_P|}$; $g_m=g_{m0}\\left(1-\\dfrac{V_{GSQ}}{V_P}\\right)$; $A_v = -g_m(R_D\\parallel Z_{\\text{in,sau}})$; $Z_{\\text{in}}=R_G$.<br/>
            • <strong>Cascode (CE–CB):</strong> $A_{v1} = -1$, $A_{v2} = +R_C/r_{e2} \\Rightarrow A_v = -R_C/r_e$.
          </div>
        </div>
      </div>
    ` : ""}

    <div style="display:flex;flex-direction:column;gap:12px">
      ${filtered.map(p => {
        const isOpen = !!gvOpenSolutions[p.id];
        const isDone = !!gvDoneMap[p.id];
        const hasImg = p.id !== "gv_4_4";
        return `
          <div class="card" style="margin-bottom:0;${isDone ? "border-left:4px solid var(--success)" : ""}">
            <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px">
              <div class="item-meta" style="margin:0">
                <span class="badge badge-teal">${p.badge}</span>
                <span class="badge badge-amber">${p.tag}</span>
              </div>
              <label style="font-size:12.5px;display:flex;align-items:center;gap:6px;cursor:pointer;color:var(--text-muted)">
                <input type="checkbox" ${isDone ? "checked" : ""} onchange="toggleGvDone('${p.id}', this.checked)" />
                ${isDone ? "<strong style='color:var(--success)'>Đã ôn xong</strong>" : "Đánh dấu đã ôn"}
              </label>
            </div>
            <h3 style="margin:4px 0 8px;font-size:15.5px">${p.title}</h3>
            ${hasImg ? `
              <div style="background:#fff;border:1px solid var(--border);border-radius:10px;padding:10px;text-align:center;margin-bottom:10px">
                <img src="img/${p.id}.jpg" alt="${p.badge}" loading="lazy" onclick="openGvZoom('img/${p.id}.jpg', '${p.badge}')" style="max-width:100%;max-height:300px;height:auto;cursor:zoom-in;border-radius:4px;display:block;margin:0 auto" />
                <div style="font-size:11.5px;color:#64748b;margin-top:4px">🔍 Bấm vào hình để phóng to xem rõ trị số linh kiện</div>
              </div>
            ` : ""}
            <div style="font-size:13.5px;background:var(--surface-alt);border:1px solid var(--border);border-radius:9px;padding:10px 12px;margin-bottom:10px">
              ${p.promptHtml}
            </div>
            <button class="btn ${isOpen ? "btn-ghost" : "btn-primary"} btn-sm" onclick="toggleGvSolution('${p.id}')">
              ${isOpen ? "▲ Ẩn lời giải chi tiết" : "👁️ Xem lời giải chi tiết &amp; Đáp số"}
            </button>
            ${isOpen ? `
              <div style="margin-top:10px;padding:12px 14px;border-radius:10px;border:1px solid var(--border);background:var(--bg);font-size:13.5px;line-height:1.65">
                ${p.solutionHtml}
              </div>
            ` : ""}
          </div>
        `;
      }).join("")}
    </div>
  `;
}

function openGvZoom(src, title) {
  let modal = document.getElementById("gvZoomModal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "gvZoomModal";
    modal.style.cssText = "position:fixed;inset:0;z-index:9999;background:rgba(15,23,42,0.85);display:flex;align-items:center;justify-content:center;padding:16px;cursor:zoom-out;";
    modal.onclick = () => { modal.style.display = "none"; };
    modal.innerHTML = `
      <div style="background:#fff;border-radius:12px;padding:14px;max-width:95vw;max-height:92vh;overflow:auto;text-align:center;box-shadow:0 20px 50px rgba(0,0,0,.4)" onclick="event.stopPropagation()">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;gap:12px">
          <strong id="gvZoomTitle" style="color:#0f172a;font-size:14px"></strong>
          <button onclick="document.getElementById('gvZoomModal').style.display='none'" style="border:1px solid #cbd5e1;background:#f8fafc;color:#0f172a;border-radius:6px;padding:4px 10px;cursor:pointer;font-weight:600">✕ Đóng</button>
        </div>
        <img id="gvZoomImg" src="" alt="" style="max-width:100%;max-height:80vh;height:auto;display:block;margin:0 auto" />
      </div>
    `;
    document.body.appendChild(modal);
  }
  document.getElementById("gvZoomTitle").textContent = title;
  document.getElementById("gvZoomImg").src = src;
  modal.style.display = "flex";
}
