/* ==========================================================================
   Prac_LKDT — Cheatsheet 4: Thứ tự giải & Công thức từng bước cho 16 bài Đề GV
   Thuần quy trình B1 → Bn + công thức áp dụng từng bước (1 tờ · 2 mặt A4)
   ========================================================================== */

const LKDT_CHEATSHEET_4 = {
  side1: {
    title: "CHEATSHEET 4 (MẶT 1/2) — THỨ TỰ GIẢI & CÔNG THỨC TỪNG BƯỚC: CÂU 1 (1.1–1.4) & CÂU 2 (2.1–2.4)",
    col1: [
      {
        id: "cs4_1_1",
        title: "BÀI 1.1 — KĐ 2 tầng ghép RC: JFET (CS) + BJT (CE)",
        html: `
          <ol class="cs4-steps">
            <li><b>Ý (a) Mã màu 4 vạch:</b> Đổi $R = ab \\times 10^n\\,\\Omega$ $\\to$ đọc <code>a</code>, <code>b</code>, số <code>0</code> ($n$), sai số (Kim $\\pm 5\\%$, Bạc $\\pm 10\\%$). <i>(0→9: Đen Nâu Đỏ Cam Vàng Lục Lam Tím Xám Trắng)</i>.</li>
            <li><b>Ý (b) Tên mạch:</b> KĐ 2 tầng <b>ghép tụ RC</b>: Tầng 1 JFET <b>CS</b> (tự phân cực) + Tầng 2 BJT <b>CE</b> (phân áp).</li>
            <li><b>Ý (c1) DC Tầng 1 (JFET, tụ hở):</b> $I_G=0 \\Rightarrow V_{GS}=-I_D R_S$ $\\to$ thế vào Shockley $I_D = I_{DSS}\\left(1 - \\frac{V_{GS}}{V_P}\\right)^2$ (Casio <code>SOLVE</code>, chọn $0 \\lt I_{DQ} \\lt I_{DSS}$) $\\to$ tính $V_{GSQ}=-I_{DQ}R_S$ và $V_{DSQ}=V_{DD}-I_{DQ}(R_D+R_S)$.</li>
            <li><b>Ý (c2) DC Tầng 2 (BJT) &amp; $S$:</b> $V_{th}=V_{CC}\\frac{R_2}{R_1+R_2}$; $R_{th}=\\frac{R_1R_2}{R_1+R_2}$ $\\to$ $I_{BQ}=\\frac{V_{th}-0{,}7}{R_{th}+(\\beta+1)R_E}$ $\\to$ $I_{CQ}=\\beta I_{BQ}$; $I_{EQ}=(\\beta+1)I_{BQ}$; $V_{CEQ}=V_{CC}-I_{CQ}R_C-I_{EQ}R_E$; $S=\\frac{(1+\\beta)(1+R_{th}/R_E)}{1+\\beta+R_{th}/R_E}$.</li>
            <li><b>Ý (d) Vẽ mạch AC:</b> Mọi tụ ngắn mạch ($C_S, C_E$ bỏ $R_S, R_E$), nguồn $+V_{CC}$ nối GND; thay JFET bằng $g_m v_{gs}\\parallel R_D$, BJT bằng $\\beta r_e$ và $\\beta i_b\\parallel R_C$.</li>
            <li><b>Ý (e) Tham số AC:</b> Tính ngược từ tầng 2 $\\to$ tầng 1:<br/>
              • $r_e=\\frac{26\\text{ mV}}{I_{EQ}}$; $Z_{\\text{in2}}=R_{th}\\parallel \\beta r_e$; $A_{v2}=-\\frac{R_C}{r_e}$.<br/>
              • $g_{m0}=\\frac{2I_{DSS}}{|V_P|}$; $g_m=g_{m0}\\left(1-\\frac{V_{GSQ}}{V_P}\\right)$; $A_{v1}=-g_m(R_D\\parallel Z_{\\text{in2}})$.<br/>
              • $A_v=A_{v1}\\cdot A_{v2}$; $V_o=A_v\\cdot V_i$; $Z_{\\text{in}}=R_G$; $Z_{\\text{out}}=R_C$.
            </li>
          </ol>
        `
      },
      {
        id: "cs4_1_2",
        title: "BÀI 1.2 — KĐ 2 tầng ghép RC giống nhau: JFET (CS) + JFET (CS)",
        html: `
          <ol class="cs4-steps">
            <li><b>Ý (a)–(b):</b> Đọc mã màu $R_D$ và gọi tên: KĐ 2 tầng JFET nguồn chung (<b>CS–CS</b>) ghép tụ RC giống hệt nhau.</li>
            <li><b>Ý (c) DC (2 tầng giống nhau):</b> $V_{GS}=-I_D R_S$ $\\to$ giải $I_D=I_{DSS}\\left(1+\\frac{I_D R_S}{V_P}\\right)^2$ (chọn $0\\lt I_D\\lt I_{DSS}$) $\\to$ suy ra $I_{DQ1}=I_{DQ2}$, $V_{GSQ1}=V_{GSQ2}$, $V_{DSQ}=V_{DD}-I_{DQ}(R_D+R_S)$.</li>
            <li><b>Ý (d) Vẽ AC:</b> 2 khối giống nhau nối tiếp: $R_{G1} \\to g_{m1}v_{gs1}\\parallel R_{D1} \\to R_{G2} \\to g_{m2}v_{gs2}\\parallel R_{D2}$.</li>
            <li><b>Ý (e) Tính AC:</b> $g_{m0}=\\frac{2I_{DSS}}{|V_P|}$; $g_m=g_{m0}\\left(1-\\frac{V_{GSQ}}{V_P}\\right)$ $\\to$ $Z_{\\text{in2}}=R_{G2}$ $\\to$ $A_{v1}=-g_m(R_{D1}\\parallel R_{G2}) \\approx -g_m R_{D1}$; $A_{v2}=-g_m R_{D2}$ $\\to$ $A_v=A_{v1}A_{v2}$ (dương); $V_o=A_v V_i$; $Z_{\\text{in}}=R_{G1}$; $Z_{\\text{out}}=R_{D2}$.</li>
          </ol>
        `
      },
      {
        id: "cs4_1_3",
        title: "BÀI 1.3 — KĐ 2 tầng ghép RC giống nhau: BJT (CE) + BJT (CE)",
        html: `
          <ol class="cs4-steps">
            <li><b>Ý (a)–(b):</b> Đọc mã màu điện trở và gọi tên: KĐ 2 tầng BJT cực phát chung (<b>CE–CE</b>) phân áp ghép tụ RC.</li>
            <li><b>Ý (c) DC (2 tầng giống nhau) &amp; $S$:</b> $V_{th}=V_{CC}\\frac{R_2}{R_1+R_2}$; $R_{th}=R_1\\parallel R_2$ $\\to$ $I_{BQ}=\\frac{V_{th}-0{,}7}{R_{th}+(\\beta+1)R_E}$ $\\to$ $I_{CQ}=\\beta I_{BQ}$, $I_{EQ}=(\\beta+1)I_{BQ}$, $V_{CEQ}=V_{CC}-I_{CQ}R_C-I_{EQ}R_E$, $S=\\frac{(1+\\beta)(1+R_{th}/R_E)}{1+\\beta+R_{th}/R_E}$.</li>
            <li><b>Ý (d) Vẽ AC:</b> 2 tầng CE ghép nhau: $R_{th1}\\parallel \\beta r_{e1} \\to \\beta i_{b1}\\parallel R_{C1}\\parallel R_{th2}\\parallel \\beta r_{e2} \\to \\beta i_{b2}\\parallel R_{C2}$.</li>
            <li><b>Ý (e) Tính AC:</b> $r_e=\\frac{26\\text{ mV}}{I_{EQ}}$ $\\to$ $Z_{\\text{in1}}=Z_{\\text{in2}}=R_{th}\\parallel \\beta r_e$ $\\to$ $A_{v1}=-\\frac{R_{C1}\\parallel Z_{\\text{in2}}}{r_e}$; $A_{v2}=-\\frac{R_{C2}}{r_e}$ $\\to$ $A_v=A_{v1}A_{v2}$ (dương); $V_o=A_v V_i$; $Z_{\\text{in}}=Z_{\\text{in1}}$; $Z_{\\text{out}}=R_{C2}$.</li>
          </ol>
        `
      },
      {
        id: "cs4_1_4",
        title: "BÀI 1.4 — Mạch Cascode (Q₁ mắc CE nối tiếp Q₂ mắc CB)",
        html: `
          <ol class="cs4-steps">
            <li><b>Ý (b) Tên mạch:</b> KĐ <b>Cascode (CE–CB)</b> ($C_1$ nối tắt $B_2$ xuống đất ở AC $\\to$ triệt Miller, tăng băng thông).</li>
            <li><b>Ý (c) DC (cầu 3 điện trở $R_{B1}, R_{B2}, R_{B3}$, bỏ qua $I_B$):</b><br/>
              • $R_\\Sigma=R_{B1}+R_{B2}+R_{B3}$ $\\to$ $V_{B1}=V_{CC}\\frac{R_{B3}}{R_\\Sigma}$; $V_{B2}=V_{CC}\\frac{R_{B2}+R_{B3}}{R_\\Sigma}$.<br/>
              • $V_{E1}=V_{B1}-0{,}7$ $\\to$ $I_{E1}=\\frac{V_{E1}}{R_E} \\approx I_{C1} \\approx I_{E2} \\approx I_{C2}$.<br/>
              • $V_{C1}=V_{E2}=V_{B2}-0{,}7$; $V_{C2}=V_{CC}-I_{C2}R_C$ $\\to$ $V_{CE1}=V_{C1}-V_{E1}$; $V_{CE2}=V_{C2}-V_{E2}$.
            </li>
            <li><b>Ý (d) Vẽ AC:</b> Ngõ vào $R_{B2}\\parallel R_{B3}\\parallel \\beta r_{e1}$ (do $B_2$ nối mass AC) $\\to$ $\\beta i_{b1}$ nối vào $r_{e2}$ ($E_2$) $\\to$ nguồn $\\alpha i_{e2}\\parallel R_C$.</li>
            <li><b>Ý (e) Tính AC:</b> $r_{e1}=r_{e2}=\\frac{26\\text{ mV}}{I_E}$ $\\to$ $A_{v1}=-\\frac{r_{e2}}{r_{e1}}=-1$; $A_{v2}=+\\frac{R_C}{r_{e2}}$ $\\to$ $A_v=-\\frac{R_C}{r_e}$; $V_o=A_v V_i$; $Z_{\\text{in}}=R_{B2}\\parallel R_{B3}\\parallel \\beta r_{e1}$; $Z_{\\text{out}}=R_C$.</li>
          </ol>
        `
      }
    ],
    col2: [
      {
        id: "cs4_2_1",
        title: "BÀI 2.1 — Op-Amp 3 tầng nối tiếp (Không đảo → Đảo → Đảo)",
        html: `
          <ol class="cs4-steps">
            <li><b>Giả thiết mở bài:</b> 3 KĐTT lý tưởng có hồi tiếp âm $\\Rightarrow I_+=I_-=0$ và $U_+=U_-$.</li>
            <li><b>Tầng 1 (KĐ không đảo):</b> $U_{-1}=U_{+1}=V_1$. Viết KCL tại nút $(-)$:<br/>
              $\\frac{0-V_1}{R_1}+\\frac{V_{o1}-V_1}{R_{f1}}=0 \\Rightarrow A_{v1}=\\frac{V_{o1}}{V_1}=1+\\frac{R_{f1}}{R_1}$.
            </li>
            <li><b>Tầng 2 (KĐ đảo):</b> Cửa $(+)$ nối mass $\\Rightarrow U_{-2}=0$. KCL tại nút $(-)$:<br/>
              $\\frac{V_{o1}}{R_2}+\\frac{V_{o2}}{R_{f2}}=0 \\Rightarrow A_{v2}=\\frac{V_{o2}}{V_{o1}}=-\\frac{R_{f2}}{R_2}$.
            </li>
            <li><b>Tầng 3 (KĐ đảo):</b> $U_{-3}=0$. KCL tại nút $(-)$:<br/>
              $\\frac{V_{o2}}{R_3}+\\frac{V_o}{R_{f3}}=0 \\Rightarrow A_{v3}=\\frac{V_o}{V_{o2}}=-\\frac{R_{f3}}{R_3}$.
            </li>
            <li><b>Tổng hợp $V_o$:</b> $A_v = A_{v1}\\cdot A_{v2}\\cdot A_{v3}$ (dương) $\\Rightarrow V_o = A_v\\cdot V_1$.</li>
          </ol>
        `
      },
      {
        id: "cs4_2_2",
        title: "BÀI 2.2 — 3 IC: Lặp áp (IC₁) + Cộng đảo (IC₂) + Cộng đảo (IC₃)",
        html: `
          <ol class="cs4-steps">
            <li><b>Giả thiết:</b> $IC_1, IC_2, IC_3$ lý tưởng, hồi tiếp âm $\\Rightarrow I_+=I_-=0,\\; U_+=U_-$.</li>
            <li><b>Tìm $U_{ra1}$ ($IC_1$ lặp áp):</b> $U_{+1}=U_2$, dây hồi tiếp trực tiếp $U_{-1}=U_{ra1}$ $\\Rightarrow U_{ra1}=U_2$.</li>
            <li><b>Tìm $U_{ra2}$ ($IC_2$ cộng đảo):</b> $U_{-2}=U_{+2}=0$. KCL tại nút $(-)$:<br/>
              $\\frac{U_1}{R_1}+\\frac{U_2}{R_2}+\\frac{U_{ra2}}{R_3}=0 \\Rightarrow U_{ra2}=-R_3\\left(\\frac{U_1}{R_1}+\\frac{U_2}{R_2}\\right)$.
            </li>
            <li><b>Tìm $U_{ra}$ ($IC_3$ cộng đảo):</b> $U_{-3}=U_{+3}=0$. KCL tại nút $(-)$:<br/>
              $\\frac{U_{ra2}}{R_4}+\\frac{U_{ra1}}{R_5}+\\frac{U_{ra}}{R_6}=0 \\Rightarrow U_{ra}=-R_6\\left(\\frac{U_{ra2}}{R_4}+\\frac{U_{ra1}}{R_5}\\right)$.
            </li>
            <li><b>Thế $U_{ra1}, U_{ra2}$ rút gọn:</b> $U_{ra}=\\frac{R_3R_6}{R_1R_4}U_1+\\left(\\frac{R_3R_6}{R_2R_4}-\\frac{R_6}{R_5}\\right)U_2$.</li>
          </ol>
        `
      },
      {
        id: "cs4_2_3",
        title: "BÀI 2.3 — 3 IC: IC₁ đảo → chia nhánh (R₃, R₄) sang IC₂ & IC₃",
        html: `
          <ol class="cs4-steps">
            <li><b>Giả thiết &amp; đặt ẩn:</b> $I_+=I_-=0, U_+=U_-$. Đặt áp ra $IC_1$ là $U_{1o}$, áp nút chia nhánh sau $R_3$ là $V_x$.</li>
            <li><b>Xét $IC_1$ (KĐ đảo):</b> $U_{-1}=0$ $\\to$ KCL nút $(-)$: $\\frac{U_v}{R_1}+\\frac{U_{1o}}{R_2}=0 \\Rightarrow U_{1o}=-\\frac{R_2}{R_1}U_v$.</li>
            <li><b>Tìm $V_x$ (Cực quan trọng — KHÔNG bỏ $R_3$):</b> $IC_2$ có đất ảo $U_{-2}=0$ và $I_{+3}=0$ $\\to$ KCL tại nút $V_x$:<br/>
              $\\frac{V_x-U_{1o}}{R_3}+\\frac{V_x-0}{R_4}=0 \\Rightarrow V_x=U_{1o}\\frac{R_4}{R_3+R_4}=-\\frac{R_2R_4}{R_1(R_3+R_4)}U_v$.
            </li>
            <li><b>Tìm $U_{ra1}$ ($IC_2$ KĐ đảo):</b> KCL nút $(-)$ ($U_{-2}=0$): $\\frac{V_x}{R_4}+\\frac{U_{ra1}}{R_5}=0 \\Rightarrow U_{ra1}=-\\frac{R_5}{R_4}V_x=+\\frac{R_2R_5}{R_1(R_3+R_4)}U_v$.</li>
            <li><b>Tìm $U_{ra2}$ ($IC_3$ KĐ không đảo):</b> $U_{-3}=U_{+3}=V_x$ $\\to$ KCL nút $(-)$: $\\frac{0-V_x}{R_7}+\\frac{U_{ra2}-V_x}{R_6}=0 \\Rightarrow U_{ra2}=\\left(1+\\frac{R_6}{R_7}\\right)V_x$.</li>
          </ol>
        `
      },
      {
        id: "cs4_2_4",
        title: "BÀI 2.4 — 2 IC: IC₁ không đảo (R₂, R₃) + IC₂ cộng đảo với U₂",
        html: `
          <ol class="cs4-steps">
            <li><b>Giả thiết:</b> $IC_1, IC_2$ lý tưởng có hồi tiếp âm $\\Rightarrow I_+=I_-=0,\\; U_+=U_-$.</li>
            <li><b>Xử lý điện trở $R_1$ ở cửa $(+)$:</b> Vì $I_{+1}=0$ nên không có sụt áp trên $R_1 \\Rightarrow U_{+1}=U_1 \\Rightarrow U_{-1}=U_1$.</li>
            <li><b>Tìm $U_{ra1}$ ($IC_1$ KĐ không đảo):</b> Dây hồi tiếp vào giữa $R_2, R_3$ $\\to$ viết KCL nút $(-)$:<br/>
              $\\frac{0-U_1}{R_3}+\\frac{U_{ra1}-U_1}{R_2}=0 \\Rightarrow U_{ra1}=\\left(1+\\frac{R_2}{R_3}\\right)U_1$.
            </li>
            <li><b>Tìm $U_{ra}$ ($IC_2$ cộng đảo):</b> $U_{-2}=U_{+2}=0$. Viết KCL nút $(-)$:<br/>
              $\\frac{U_{ra1}}{R_4}+\\frac{U_2}{R_5}+\\frac{U_{ra}}{R_6}=0 \\Rightarrow U_{ra}=-R_6\\left(\\frac{U_{ra1}}{R_4}+\\frac{U_2}{R_5}\\right)$.
            </li>
            <li><b>Thế $U_{ra1}$ rút gọn:</b> $U_{ra}=-\\frac{R_6}{R_4}\\left(1+\\frac{R_2}{R_3}\\right)U_1-\\frac{R_6}{R_5}U_2$.</li>
          </ol>
        `
      }
    ]
  },
  side2: {
    title: "CHEATSHEET 4 (MẶT 2/2) — THỨ TỰ GIẢI & CÔNG THỨC TỪNG BƯỚC: CÂU 3 (3.1–3.4) & CÂU 4 (4.1–4.4)",
    col1: [
      {
        id: "cs4_3_1",
        title: "BÀI 3.1 — Mạch dao động Cầu Wien cơ bản (Op-Amp)",
        html: `
          <ol class="cs4-steps">
            <li><b>Nhận diện &amp; đổi đơn vị SI:</b> Cầu Wien có nhánh RC nối tiếp &amp; song song giống nhau ($R, C$). Đổi $\\text{k}\\Omega\\to 10^3\\,\\Omega$, $\\text{nF}\\to 10^{-9}\\text{ F}$, $\\mu\\text{F}\\to 10^{-6}\\text{ F}$.</li>
            <li><b>Ý (a) Tìm tần số dao động $f_0$:</b> Từ điều kiện cân bằng pha $\\varphi_\\beta=0^\\circ$:<br/>
              $$f_0 = \\frac{1}{2\\pi R C}\\;(\\text{Hz})$$
            </li>
            <li><b>Ý (b) Tìm $R_N$ (biết $R_1$):</b> Tại $f_0$, hệ số hồi tiếp cầu Wien là $\\beta=\\frac{1}{3}$ $\\to$ điều kiện Barkhausen $|K_u\\beta|\\ge 1 \\Leftrightarrow K_u = 1+\\frac{R_N}{R_1} \\ge 3 \\implies R_N \\ge 2R_1$.</li>
          </ol>
        `
      },
      {
        id: "cs4_3_2",
        title: "BÀI 3.2 — Mạch dao động di pha RC 3 khâu dùng FET",
        html: `
          <ol class="cs4-steps">
            <li><b>Nhận diện &amp; đổi SI:</b> Tầng FET CS đảo pha $180^\\circ$ + 3 mắt RC quay thêm $180^\\circ$. Đổi $g_m$ ($\\text{mS}\\to 10^{-3}\\text{ S}$), $r_{ds}, R$ ($\\text{k}\\Omega\\to 10^3\\,\\Omega$).</li>
            <li><b>Ý (a) Tìm tụ $C$ (biết $f_0, R$):</b> Từ $f_0 = \\frac{1}{2\\pi R C \\sqrt{6}}$ rút ra:<br/>
              $$C = \\frac{1}{2\\pi f_0 R \\sqrt{6}}\\;(\\text{F})$$
            </li>
            <li><b>Ý (b1) Điều kiện biên độ:</b> Suy hao 3 mắt RC là $|\\beta|=\\frac{1}{29} \\Rightarrow |A_v| = g_m(R_D\\parallel r_{ds}) \\ge 29 \\Rightarrow R_{\\text{td}} = R_D\\parallel r_{ds} \\ge \\frac{29}{g_m}$.</li>
            <li><b>Ý (b2) Rút $R_D$ (tách song song):</b> $\\frac{1}{R_D} + \\frac{1}{r_{ds}} \\le \\frac{1}{R_{\\text{td}}} \\implies R_D \\ge \\left(\\frac{1}{R_{\\text{td}}} - \\frac{1}{r_{ds}}\\right)^{-1}$. <i>(Casio: <code>(Rtd⁻¹ - rds⁻¹)⁻¹</code>)</i>.</li>
          </ol>
        `
      },
      {
        id: "cs4_3_3",
        title: "BÀI 3.3 — Cầu Wien có 2 Diode D₁, D₂ ổn định biên độ",
        html: `
          <ol class="cs4-steps">
            <li><b>Ý (a1) Tìm $R_N$ cần thiết:</b> Để tự khởi động dao động: $K_u = 1+\\frac{R_N}{R_1} \\gt 3 \\implies R_N \\ge 2R_1$ (thực tế chọn trị số chuẩn lớn hơn $2R_1$ một chút).</li>
            <li><b>Ý (a2) Nêu tác dụng $D_1, D_2$ (bắt buộc đủ 3 ý):</b> (1) <b>Ổn định biên độ &amp; giảm méo sin</b>; (2) Khi biên độ ra tăng vượt ngưỡng mở diode ($\\approx 0{,}7\\text{ V}$ trên $R_N$), $D_1$ dẫn bán kỳ dương, $D_2$ dẫn bán kỳ âm; (3) Làm giảm $R_{N,\\text{td}} \\to$ kéo $K_u$ giảm về đúng $3$, tránh xén ngọn bão hòa.</li>
            <li><b>Ý (b) Khoảng biến đổi tụ $C$ cho $f_0 \\in [f_{\\min}, f_{\\max}]$:</b> Từ $C = \\frac{1}{2\\pi f_0 R}$ (tỉ lệ nghịch với $f_0$):<br/>
              • $C_{\\max} = \\frac{1}{2\\pi f_{\\min} R}$; &nbsp; $C_{\\min} = \\frac{1}{2\\pi f_{\\max} R}$ $\\Rightarrow C \\in [C_{\\min};\\; C_{\\max}]$.
            </li>
          </ol>
        `
      },
      {
        id: "cs4_3_4",
        title: "BÀI 3.4 — Mạch dao động 3 điểm điện cảm (Hartley)",
        html: `
          <ol class="cs4-steps">
            <li><b>Nhận diện &amp; đổi SI:</b> Khung cộng hưởng gồm 2 cuộn cảm nối tiếp $L = L_1 + L_2$ song song tụ $C$. Đổi $\\text{mH}\\to 10^{-3}\\text{ H}$, $\\mu\\text{F}\\to 10^{-6}\\text{ F}$, $\\text{kHz}\\to 10^3\\text{ Hz}$.</li>
            <li><b>Ý (a) Tính tần số dao động $f_0$:</b><br/>
              $$f_0 = \\frac{1}{2\\pi\\sqrt{L C}} = \\frac{1}{2\\pi\\sqrt{(L_1+L_2)C}}\\;(\\text{Hz})$$
            </li>
            <li><b>Ý (b) Khoảng biến thiên tụ $C$ cho $f_0 \\in [f_{\\min}, f_{\\max}]$:</b> Bình phương 2 vế rút $C = \\frac{1}{(2\\pi f_0)^2 L}$:<br/>
              • $C_{\\max} = \\frac{1}{(2\\pi f_{\\min})^2 L}$; &nbsp; $C_{\\min} = \\frac{1}{(2\\pi f_{\\max})^2 L}$. <i>(Mẹo kiểm tra: $f$ tăng $k$ lần $\\Rightarrow C$ giảm $k^2$ lần!)</i>
            </li>
          </ol>
        `
      }
    ],
    col2: [
      {
        id: "cs4_4_1",
        title: "BÀI 4.1 — DAC thang điện trở trọng số nhị phân (N-bit)",
        html: `
          <ol class="cs4-steps">
            <li><b>Công thức mạch cộng đảo trọng số (4-bit: $R, 2R, 4R, 8R$):</b><br/>
              $U_A = -U_{ch}R_N\\left(\\frac{b_1}{R}+\\frac{b_2}{2R}+\\frac{b_3}{4R}+\\frac{b_4}{8R}\\right) = -U_{ch}\\frac{R_N}{2^{N-1}R}\\cdot D_{10}$.
            </li>
            <li><b>Ý (a1) Tìm $1\\,U_{\\text{LSB}}$ (ứng với $0001_2$, tức $D_{10}=1$):</b><br/>
              $|1\\,U_{\\text{LSB}}| = U_{ch}\\frac{R_N}{2^{N-1}R}$ (có dấu trừ vì Op-Amp đảo: $U_{\\text{LSB}} = -|1\\,U_{\\text{LSB}}|$).
            </li>
            <li><b>Ý (a2) Tính $U_A$ từ mã nhị phân $b_1b_2b_3b_4$:</b> Đổi sang thập phân $D_{10} = 8b_1+4b_2+2b_3+b_4$ $\\to$ nhân thẳng $U_A = D_{10}\\cdot U_{\\text{LSB}}$.</li>
            <li><b>Ý (b) Điện áp toàn thang ($U_{FS}$, ứng với $1111_2$):</b> $U_{FS} = (2^N - 1)\\cdot U_{\\text{LSB}}$.</li>
          </ol>
        `
      },
      {
        id: "cs4_4_2",
        title: "BÀI 4.2 — DAC 8-bit dùng IC DA806 (DAC0808)",
        html: `
          <ol class="cs4-steps">
            <li><b>Công thức IC DA806 + tầng chuyển dòng–áp Op-Amp:</b><br/>
              $I_{\\text{ref}} = \\frac{U_{\\text{REF}}}{R_{14}}$; &nbsp; $U_A = U_{\\text{REF}}\\frac{R_N}{R_{14}}\\left(\\frac{A_1}{2}+\\frac{A_2}{4}+\\dots+\\frac{A_N}{2^N}\\right) = U_{\\text{REF}}\\frac{R_N}{R_{14}}\\cdot\\frac{D_{10}}{2^N}$.
            </li>
            <li><b>Ý (a) Tìm $1\\,U_{\\text{LSB}}$ ($D_{10} = 1$, $N = 8 \\Rightarrow 2^8 = 256$):</b><br/>
              $$1\\,U_{\\text{LSB}} = \\frac{U_{\\text{REF}}}{2^N}\\cdot\\frac{R_N}{R_{14}} \\quad (\\text{khi } R_N=R_{14}:\\; 1\\,U_{\\text{LSB}}=\\frac{U_{\\text{REF}}}{2^8})$$
            </li>
            <li><b>Ý (b) Điện áp toàn thang ($D_{10} = 2^N - 1 = 255$):</b><br/>
              $U_{FS} = (2^N - 1)\\cdot 1\\,U_{\\text{LSB}} = \\frac{2^N - 1}{2^N}\\cdot U_{\\text{REF}}\\cdot\\frac{R_N}{R_{14}}$. <i>(Nhớ chú ý $U_{\\text{REF}}$ ghi trong chữ đề hay trên hình!)</i>
            </li>
          </ol>
        `
      },
      {
        id: "cs4_4_3",
        title: "BÀI 4.3 — Chuyển đổi AD tiệm cận / bộ đếm xung (N-bit)",
        html: `
          <ol class="cs4-steps">
            <li><b>Bước 1 — Bước lượng tử $\\Delta U$ ($1\\,U_{\\text{LSB}}$):</b> Số mức từ $00\\dots 0$ đến $11\\dots 1$ là $2^N - 1$:<br/>
              $$\\Delta U = 1\\,U_{\\text{LSB}} = \\frac{U_{A\\max}}{2^N - 1}$$
            </li>
            <li><b>Bước 2 — Tính số bậc $k$:</b> Chia $k = \\dfrac{U_A}{\\Delta U}$.</li>
            <li><b>Bước 3 — Xác định số xung dừng &amp; đổi sang nhị phân $N$ bit:</b><br/>
              • Nếu $k$ là số nguyên $\\to$ đổi thẳng $k_{10}$ sang nhị phân $N$ bit.<br/>
              • Nếu $k$ lẻ (theo mạch đếm xung dừng ngay khi $U_M \\ge U_A$): lập bảng từng xung $n=1,2,\\dots$ tính $U_M = n\\cdot\\Delta U$, dừng ở xung đầu tiên thỏa $U_M \\ge U_A$ ($n = \\lceil k \\rceil$) $\\to$ đổi $n$ sang nhị phân $N$ bit <i>(ghi thêm chú thích giá trị làm tròn gần nhất $\\operatorname{round}(k)$ để ăn chắc điểm)</i>.
            </li>
          </ol>
        `
      },
      {
        id: "cs4_4_4",
        title: "BÀI 4.4 — Hệ xử lý ADC: Lấy mẫu Nyquist & Độ rộng bit",
        html: `
          <ol class="cs4-steps">
            <li><b>Ý (a1) Tần số lấy mẫu cực tiểu (Định lý Nyquist):</b><br/>
              $$f_{s,\\min} = 2\\,f_{\\max}$$
            </li>
            <li><b>Ý (a2) Tần số lấy mẫu thực tế (lớn hơn cực tiểu $p\\%$):</b><br/>
              $$f_s = \\left(1 + \\frac{p}{100}\\right)\\,f_{s,\\min}$$
            </li>
            <li><b>Ý (a3) Chu kỳ lấy mẫu $T_s$:</b> $T_s = \\dfrac{1}{f_s}$ (đổi $f_s$ sang $\\text{Hz}$ để $T_s$ ra giây $\\to$ đổi sang $\\mu\\text{s}$ hay $\\text{ms}$).</li>
            <li><b>Ý (b) Độ rộng mỗi bit $T_b$ (ADC $N$ bit):</b> Tốc độ bit $R_b = N\\cdot f_s$ (bps) $\\implies$ độ rộng mỗi bit:<br/>
              $$T_b = \\frac{T_s}{N} = \\frac{1}{N\\cdot f_s}$$
            </li>
          </ol>
        `
      }
    ]
  }
};
