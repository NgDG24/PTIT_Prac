/* ==========================================================================
   Prac_LKDT — Cheatsheet 3 (Giải trọn bộ 16 bài Đề GV D25VT02 kèm ảnh mạch)
   Dùng để chép trực tiếp vào bài thi tự luận (4 Câu · 16 Bài · 15 Ảnh gốc)
   ========================================================================== */

const CS3_IMG = (id, label) => `
  <div class="cs3-img-wrap" onclick="openGvZoom('img/${id}.jpg', '${label}')" title="Bấm để phóng to ảnh mạch gốc">
    <img src="img/${id}.jpg" alt="${label}" />
  </div>
`;

const LKDT_CHEATSHEET_3 = {
  side1: {
    title: "CHEATSHEET 3 · GIẢI TRỌN BỘ ĐỀ GV D25VT02 — MẶT 1: CÂU 1 (KĐ ĐA TẦNG) & CÂU 2 (OP-AMP)",
    col1: [
      {
        id: "cs3_1_1",
        title: "CÂU 1 · MẠCH 1.1 — JFET (CS) + BJT (CE) ghép RC (+20V)",
        html: `
          ${CS3_IMG("gv_1_1", "Câu 1 · Mạch 1.1 (JFET + BJT)")}
          <div class="cs3-body">
            <div><strong>a) 4 vạch màu $R_D = 2{,}4\\text{ k}\\Omega \\pm 5\\%$:</strong> <strong>Đỏ(2) – Vàng(4) – Đỏ($\\times 10^2$) – Vàng kim($\\pm 5\\%$)</strong>.</div>
            <div><strong>b) Tên mạch:</strong> KĐ 2 tầng ghép tụ RC: Tầng 1 JFET <strong>CS</strong> (tự phân cực) + Tầng 2 BJT <strong>CE</strong> (phân áp).</div>
            <div><strong>c) DC (tụ hở mạch):</strong><br/>
            • <em>Tầng 1 (JFET):</em> $V_{GS} = -I_D R_S = -0{,}68 I_D$. Shockley: $I_D = 10(1 - 0{,}17 I_D)^2 \\Rightarrow \\mathbf{I_{DQ} = 2{,}78\\text{ mA}}$, $\\mathbf{V_{GSQ} = -1{,}89\\text{ V}}$, $\\mathbf{V_{DSQ} = 20 - 2{,}78(2{,}4+0{,}68) = 11{,}44\\text{ V}}$.<br/>
            • <em>Tầng 2 (BJT):</em> $V_{th} = 20\\cdot\\frac{4{,}7}{19{,}7} = 4{,}772\\text{ V}$; $R_{th} = 15\\parallel 4{,}7 = 3{,}579\\text{ k}\\Omega$.<br/>
            $I_{BQ} = \\frac{4{,}772 - 0{,}7}{3{,}579 + 201\\cdot 1} = \\mathbf{19{,}9\\,\\mu\\text{A}} \\Rightarrow \\mathbf{I_{CQ} = 3{,}98\\text{ mA}}$, $\\mathbf{I_{EQ} = 4{,}00\\text{ mA}}$, $\\mathbf{V_{CEQ} = 20 - 3{,}98(2{,}2) - 4(1) = 7{,}24\\text{ V}}$.<br/>
            • <em>Ổn định nhiệt tầng 2:</em> $S = \\frac{201(1 + 3{,}579/1)}{201 + 3{,}579} = \\mathbf{4{,}50}$.</div>
            <div><strong>d–e) AC (tụ ngắn mạch, $+20\\text{ V}\\to$ GND):</strong><br/>
            $g_{m0} = \\frac{2\\cdot 10}{4} = 5\\text{ mS} \\Rightarrow g_m = 5(1 - \\frac{1{,}891}{4}) = \\mathbf{2{,}64\\text{ mS}}$.<br/>
            $r_e = \\frac{26}{4} = \\mathbf{6{,}50\\,\\Omega}$; $\\beta r_e = 1{,}30\\text{ k}\\Omega \\Rightarrow Z_{\\text{in2}} = 3{,}579\\parallel 1{,}30 = \\mathbf{0{,}954\\text{ k}\\Omega}$.<br/>
            $A_{v2} = -\\frac{2200}{6{,}5} = \\mathbf{-338{,}5}$; $R_{L1} = 2{,}4\\parallel 0{,}954 = 0{,}682\\text{ k}\\Omega \\Rightarrow A_{v1} = -2{,}64\\cdot 0{,}682 = \\mathbf{-1{,}80}$.<br/>
            $\\Rightarrow \\mathbf{A_v = +609}$; $V_o = \\mathbf{0{,}609\\text{ V}}$ ($V_i=1\\text{ mV}$) / $\\mathbf{6{,}09\\text{ V}}$ ($10\\text{ mV}$); $\\mathbf{Z_{\\text{in}} = 3{,}3\\text{ M}\\Omega}$; $\\mathbf{Z_{\\text{out}} = 2{,}2\\text{ k}\\Omega}$.</div>
          </div>
        `
      },
      {
        id: "cs3_1_2",
        title: "CÂU 1 · MẠCH 1.2 — JFET (CS) + JFET (CS) giống nhau (+20V)",
        html: `
          ${CS3_IMG("gv_1_2", "Câu 1 · Mạch 1.2 (JFET + JFET)")}
          <div class="cs3-body">
            <div><strong>Tên mạch:</strong> KĐ 2 tầng JFET nguồn chung (CS–CS) ghép tụ RC giống hệt nhau.</div>
            <div><strong>DC (2 tầng như nhau):</strong> $\\mathbf{I_{DQ} = 2{,}78\\text{ mA}}$; $\\mathbf{V_{GSQ} = -1{,}89\\text{ V}}$; $\\mathbf{V_{DSQ} = 11{,}44\\text{ V}}$.</div>
            <div><strong>AC:</strong> $g_{m1}=g_{m2}=\\mathbf{2{,}64\\text{ mS}}$. Do $Z_{\\text{in2}} = R_G = 3{,}3\\text{ M}\\Omega \\gg R_D = 2{,}4\\text{ k}\\Omega$ nên $R_{L1} \\approx 2{,}4\\text{ k}\\Omega \\Rightarrow A_{v1} \\approx A_{v2} = -2{,}637\\times 2{,}4 = \\mathbf{-6{,}33}$.<br/>
            $\\Rightarrow \\mathbf{A_v = (-6{,}32)(-6{,}33) = +40{,}0}$; $\\mathbf{V_o = 40\\times 10\\text{ mV} = 0{,}40\\text{ V}}$; $\\mathbf{Z_{\\text{in}} = 3{,}3\\text{ M}\\Omega}$; $\\mathbf{Z_{\\text{out}} = 2{,}4\\text{ k}\\Omega}$.</div>
          </div>
        `
      },
      {
        id: "cs3_1_3",
        title: "CÂU 1 · MẠCH 1.3 — BJT (CE) + BJT (CE) giống nhau (+20V)",
        html: `
          ${CS3_IMG("gv_1_3", "Câu 1 · Mạch 1.3 (BJT + BJT)")}
          <div class="cs3-body">
            <div><strong>Tên mạch:</strong> KĐ 2 tầng BJT cực phát chung (CE–CE) phân áp ghép tụ RC.</div>
            <div><strong>DC (2 tầng như nhau):</strong> $V_{th}=4{,}772\\text{ V}$, $R_{th}=3{,}579\\text{ k}\\Omega \\Rightarrow \\mathbf{I_{BQ}=19{,}9\\,\\mu\\text{A}}$, $\\mathbf{I_{CQ}=3{,}98\\text{ mA}}$, $\\mathbf{I_{EQ}=4{,}00\\text{ mA}}$, $\\mathbf{V_{CEQ}=7{,}24\\text{ V}}$, $\\mathbf{S=4{,}50}$.</div>
            <div><strong>AC:</strong> $r_e = 6{,}50\\,\\Omega$; $\\beta r_e = 1{,}30\\text{ k}\\Omega \\Rightarrow \\mathbf{Z_{\\text{in1}} = Z_{\\text{in2}} = 0{,}954\\text{ k}\\Omega}$.<br/>
            $R_{L1} = 2{,}2\\parallel 0{,}954 = 0{,}665\\text{ k}\\Omega \\Rightarrow A_{v1} = -\\frac{665}{6{,}5} = \\mathbf{-102{,}4}$; $A_{v2} = -\\frac{2200}{6{,}5} = \\mathbf{-338{,}5}$.<br/>
            $\\Rightarrow \\mathbf{A_v = +34\\,644}$; $\\mathbf{V_o = 34\\,644\\times 25\\,\\mu\\text{V} = 0{,}866\\text{ V}}$; $\\mathbf{Z_{\\text{in}} = 0{,}954\\text{ k}\\Omega}$; $\\mathbf{Z_{\\text{out}} = 2{,}2\\text{ k}\\Omega}$.</div>
          </div>
        `
      },
      {
        id: "cs3_1_4",
        title: "CÂU 1 · MẠCH 1.4 — Cascode (Q₁ CE nối tiếp Q₂ CB, +18V)",
        html: `
          ${CS3_IMG("gv_1_4", "Câu 1 · Mạch 1.4 (Cascode CE–CB)")}
          <div class="cs3-body">
            <div><strong>Tên mạch:</strong> KĐ <strong>Cascode (CE–CB)</strong> ($C_1$ nối tắt $B_2$ xuống đất ở AC $\\to$ triệt Miller, rộng băng thông).</div>
            <div><strong>DC ($R_\\Sigma = 6{,}8+5{,}6+4{,}7 = 17{,}1\\text{ k}\\Omega$):</strong> $V_{B1} = 18\\cdot\\frac{4{,}7}{17{,}1} = \\mathbf{4{,}95\\text{ V}}$; $V_{B2} = 18\\cdot\\frac{10{,}3}{17{,}1} = \\mathbf{10{,}84\\text{ V}}$.<br/>
            $V_{E1} = 4{,}95-0{,}7 = 4{,}25\\text{ V} \\Rightarrow \\mathbf{I_{E1} \\approx I_{C1} \\approx I_{C2} = \\frac{4{,}25}{1{,}1} = 3{,}86\\text{ mA}}$.<br/>
            $V_{C1}=V_{E2}=10{,}84-0{,}7=10{,}14\\text{ V} \\Rightarrow \\mathbf{V_{CE1} = 10{,}14-4{,}25 = 5{,}89\\text{ V}}$.<br/>
            $V_{C2} = 18 - 3{,}86(1{,}8) = 11{,}05\\text{ V} \\Rightarrow \\mathbf{V_{CE2} = 11{,}05-10{,}14 = 0{,}91\\text{ V}}$.</div>
            <div><strong>AC:</strong> $r_{e1}=r_{e2}=\\frac{26}{3{,}86}=\\mathbf{6{,}73\\,\\Omega}$; $A_{v1}=-\\frac{r_{e2}}{r_{e1}}=\\mathbf{-1}$; $A_{v2}=+\\frac{1800}{6{,}73}=\\mathbf{+267{,}3} \\Rightarrow \\mathbf{A_v = -267{,}3}$; $\\mathbf{Z_{\\text{in}} = 4{,}7\\parallel 5{,}6\\parallel 1{,}35 = 0{,}88\\text{ k}\\Omega}$; $\\mathbf{Z_{\\text{out}} = 1{,}8\\text{ k}\\Omega}$.</div>
          </div>
        `
      }
    ],
    col2: [
      {
        id: "cs3_2_1",
        title: "CÂU 2 · MẠCH 2.1 — 3 tầng Op-Amp nối tiếp (Tính V₀)",
        html: `
          ${CS3_IMG("gv_2_1", "Câu 2 · Mạch 2.1 (3 tầng Op-Amp)")}
          <div class="cs3-body">
            <div><em>Giả thiết KĐTT lý tưởng có hồi tiếp âm: $I_+ = I_- = 0,\\; U_+ = U_-$.</em></div>
            <div><strong>Tầng 1 (KĐ không đảo):</strong> $U_{-1}=U_{+1}=V_1$. KCL nút $(-)$: $\\frac{0-V_1}{18\\text{k}} + \\frac{V_{o1}-V_1}{510\\text{k}} = 0 \\Rightarrow A_{v1} = 1 + \\frac{510}{18} = \\mathbf{29{,}333}$.</div>
            <div><strong>Tầng 2 (KĐ đảo):</strong> $U_{-2}=0$. KCL nút $(-)$: $\\frac{V_{o1}}{22\\text{k}} + \\frac{V_{o2}}{680\\text{k}} = 0 \\Rightarrow A_{v2} = -\\frac{680}{22} = \\mathbf{-30{,}909}$.</div>
            <div><strong>Tầng 3 (KĐ đảo):</strong> $U_{-3}=0$. KCL nút $(-)$: $\\frac{V_{o2}}{33\\text{k}} + \\frac{V_o}{750\\text{k}} = 0 \\Rightarrow A_{v3} = -\\frac{750}{33} = \\mathbf{-22{,}727}$.</div>
            <div><strong>Toàn mạch:</strong> $A_v = A_{v1}A_{v2}A_{v3} = \\mathbf{+20\\,606{,}1} \\Rightarrow \\mathbf{V_o = 20\\,606{,}1\\times 20\\,\\mu\\text{V} = 0{,}412\\text{ V}}$ ($412{,}1\\text{ mV}$).</div>
          </div>
        `
      },
      {
        id: "cs3_2_2",
        title: "CÂU 2 · MẠCH 2.2 — Lặp áp (IC₁) + Cộng đảo (IC₂, IC₃)",
        html: `
          ${CS3_IMG("gv_2_2", "Câu 2 · Mạch 2.2 (3 IC Op-Amp)")}
          <div class="cs3-body">
            <div><strong>B1 — $IC_1$ (lặp áp):</strong> $U_{+1}=U_2$, $U_{-1}=U_{ra1}$, do $U_{-1}=U_{+1} \\Rightarrow \\mathbf{U_{ra1} = U_2}$.</div>
            <div><strong>B2 — $IC_2$ (cộng đảo):</strong> $U_{-2}=U_{+2}=0$. KCL nút $(-)$:<br/>
            $\\frac{U_1}{R_1} + \\frac{U_2}{R_2} + \\frac{U_{ra2}}{R_3} = 0 \\Rightarrow \\mathbf{U_{ra2} = -R_3\\left(\\frac{U_1}{R_1} + \\frac{U_2}{R_2}\\right)}$.</div>
            <div><strong>B3 — $IC_3$ (cộng đảo):</strong> $U_{-3}=U_{+3}=0$. KCL nút $(-)$:<br/>
            $\\frac{U_{ra2}}{R_4} + \\frac{U_{ra1}}{R_5} + \\frac{U_{ra}}{R_6} = 0 \\Rightarrow U_{ra} = -R_6\\left(\\frac{U_{ra2}}{R_4} + \\frac{U_{ra1}}{R_5}\\right)$.</div>
            <div><strong>B4 — Thế vào:</strong> $\\mathbf{U_{ra} = \\frac{R_3 R_6}{R_1 R_4}U_1 + \\left(\\frac{R_3 R_6}{R_2 R_4} - \\frac{R_6}{R_5}\\right)U_2}$.</div>
          </div>
        `
      },
      {
        id: "cs3_2_3",
        title: "CÂU 2 · MẠCH 2.3 — IC₁ đảo → chia nhánh IC₂ đảo & IC₃ không đảo",
        html: `
          ${CS3_IMG("gv_2_3", "Câu 2 · Mạch 2.3 (Chia 2 nhánh)")}
          <div class="cs3-body">
            <div><strong>B1 — $IC_1$ (KĐ đảo):</strong> $U_{-1}=0 \\Rightarrow \\frac{U_v}{R_1}+\\frac{U_{1o}}{R_2}=0 \\Rightarrow U_{1o} = -\\frac{R_2}{R_1}U_v$.</div>
            <div><strong>B2 — Nút chia nhánh $V_x$ sau $R_3$:</strong> Do $U_{-2}=0$ (đất ảo) và $I_{+3}=0$, KCL tại $V_x$:<br/>
            $\\frac{V_x - U_{1o}}{R_3} + \\frac{V_x - 0}{R_4} = 0 \\Rightarrow V_x = U_{1o}\\frac{R_4}{R_3+R_4} = -\\frac{R_2 R_4}{R_1(R_3+R_4)}U_v$.</div>
            <div><strong>B3 — $IC_2$ (KĐ đảo):</strong> $\\frac{V_x}{R_4}+\\frac{U_{ra1}}{R_5}=0 \\Rightarrow \\mathbf{U_{ra1} = -\\frac{R_5}{R_4}V_x = +\\frac{R_2 R_5}{R_1(R_3+R_4)}U_v}$.</div>
            <div><strong>B4 — $IC_3$ (KĐ không đảo):</strong> $U_{-3}=U_{+3}=V_x$. KCL nút $(-)$: $\\frac{0-V_x}{R_7}+\\frac{U_{ra2}-V_x}{R_6}=0 \\Rightarrow \\mathbf{U_{ra2} = -\\left(1+\\frac{R_6}{R_7}\\right)\\frac{R_2 R_4}{R_1(R_3+R_4)}U_v}$.</div>
          </div>
        `
      },
      {
        id: "cs3_2_4",
        title: "CÂU 2 · MẠCH 2.4 — IC₁ không đảo (R₂, R₃) + IC₂ cộng đảo với U₂",
        html: `
          ${CS3_IMG("gv_2_4", "Câu 2 · Mạch 2.4 (2 IC Op-Amp)")}
          <div class="cs3-body">
            <div><strong>B1 — $IC_1$ (KĐ không đảo):</strong> Vì $I_{+1}=0$ nên không sụt áp trên $R_1 \\Rightarrow U_{-1}=U_{+1}=U_1$.<br/>
            KCL nút $(-)$ (giữa $R_2, R_3$): $\\frac{0-U_1}{R_3} + \\frac{U_{ra1}-U_1}{R_2} = 0 \\Rightarrow \\mathbf{U_{ra1} = \\left(1 + \\frac{R_2}{R_3}\\right)U_1}$.</div>
            <div><strong>B2 — $IC_2$ (cộng đảo):</strong> $U_{-2}=U_{+2}=0$. KCL nút $(-)$:<br/>
            $\\frac{U_{ra1}}{R_4} + \\frac{U_2}{R_5} + \\frac{U_{ra}}{R_6} = 0 \\Rightarrow U_{ra} = -R_6\\left(\\frac{U_{ra1}}{R_4} + \\frac{U_2}{R_5}\\right)$.</div>
            <div><strong>B3 — Thế $U_{ra1}$:</strong> $\\mathbf{U_{ra} = -\\frac{R_6}{R_4}\\left(1 + \\frac{R_2}{R_3}\\right)U_1 - \\frac{R_6}{R_5}U_2}$.</div>
          </div>
        `
      }
    ]
  },
  side2: {
    title: "CHEATSHEET 3 · GIẢI TRỌN BỘ ĐỀ GV D25VT02 — MẶT 2: CÂU 3 (DAO ĐỘNG) & CÂU 4 (DAC / ADC)",
    col1: [
      {
        id: "cs3_3_1",
        title: "CÂU 3 · BÀI 3.1 — Dao động Cầu Wien (R=36kΩ, C=10nF, R₁=63kΩ)",
        html: `
          ${CS3_IMG("gv_3_1", "Câu 3 · Bài 3.1 (Cầu Wien)")}
          <div class="cs3-body">
            <div><strong>a) Tần số dao động $f_0$ (điều kiện pha $\\varphi_\\beta = 0^\\circ$):</strong><br/>
            $f_0 = \\dfrac{1}{2\\pi R C} = \\dfrac{1}{2\\pi\\cdot 36\\cdot 10^3\\cdot 10\\cdot 10^{-9}} \\approx \\mathbf{442{,}10\\text{ Hz}}$.</div>
            <div><strong>b) Trị số $R_N$ (điều kiện biên độ $|K\\beta| \\ge 1,\\; \\beta = 1/3$):</strong><br/>
            $K_u = 1 + \\dfrac{R_N}{R_1} \\ge 3 \\Leftrightarrow R_N \\ge 2 R_1 = 2\\times 63 = \\mathbf{126\\text{ k}\\Omega}$.</div>
          </div>
        `
      },
      {
        id: "cs3_3_2",
        title: "CÂU 3 · BÀI 3.2 — Di pha RC 3 khâu dùng FET (f₀=1kHz, R=20kΩ)",
        html: `
          ${CS3_IMG("gv_3_2", "Câu 3 · Bài 3.2 (Di pha RC FET)")}
          <div class="cs3-body">
            <div><em>Cho $g_m = 8\\text{ mS},\\; r_{ds} = 50\\text{ k}\\Omega,\\; R = 20\\text{ k}\\Omega,\\; f_0 = 1000\\text{ Hz}$.</em></div>
            <div><strong>a) Trị số tụ $C$ (3 khâu RC quay pha $180^\\circ$):</strong><br/>
            $f_0 = \\dfrac{1}{2\\pi R C\\sqrt{6}} \\Rightarrow C = \\dfrac{1}{2\\pi\\cdot 1000\\cdot 20\\cdot 10^3\\cdot\\sqrt{6}} \\approx \\mathbf{3{,}25\\text{ nF}}$.</div>
            <div><strong>b) Trị số $R_D$ (điều kiện $|A_v| \\ge 29$ do $\\beta = -1/29$):</strong><br/>
            $|A_v| = g_m(R_D\\parallel r_{ds}) \\ge 29 \\Rightarrow R_D\\parallel r_{ds} \\ge \\dfrac{29}{8\\text{ mS}} = 3{,}625\\text{ k}\\Omega$.<br/>
            $\\dfrac{1}{R_D} \\le \\dfrac{1}{3{,}625} - \\dfrac{1}{50} \\Rightarrow \\mathbf{R_D \\ge 3{,}91\\text{ k}\\Omega}$.</div>
          </div>
        `
      },
      {
        id: "cs3_3_3",
        title: "CÂU 3 · BÀI 3.3 — Cầu Wien + Diode D₁, D₂ (R₁=22kΩ, R=5,1kΩ)",
        html: `
          ${CS3_IMG("gv_3_3", "Câu 3 · Bài 3.3 (Cầu Wien + Diode)")}
          <div class="cs3-body">
            <div><strong>a) $R_N$ &amp; tác dụng $D_1, D_2$:</strong><br/>
            • Điều kiện khởi động: $K_u = 1 + \\frac{R_N}{R_1} \\gt 3 \\Rightarrow \\mathbf{R_N \\ge 2 R_1 = 44\\text{ k}\\Omega}$ (chọn $47\\text{ k}\\Omega$).<br/>
            • <strong>Tác dụng $D_1, D_2$:</strong> <strong>Ổn định biên độ &amp; giảm méo sin</strong>. Khi áp ra vượt ngưỡng $\\approx 0{,}7\\text{ V}$, $D_1$ dẫn bán kỳ dương, $D_2$ dẫn bán kỳ âm $\\to$ giảm $R_{N,\\text{td}}$ $\\to$ kéo $K_u$ về đúng $3$ để giữ sóng sin không xén ngọn.</div>
            <div><strong>b) Khoảng tụ $C$ cho $f_0 \\in [100; 2000]\\text{ Hz}$ ($C = \\frac{1}{2\\pi f_0 R}$):</strong><br/>
            • $f_{\\min}=100\\text{ Hz} \\Rightarrow C_{\\max} = \\frac{1}{2\\pi\\cdot 100\\cdot 5{,}1\\cdot 10^3} = \\mathbf{312{,}07\\text{ nF}}$.<br/>
            • $f_{\\max}=2000\\text{ Hz} \\Rightarrow C_{\\min} = \\frac{1}{2\\pi\\cdot 2000\\cdot 5{,}1\\cdot 10^3} = \\mathbf{15{,}60\\text{ nF}}$.<br/>
            Vậy $\\mathbf{C \\in [15{,}60\\text{ nF};\\; 312{,}07\\text{ nF}]}$.</div>
          </div>
        `
      },
      {
        id: "cs3_3_4",
        title: "CÂU 3 · BÀI 3.4 — Dao động 3 điểm điện cảm Hartley (L=0,1mH)",
        html: `
          ${CS3_IMG("gv_3_4", "Câu 3 · Bài 3.4 (Hartley)")}
          <div class="cs3-body">
            <div><strong>a) Tần số dao động với $C = 0{,}47\\,\\mu\\text{F}$:</strong><br/>
            $f_0 = \\dfrac{1}{2\\pi\\sqrt{LC}} = \\dfrac{1}{2\\pi\\sqrt{0{,}1\\cdot 10^{-3}\\cdot 0{,}47\\cdot 10^{-6}}} \\approx \\mathbf{23{,}22\\text{ kHz}}$.</div>
            <div><strong>b) Khoảng biến thiên $C$ cho $f_0 \\in [12; 120]\\text{ kHz}$ ($C = \\frac{1}{(2\\pi f_0)^2 L}$):</strong><br/>
            • $f_{\\min}=12\\text{ kHz} \\Rightarrow C_{\\max} = \\frac{1}{(2\\pi\\cdot 12\\cdot 10^3)^2\\cdot 0{,}1\\cdot 10^{-3}} = \\mathbf{1{,}759\\,\\mu\\text{F}}$.<br/>
            • $f_{\\max}=120\\text{ kHz}$ ($f$ tăng $10\\times \\Rightarrow C$ giảm $100\\times$): $C_{\\min} = \\mathbf{17{,}59\\text{ nF}}$.<br/>
            Vậy $\\mathbf{C \\in [17{,}59\\text{ nF};\\; 1{,}759\\,\\mu\\text{F}]}$.</div>
          </div>
        `
      }
    ],
    col2: [
      {
        id: "cs3_4_1",
        title: "CÂU 4 · BÀI 4.1 — DAC trọng số 4-bit (R_N=R=20kΩ, U_ch=4V)",
        html: `
          ${CS3_IMG("gv_4_1", "Câu 4 · Bài 4.1 (DAC 4-bit)")}
          <div class="cs3-body">
            <div><strong>Công thức:</strong> $U_A = -U_{ch}\\frac{R_N}{8R}(8b_1+4b_2+2b_3+b_4) = -U_{\\text{LSB}}\\cdot D_{10}$.</div>
            <div><strong>a) $1\\,U_{\\text{LSB}}$ &amp; tính $U_A$:</strong><br/>
            • $|1\\,U_{\\text{LSB}}| = 4\\cdot\\frac{20}{160} = \\mathbf{0{,}5\\text{ V}}$ (đảo pha: $\\mathbf{U_{\\text{LSB}} = -0{,}5\\text{ V}}$).<br/>
            • $U_D = 0110_2 = 6_{10} \\Rightarrow \\mathbf{U_A = -6\\times 0{,}5 = -3{,}0\\text{ V}}$ (độ lớn $3\\text{ V}$).<br/>
            • $U_D = 0011_2 = 3_{10} \\Rightarrow \\mathbf{U_A = -3\\times 0{,}5 = -1{,}5\\text{ V}}$ (độ lớn $1{,}5\\text{ V}$).</div>
            <div><strong>b) Điện áp toàn thang ($1111_2 = 15_{10}$):</strong><br/>
            $\\mathbf{U_{FS} = (2^4 - 1)(-0{,}5) = -7{,}5\\text{ V}}$ (độ lớn $7{,}5\\text{ V}$).</div>
          </div>
        `
      },
      {
        id: "cs3_4_2",
        title: "CÂU 4 · BÀI 4.2 — DAC 8-bit IC DA806 (R₁₄=R₁₅=R_N=10kΩ, U_REF=5V)",
        html: `
          ${CS3_IMG("gv_4_2", "Câu 4 · Bài 4.2 (DAC 8-bit DA806)")}
          <div class="cs3-body">
            <div><strong>Công thức:</strong> $U_A = U_{\\text{REF}}\\frac{R_N}{R_{14}}\\frac{D_{10}}{2^8} = \\frac{U_{\\text{REF}}}{256}D_{10}$ ($D_{10} \\in [0, 255]$).</div>
            <div><strong>a) Bit nhỏ nhất:</strong> $\\mathbf{1\\,U_{\\text{LSB}} = \\frac{5}{256} \\approx 19{,}53\\text{ mV}}$ ($0{,}01953\\text{ V}$).</div>
            <div><strong>b) Toàn thang ($D_{10}=255$):</strong> $\\mathbf{U_{FS} = \\frac{255}{256}\\cdot 5 \\approx 4{,}98\\text{ V}}$.<br/>
            <em>(Lưu ý nếu lấy $U_{\\text{REF}}=5{,}12\\text{ V}$ trên hình: $1\\,U_{\\text{LSB}}=20\\text{ mV}$, $U_{FS}=5{,}10\\text{ V}$.)</em></div>
          </div>
        `
      },
      {
        id: "cs3_4_3",
        title: "CÂU 4 · BÀI 4.3 — ADC tiệm cận / đếm xung 4-bit (U_Amax = 6V)",
        html: `
          ${CS3_IMG("gv_4_3", "Câu 4 · Bài 4.3 (ADC 4-bit)")}
          <div class="cs3-body">
            <div><strong>Bước lượng tử ($N=4\\Rightarrow 2^4-1=15$ bước):</strong> $\\Delta U = \\frac{6}{15} = \\mathbf{0{,}4\\text{ V}}$.</div>
            <div>• <strong>$U_A = 6\\text{ V}$:</strong> $k = \\frac{6}{0{,}4} = 15_{10} \\Rightarrow \\mathbf{U_D = 1111_2}$.</div>
            <div>• <strong>$U_A = 1{,}75\\text{ V}$:</strong> $k = \\frac{1{,}75}{0{,}4} = 4{,}375$. Đếm xung dừng khi $U_M \\ge U_A$: xung 4 ($U_M=1{,}6\\text{ V}\\lt 1{,}75\\text{ V}$), xung 5 ($U_M=2{,}0\\text{ V}\\ge 1{,}75\\text{ V}$, dừng) $\\Rightarrow \\mathbf{U_D = 0101_2}$ <em>(làm tròn gần nhất: $0100_2$)</em>.</div>
          </div>
        `
      },
      {
        id: "cs3_4_4",
        title: "CÂU 4 · BÀI 4.4 — Lấy mẫu Nyquist & Độ rộng bit ADC (8-bit)",
        html: `
          <div class="cs3-body">
            <div><em>Cho $f_{\\max} = 2{,}5\\text{ kHz}$, $f_s$ lớn hơn cực tiểu $50\\%$, $N = 8\\text{ bit}$.</em></div>
            <div><strong>a) Tần số &amp; chu kỳ lấy mẫu (Định lý Nyquist):</strong><br/>
            • $f_{s,\\min} = 2 f_{\\max} = 2\\times 2{,}5 = \\mathbf{5\\text{ kHz}}$.<br/>
            • $f_s = (1 + 0{,}5)f_{s,\\min} = 1{,}5\\times 5 = \\mathbf{7{,}5\\text{ kHz}}$.<br/>
            • $T_s = \\dfrac{1}{f_s} = \\dfrac{1}{7500} \\approx \\mathbf{133{,}33\\,\\mu\\text{s}}$ ($0{,}1333\\text{ ms}$).</div>
            <div><strong>b) Độ rộng mỗi bit ($N = 8\\text{ bit}$):</strong><br/>
            • Tốc độ bit $R_b = N\\cdot f_s = 8\\times 7{,}5 = 60\\text{ kbps}$.<br/>
            • Độ rộng mỗi bit: $\\mathbf{T_b = \\dfrac{T_s}{N} = \\dfrac{133{,}33\\,\\mu\\text{s}}{8} \\approx 16{,}67\\,\\mu\\text{s}}$.</div>
          </div>
        `
      }
    ]
  }
};
