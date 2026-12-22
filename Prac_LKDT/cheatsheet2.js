/* ==========================================================================
   Prac_LKDT — Cheatsheet 2: Thứ tự giải từng bước 100% Đề GV D25CQVT02N
   (Gồm 2 mặt A4, có đầy đủ sơ đồ mini SVG theo từng dạng bài)
   ========================================================================== */

const LKDT_CHEATSHEET_2 = {
  side1: {
    title: "CHEATSHEET 2 (MẶT 1/2) — Thứ tự giải Câu 1 (KĐ Đa tầng) & Câu 2 (Op-Amp)",
    col1: [
      {
        id: "cs2_1", title: "CÂU 1 · B1→B3: Mã màu, Tên mạch, DC & Hệ số S",
        html: R`
          <b>B1 (Ý a — 4 vạch màu):</b> Đen(0) Nâu(1,$\pm 1\%$) Đỏ(2,$\pm 2\%$) Cam(3) Vàng(4) Lục(5) Lam(6) Tím(7) Xám(8) Trắng(9). V1–V2: 2 số; V3: $\times 10^n$ (Kim $\times 0{,}1$, Bạc $\times 0{,}01$); V4: Kim $\pm 5\%$, Bạc $\pm 10\%$.<br/>
          <b>B2 (Ý b — Tên mạch):</b> Có tụ nối giữa 2 tầng $\Rightarrow$ <b>KĐ 2 tầng ghép RC</b> (CS–CE / CS–CS / CE–CE). $Q_1$ dưới nối tiếp $Q_2$ trên có $C_1$ nối đất $B_2 \Rightarrow$ <b>Cascode (CE–CB)</b>.<br/>
          <b>B3 (Ý c — Giải DC từng tầng riêng, mọi tụ HỞ MẠCH):</b><br/>
          • <i>JFET tự phân cực ($V_G=0$):</i><br/>
          &nbsp;&nbsp;(1) $V_{GS}=-I_D R_S$ $\to$ (2) Thế vào $I_D=I_{DSS}\left(1-\frac{V_{GS}}{V_P}\right)^2$ (Casio <code>SOLVE</code>, đoán <code>X=2</code>)<br/>
          &nbsp;&nbsp;(3) Chọn $0 \lt I_{DQ} \lt I_{DSS}$ ($V_P \lt V_{GSQ} \le 0$) $\to$ (4) $V_{DSQ}=V_{DD}-I_{DQ}(R_D+R_S)$ ($V_{DSQ} \gt V_{GSQ}-V_P$).<br/>
          • <i>BJT phân áp 4R:</i><br/>
          &nbsp;&nbsp;(1) $V_{th}=V_{CC}\frac{R_2}{R_1+R_2}$; $R_{th}=\frac{R_1 R_2}{R_1+R_2}$ $\to$ (2) $I_B=\frac{V_{th}-0{,}7}{R_{th}+(\beta+1)R_E}$<br/>
          &nbsp;&nbsp;(3) $I_C=\beta I_B$; $I_E=(\beta+1)I_B$ $\to$ (4) $V_{CE}=V_{CC}-I_C R_C-I_E R_E$ ($V_{CE} \gt 0{,}2\text{V}$)<br/>
          &nbsp;&nbsp;(5) <b>Hệ số ổn định nhiệt:</b> $S=\dfrac{(1+\beta)(1+R_{th}/R_E)}{1+\beta+R_{th}/R_E}$.<br/>
          • <i>Cascode (3 trở $R_{B1},R_{B2},R_{B3}$, tổng $R_\Sigma$):</i> $V_{B1}\approx V_{CC}\frac{R_{B3}}{R_\Sigma}$; $V_{B2}\approx V_{CC}\frac{R_{B2}+R_{B3}}{R_\Sigma}$; $I_{E1}=\frac{V_{B1}-0{,}7}{R_E}\approx I_{C1}\approx I_{C2}$; $V_{C1}=V_{B2}-0{,}7$; $V_{CE1}=V_{C1}-V_{E1}$; $V_{CE2}=(V_{CC}-I_{C2}R_C)-V_{C1}$.
          <div class="a4-fig-row">
            <div class="a4-fig">
              <svg viewBox="0 0 175 104" aria-label="KĐ 2 tầng ghép RC JFET + BJT">
                <text x="90" y="9" text-anchor="middle" class="hl">+VCC (+20V)</text>
                <line x1="48" y1="12" x2="146" y2="12" class="w"/>
                <!-- JFET stage -->
                <line x1="48" y1="12" x2="48" y2="18" class="w"/>
                <rect x="44" y="18" width="8" height="16" class="c"/>
                <text x="41" y="29" text-anchor="end">RD</text>
                <line x1="48" y1="34" x2="48" y2="48" class="w"/>
                <circle cx="48" cy="41" r="2" class="d"/>
                <circle cx="42" cy="56" r="10" class="w"/>
                <line x1="37" y1="49" x2="37" y2="63" class="w"/>
                <line x1="37" y1="50" x2="48" y2="50" class="w"/>
                <line x1="37" y1="62" x2="48" y2="62" class="w"/>
                <line x1="12" y1="56" x2="36" y2="56" class="w"/>
                <polygon points="36,56 31,53.5 31,58.5" class="d"/>
                <text x="10" y="53" text-anchor="middle" class="hl">Vi</text>
                <line x1="22" y1="56" x2="22" y2="68" class="w"/>
                <rect x="18" y="68" width="8" height="16" class="c"/>
                <text x="16" y="79" text-anchor="end">RG</text>
                <line x1="22" y1="84" x2="22" y2="95" class="w"/>
                <line x1="48" y1="62" x2="48" y2="68" class="w"/>
                <rect x="44" y="68" width="8" height="16" class="c"/>
                <text x="41" y="79" text-anchor="end">RS</text>
                <line x1="48" y1="84" x2="48" y2="95" class="w"/>
                <!-- Coupling C -->
                <line x1="48" y1="41" x2="72" y2="41" class="a"/>
                <line x1="72" y1="35" x2="72" y2="47" class="w"/>
                <line x1="76" y1="35" x2="76" y2="47" class="w"/>
                <text x="74" y="33" text-anchor="middle" class="hl">C</text>
                <polyline points="76,41 96,41 96,56 130,56" class="a"/>
                <!-- BJT R1, R2 -->
                <line x1="96" y1="12" x2="96" y2="18" class="w"/>
                <rect x="92" y="18" width="8" height="16" class="c"/>
                <text x="90" y="29" text-anchor="end">R1</text>
                <line x1="96" y1="34" x2="96" y2="68" class="w"/>
                <circle cx="96" cy="56" r="2" class="d"/>
                <rect x="92" y="68" width="8" height="16" class="c"/>
                <text x="90" y="79" text-anchor="end">R2</text>
                <line x1="96" y1="84" x2="96" y2="95" class="w"/>
                <!-- BJT RC, Q2, RE -->
                <line x1="146" y1="12" x2="146" y2="18" class="w"/>
                <rect x="142" y="18" width="8" height="16" class="c"/>
                <text x="153" y="29">RC</text>
                <line x1="146" y1="34" x2="146" y2="48" class="w"/>
                <circle cx="146" cy="41" r="2" class="d"/>
                <line x1="146" y1="41" x2="165" y2="41" class="a"/>
                <text x="167" y="44" class="hl">Vo</text>
                <circle cx="139" cy="56" r="10" class="w"/>
                <line x1="134" y1="49" x2="134" y2="63" class="w"/>
                <line x1="134" y1="53" x2="146" y2="47" class="w"/>
                <line x1="134" y1="59" x2="146" y2="65" class="w"/>
                <polygon points="145,64 140,63.5 142,60.5" class="d"/>
                <line x1="146" y1="65" x2="146" y2="68" class="w"/>
                <rect x="142" y="68" width="8" height="16" class="c"/>
                <text x="153" y="79">RE</text>
                <line x1="146" y1="84" x2="146" y2="95" class="w"/>
                <!-- GND -->
                <line x1="16" y1="95" x2="154" y2="95" class="w"/>
                <line x1="78" y1="98" x2="90" y2="98" class="w"/>
                <line x1="81" y1="101" x2="87" y2="101" class="w"/>
              </svg>
              <div class="a4-fig-cap">Ghép RC 2 tầng (CS–CE)</div>
            </div>
            <div class="a4-fig">
              <svg viewBox="0 0 150 104" aria-label="Mạch Cascode CE-CB">
                <text x="80" y="9" text-anchor="middle" class="hl">+VCC</text>
                <line x1="48" y1="12" x2="106" y2="12" class="w"/>
                <!-- RB1, RB2, RB3 -->
                <line x1="48" y1="12" x2="48" y2="16" class="w"/>
                <rect x="44" y="16" width="8" height="14" class="c"/>
                <text x="41" y="26" text-anchor="end">RB1</text>
                <line x1="48" y1="30" x2="48" y2="42" class="w"/>
                <circle cx="48" cy="36" r="2" class="d"/>
                <!-- C1 to GND at B2 -->
                <line x1="14" y1="36" x2="93" y2="36" class="a"/>
                <line x1="25" y1="31" x2="25" y2="41" class="w"/>
                <line x1="21" y1="31" x2="21" y2="41" class="w"/>
                <text x="13" y="29" text-anchor="middle" class="hl">C1</text>
                <line x1="14" y1="36" x2="14" y2="46" class="w"/>
                <line x1="8" y1="46" x2="20" y2="46" class="w"/>
                <line x1="10.5" y1="48.5" x2="17.5" y2="48.5" class="w"/>
                <rect x="44" y="42" width="8" height="14" class="c"/>
                <text x="41" y="52" text-anchor="end">RB2</text>
                <line x1="48" y1="56" x2="48" y2="70" class="w"/>
                <circle cx="48" cy="63" r="2" class="d"/>
                <line x1="22" y1="63" x2="93" y2="63" class="a"/>
                <text x="13" y="66" text-anchor="middle" class="hl">Vi</text>
                <rect x="44" y="70" width="8" height="14" class="c"/>
                <text x="41" y="80" text-anchor="end">RB3</text>
                <line x1="48" y1="84" x2="48" y2="95" class="w"/>
                <!-- RC, Q2, Q1, RE -->
                <line x1="106" y1="12" x2="106" y2="15" class="w"/>
                <rect x="102" y="15" width="8" height="12" class="c"/>
                <text x="113" y="24">RC</text>
                <line x1="106" y1="27" x2="106" y2="31" class="w"/>
                <circle cx="106" cy="29" r="1.8" class="d"/>
                <line x1="106" y1="29" x2="128" y2="29" class="a"/>
                <text x="136" y="32" class="hl">Vo</text>
                <!-- Q2 -->
                <circle cx="99" cy="36" r="9" class="w"/>
                <line x1="94" y1="31" x2="94" y2="41" class="w"/>
                <line x1="94" y1="33" x2="106" y2="29" class="w"/>
                <line x1="94" y1="39" x2="106" y2="44" class="w"/>
                <text x="112" y="40">Q2</text>
                <line x1="106" y1="44" x2="106" y2="55" class="w"/>
                <!-- Q1 -->
                <circle cx="99" cy="63" r="9" class="w"/>
                <line x1="94" y1="58" x2="94" y2="68" class="w"/>
                <line x1="94" y1="60" x2="106" y2="55" class="w"/>
                <line x1="94" y1="66" x2="106" y2="71" class="w"/>
                <polygon points="105,70 100.5,69.5 102,67" class="d"/>
                <text x="112" y="66">Q1</text>
                <line x1="106" y1="71" x2="106" y2="74" class="w"/>
                <rect x="102" y="74" width="8" height="13" class="c"/>
                <text x="113" y="83">RE</text>
                <line x1="106" y1="87" x2="106" y2="95" class="w"/>
                <line x1="40" y1="95" x2="114" y2="95" class="w"/>
                <line x1="72" y1="98" x2="82" y2="98" class="w"/>
                <line x1="75" y1="101" x2="79" y2="101" class="w"/>
              </svg>
              <div class="a4-fig-cap">Cascode (C1 nối đất B2)</div>
            </div>
          </div>
        `
      }
    ],
    col2: [
      {
        id: "cs2_2", title: "CÂU 1 · B4→B5: Vẽ AC & Tính Av, Vo, Zin, Zout",
        html: R`
          <b>B4 (Ý d — Mạch tương đương AC):</b> Tụ nối tầng &amp; tụ rẽ mạch ($C_S, C_E, C_1$) $\to$ <b>dây dẫn</b>; nguồn DC $\to$ <b>nối đất</b>.<br/>
          <b>B5 (Ý e — Tính TỪ PHẢI SANG TRÁI để lấy $Z_{\text{in2}}$ làm tải tầng 1!):</b><br/>
          &nbsp;&nbsp;(1) <i>Tham số nội:</i> JFET: $g_{m0}=\frac{2I_{DSS}}{|V_P|}$, $g_m=g_{m0}\left(1-\frac{V_{GSQ}}{V_P}\right)$; BJT: $r_e=\frac{26\text{mV}}{I_E}$, $r_\pi=\beta r_e$.<br/>
          &nbsp;&nbsp;(2) <i>Tầng 2 ($Z_{\text{in2}}, A_{v2}, Z_{\text{out}}$):</i><br/>
          &nbsp;&nbsp;&nbsp;– BJT (CE có $C_E$): $Z_{\text{in2}}=R_{th2}\parallel r_\pi=\dfrac{R_{th2}\cdot r_\pi}{R_{th2}+r_\pi}$ ($r_\pi=\beta r_{e2}$); $A_{v2}=-\frac{R_{C2}}{r_{e2}}$; $Z_{\text{out}}=R_{C2}$.<br/>
          &nbsp;&nbsp;&nbsp;– JFET (CS có $C_S$): $Z_{\text{in2}}=R_{G2}$; $A_{v2}=-g_{m2}R_{D2}$; $Z_{\text{out}}=R_{D2}$.<br/>
          &nbsp;&nbsp;(3) <i>Tầng 1 (tải $R_{L1}=R_{D1\text{ (hoặc }C1)}\parallel Z_{\text{in2}}=\dfrac{R\cdot Z_{\text{in2}}}{R+Z_{\text{in2}}}$):</i><br/>
          &nbsp;&nbsp;&nbsp;– Tầng 1 JFET: $A_{v1}=-g_{m1}R_{L1}$; $Z_{\text{in}}=R_{G1}$. (BJT: $A_{v1}=-\frac{R_{L1}}{r_{e1}}$; $Z_{\text{in}}=R_{th1}\parallel r_{\pi 1}$).<br/>
          &nbsp;&nbsp;(4) <i>Toàn mạch:</i> $\mathbf{A_v=A_{v1}\cdot A_{v2}}$; $\mathbf{V_o=A_v\cdot V_i}$; $\text{dB}=20\log|A_v|$.<br/>
          &nbsp;&nbsp;(5) <i>Riêng Cascode:</i> $A_{v1}=-1$, $A_{v2}=+\frac{R_C}{r_{e2}}\Rightarrow A_v=-\frac{R_C}{r_e}$; $Z_{\text{in}}=R_{B2}\parallel R_{B3}\parallel\beta r_e$; $Z_{\text{out}}=R_C$.
          <div class="a4-fig-row single">
            <div class="a4-fig">
              <svg viewBox="0 0 280 74" aria-label="Sơ đồ tương đương AC tín hiệu nhỏ 2 tầng">
                <text x="12" y="21" text-anchor="middle" class="hl">Vi</text>
                <line x1="20" y1="18" x2="46" y2="18" class="a"/>
                <rect x="30" y="26" width="8" height="24" class="c"/>
                <line x1="34" y1="18" x2="34" y2="26" class="w"/>
                <line x1="34" y1="50" x2="34" y2="62" class="w"/>
                <text x="27" y="42" text-anchor="end">RG</text>
                <!-- gm vgs -->
                <circle cx="72" cy="38" r="10" class="c"/>
                <line x1="72" y1="31" x2="72" y2="45" class="w"/>
                <polygon points="72,46 69,41 75,41" class="d"/>
                <text x="72" y="13" text-anchor="middle" class="hl">gm·vgs</text>
                <line x1="72" y1="18" x2="72" y2="28" class="w"/>
                <line x1="72" y1="48" x2="72" y2="62" class="w"/>
                <!-- RD1 || Zin2 -->
                <line x1="72" y1="18" x2="170" y2="18" class="a"/>
                <rect x="98" y="26" width="8" height="24" class="c"/>
                <line x1="102" y1="18" x2="102" y2="26" class="w"/>
                <line x1="102" y1="50" x2="102" y2="62" class="w"/>
                <text x="109" y="42">RD</text>
                <rect x="134" y="26" width="8" height="24" class="c"/>
                <line x1="138" y1="18" x2="138" y2="26" class="w"/>
                <line x1="138" y1="50" x2="138" y2="62" class="w"/>
                <text x="145" y="42">Rth</text>
                <rect x="166" y="26" width="8" height="24" class="c"/>
                <line x1="170" y1="18" x2="170" y2="26" class="w"/>
                <line x1="170" y1="50" x2="170" y2="62" class="w"/>
                <text x="177" y="42">βre</text>
                <!-- Stage 2 output -->
                <circle cx="212" cy="38" r="10" class="c"/>
                <line x1="212" y1="31" x2="212" y2="45" class="w"/>
                <polygon points="212,46 209,41 215,41" class="d"/>
                <text x="212" y="13" text-anchor="middle" class="hl">β·ib</text>
                <line x1="212" y1="18" x2="212" y2="28" class="w"/>
                <line x1="212" y1="48" x2="212" y2="62" class="w"/>
                <line x1="212" y1="18" x2="262" y2="18" class="a"/>
                <rect x="238" y="26" width="8" height="24" class="c"/>
                <line x1="242" y1="18" x2="242" y2="26" class="w"/>
                <line x1="242" y1="50" x2="242" y2="62" class="w"/>
                <text x="249" y="42">RC</text>
                <text x="270" y="21" text-anchor="middle" class="hl">Vo</text>
                <line x1="24" y1="62" x2="256" y2="62" class="w"/>
                <line x1="132" y1="66" x2="146" y2="66" class="w"/>
                <line x1="136" y1="69" x2="142" y2="69" class="w"/>
              </svg>
              <div class="a4-fig-cap">Mạch tương đương AC: RD song song Zin2 = Rth ∥ βre</div>
            </div>
          </div>
        `
      },
      {
        id: "cs2_3", title: "CÂU 2 · B1→B4: Giải Op-Amp nhiều tầng",
        html: R`
          <b>B1:</b> Ghi $I_+=I_-=0$ và hồi tiếp âm $\Rightarrow U_+=U_-$ (nếu $(+)$ nối đất $\Rightarrow U_-=0$).<br/>
          <b>B2:</b> Tính từng IC từ trái sang phải: <i>Lặp áp</i> $U_{ra}=U_v$; <i>Đảo</i> $-\frac{R_f}{R_1}U_v$; <i>Không đảo</i> $(1+\frac{R_f}{R_1})U_v$; <i>Cộng đảo</i> $-R_f\sum\frac{U_k}{R_k}$.<br/>
          <b>B3 (Bẫy chia nhánh vào đất ảo):</b> Khi $R_3$ nối tiếp $R_4$ vào cửa $(-)$ đất ảo của $IC_2$ và rẽ vào $(+)$ của $IC_3$: $U_x=U_1\frac{R_4}{R_3+R_4}$; $U_{ra1}=-\frac{R_5}{R_3+R_4}U_1$; $U_{ra2}=(1+\frac{R_6}{R_7})U_x$.<br/>
          <b>B4 (Chuỗi 3 tầng):</b> $A_v=A_{v1}A_{v2}A_{v3} \Rightarrow V_o=A_v V_1$.
          <div class="a4-fig-row single">
            <div class="a4-fig">
              <svg viewBox="0 0 270 78" aria-label="Op-Amp chia nhánh cầu phân áp vào đất ảo">
                <text x="14" y="34" text-anchor="middle" class="hl">U1</text>
                <line x1="24" y1="31" x2="36" y2="31" class="w"/>
                <rect x="36" y="27" width="22" height="8" class="c"/>
                <text x="47" y="23" text-anchor="middle" class="hl">R3</text>
                <line x1="58" y1="31" x2="78" y2="31" class="a"/>
                <circle cx="72" cy="31" r="2.2" class="d"/>
                <text x="72" y="22" text-anchor="middle" class="hl">Ux</text>
                <!-- Upper branch to IC2 (-) -->
                <polyline points="72,31 72,18 96,18" class="w"/>
                <rect x="96" y="14" width="22" height="8" class="c"/>
                <text x="107" y="11" text-anchor="middle" class="hl">R4</text>
                <line x1="118" y1="18" x2="146" y2="18" class="w"/>
                <polygon points="146,10 146,34 176,22" class="c"/>
                <text x="150" y="20">−</text><text x="150" y="30">+</text>
                <polyline points="134,18 134,5 186,5 186,22" class="a"/>
                <rect x="152" y="2" width="18" height="6" class="c"/>
                <text x="161" y="10" text-anchor="middle" style="font-size:7.5px">R5</text>
                <line x1="176" y1="22" x2="206" y2="22" class="w"/>
                <text x="220" y="25" text-anchor="middle" class="hl">Ura1</text>
                <polyline points="146,28 136,28 136,36" class="w"/>
                <line x1="131" y1="36" x2="141" y2="36" class="w"/>
                <!-- Lower branch to IC3 (+) -->
                <polyline points="72,31 72,56 146,56" class="a"/>
                <polygon points="146,44 146,68 176,56" class="c"/>
                <text x="150" y="54">+</text><text x="150" y="65">−</text>
                <line x1="176" y1="56" x2="206" y2="56" class="w"/>
                <text x="220" y="59" text-anchor="middle" class="hl">Ura2</text>
                <text x="112" y="72" text-anchor="middle">Ux = U1·R4/(R3+R4)</text>
              </svg>
              <div class="a4-fig-cap">Mạch chia nhánh (Mạch 2.3): R3–R4 phân áp vào đất ảo IC2</div>
            </div>
          </div>
        `
      }
    ]
  },
  side2: {
    title: "CHEATSHEET 2 (MẶT 2/2) — Thứ tự giải Câu 3 (Dao động), Câu 4 (DAC/ADC) & Mẹo Casio",
    col1: [
      {
        id: "cs2_4", title: "CÂU 3 · B1→B3: Giải 4 dạng Mạch Tạo Dao Động",
        html: R`
          <b>B1 (Barkhausen):</b> $|K\beta|\ge 1$ và $\varphi_K+\varphi_\beta=2n\pi$ (hồi tiếp dương).<br/>
          <b>B2 (Tính tần số $f_0$ hoặc đảo tìm khoảng tụ $C$ khi $f \in [f_{\min}, f_{\max}]$):</b><br/>
          • <i>Cầu Wien (RC):</i> $f_0=\dfrac{1}{2\pi RC} \Rightarrow C_{\max}=\dfrac{1}{2\pi f_{\min}R},\; C_{\min}=\dfrac{1}{2\pi f_{\max}R}$.<br/>
          • <i>Di pha RC 3 khâu (C nối tiếp R song song):</i> $f_0=\dfrac{1}{2\pi RC\sqrt{6}} \Rightarrow C=\dfrac{1}{2\pi f_0 R\sqrt{6}}$.<br/>
          &nbsp;&nbsp;(Nếu R nối tiếp C song song: $f_0=\frac{\sqrt{6}}{2\pi RC}$).<br/>
          • <i>3 điểm điện cảm (Hartley, $L=L_1+L_2$):</i> $f_0=\dfrac{1}{2\pi\sqrt{LC}} \Rightarrow C=\dfrac{1}{(2\pi f_0)^2 L}$.<br/>
          <b>B3 (Tính điện trở theo điều kiện biên độ &amp; tác dụng Diode):</b><br/>
          • <i>Cầu Wien:</i> $K_u=1+\frac{R_N}{R_1}\ge 3 \Rightarrow \mathbf{R_N \ge 2R_1}$.<br/>
          • <i>Diode $D_1,D_2$ song song ngược $R_N$:</i> Biên độ lớn $\to$ diode dẫn $\to$ giảm $R_{N\text{td}} \to$ kéo $K_u \to 3$ $\Rightarrow$ <b>ổn định biên độ &amp; giảm méo sin</b>.<br/>
          • <i>Di pha 3 khâu FET:</i> $g_m(R_D\parallel r_{ds})\ge 29 \Rightarrow R_D\parallel r_{ds}\ge\frac{29}{g_m} \Rightarrow \mathbf{R_D \ge \left(\frac{g_m}{29}-\frac{1}{r_{ds}}\right)^{-1}}$.
          <div class="a4-fig-row">
            <div class="a4-fig">
              <svg viewBox="0 0 165 92" aria-label="Cầu Wien có Diode D1 D2">
                <polygon points="62,32 62,64 94,48" class="c"/>
                <text x="66" y="44">−</text><text x="66" y="59">+</text>
                <!-- RN + D1, D2 -->
                <polyline points="62,40 46,40 46,16 112,16 112,48" class="w"/>
                <rect x="68" y="12" width="22" height="8" class="c"/>
                <text x="79" y="10" text-anchor="middle">RN</text>
                <polyline points="62,16 62,25 96,25 96,16" class="a"/>
                <text x="79" y="32" text-anchor="middle" class="hl">D1 ⇄ D2</text>
                <!-- R1 to GND -->
                <polyline points="46,40 24,40 24,48" class="w"/>
                <rect x="20" y="48" width="8" height="18" class="c"/>
                <text x="17" y="60" text-anchor="end">R1</text>
                <line x1="24" y1="66" x2="24" y2="82" class="w"/>
                <!-- Output & positive RC -->
                <line x1="94" y1="48" x2="148" y2="48" class="w"/>
                <text x="155" y="51" text-anchor="middle" class="hl">Ura</text>
                <polyline points="136,48 136,72 114,72" class="a"/>
                <rect x="96" y="68" width="18" height="8" class="c"/>
                <text x="105" y="66" text-anchor="middle" class="hl">R</text>
                <line x1="96" y1="72" x2="86" y2="72" class="a"/>
                <line x1="86" y1="67" x2="86" y2="77" class="w"/>
                <line x1="82" y1="67" x2="82" y2="77" class="w"/>
                <text x="84" y="65" text-anchor="middle" class="hl">C</text>
                <polyline points="82,72 52,72 52,56 62,56" class="a"/>
                <line x1="52" y1="72" x2="52" y2="82" class="w"/>
                <text x="48" y="80" text-anchor="end">R∥C</text>
                <line x1="18" y1="82" x2="62" y2="82" class="w"/>
                <line x1="35" y1="85" x2="45" y2="85" class="w"/>
              </svg>
              <div class="a4-fig-cap">Cầu Wien + D1, D2 (ổn định biên độ)</div>
            </div>
            <div class="a4-fig">
              <svg viewBox="0 0 165 92" aria-label="Di pha RC 3 khâu dùng FET">
                <text x="134" y="10" text-anchor="middle" class="hl">+E</text>
                <line x1="134" y1="12" x2="134" y2="17" class="w"/>
                <rect x="130" y="17" width="8" height="16" class="c"/>
                <text x="142" y="28">RD</text>
                <line x1="134" y1="33" x2="134" y2="48" class="w"/>
                <circle cx="134" cy="39" r="2" class="d"/>
                <!-- 3 RC stages -->
                <polyline points="134,39 102,39" class="a"/>
                <line x1="102" y1="34" x2="102" y2="44" class="w"/><line x1="98" y1="34" x2="98" y2="44" class="w"/>
                <line x1="98" y1="39" x2="72" y2="39" class="a"/>
                <line x1="72" y1="34" x2="72" y2="44" class="w"/><line x1="68" y1="34" x2="68" y2="44" class="w"/>
                <line x1="68" y1="39" x2="42" y2="39" class="a"/>
                <line x1="42" y1="34" x2="42" y2="44" class="w"/><line x1="38" y1="34" x2="38" y2="44" class="w"/>
                <text x="70" y="31" text-anchor="middle" class="hl">C – C – C</text>
                <polyline points="38,39 20,39 20,56 121,56" class="a"/>
                <!-- 3 shunt R -->
                <rect x="82" y="47" width="6" height="14" class="c"/><line x1="85" y1="39" x2="85" y2="47" class="w"/><line x1="85" y1="61" x2="85" y2="82" class="w"/>
                <rect x="52" y="47" width="6" height="14" class="c"/><line x1="55" y1="39" x2="55" y2="47" class="w"/><line x1="55" y1="61" x2="55" y2="82" class="w"/>
                <text x="68" y="75" text-anchor="middle">R · R · R</text>
                <!-- FET -->
                <circle cx="128" cy="56" r="10" class="w"/>
                <line x1="123" y1="49" x2="123" y2="63" class="w"/>
                <line x1="123" y1="50" x2="134" y2="50" class="w"/>
                <line x1="123" y1="62" x2="134" y2="62" class="w"/>
                <line x1="134" y1="62" x2="134" y2="66" class="w"/>
                <rect x="130" y="66" width="8" height="12" class="c"/>
                <text x="142" y="75">RS</text>
                <line x1="134" y1="78" x2="134" y2="82" class="w"/>
                <line x1="46" y1="82" x2="144" y2="82" class="w"/>
                <line x1="90" y1="85" x2="100" y2="85" class="w"/>
              </svg>
              <div class="a4-fig-cap">Di pha RC 3 khâu FET (gm·RD∥rds ≥ 29)</div>
            </div>
          </div>
        `
      }
    ],
    col2: [
      {
        id: "cs2_5", title: "CÂU 4 · B1→B3: Giải 4 dạng DAC & ADC",
        html: R`
          • <b>4.1 DAC trọng số ($R,2R,4R,8R$):</b><br/>
          &nbsp;&nbsp;B1: $|1\,U_{\text{LSB}}|=U_{ch}\frac{R_N}{2^{N-1}R}$ (mạch đảo có dấu $-$).<br/>
          &nbsp;&nbsp;B2: Đổi $U_D$ sang thập phân $D \Rightarrow U_A=-D\cdot |1\,U_{\text{LSB}}|$.<br/>
          &nbsp;&nbsp;B3: Toàn thang: $U_{FS}=-(2^N-1)|1\,U_{\text{LSB}}|$. (Thang $R\text{–}2R$: $U_A=-U_{ch}\frac{R_N}{R}\frac{D}{2^N}$).<br/>
          • <b>4.2 DAC 8-bit IC DA806:</b><br/>
          &nbsp;&nbsp;B1: $I_{\text{ref}}=\frac{U_{\text{REF}}}{R_{14}}$; $1\,U_{\text{LSB}}=\frac{I_{\text{ref}}R_N}{256}$ ($R_N=R_{14}\Rightarrow\frac{U_{\text{REF}}}{256}$). B2: $U_{FS}=255\,U_{\text{LSB}}$.<br/>
          • <b>4.3 AD tiệm cận / đếm xung ($N$ bit):</b><br/>
          &nbsp;&nbsp;B1: $\Delta U=\frac{U_{A\max}}{2^N-1}$. B2: Tính $k=U_A/\Delta U$; lập bảng $U_M=k\Delta U$ (đếm dừng khi $U_M\ge U_A$, hoặc thử từ MSB giữ bit nếu $\le U_A$) $\Rightarrow$ đổi $k$ sang nhị phân $N$-bit.<br/>
          • <b>4.4 Lấy mẫu &amp; độ rộng bit:</b><br/>
          &nbsp;&nbsp;B1: $f_{s\min}=2f_{\max}$ $\to$ B2: Lớn hơn $p\% \Rightarrow f_s=(1+p)f_{s\min}$; $T_s=\frac{1}{f_s}$ $\to$ B3: $T_b=\frac{T_s}{N}$.
          <div class="a4-fig-row">
            <div class="a4-fig">
              <svg viewBox="0 0 165 76" aria-label="DAC trọng số 4 bit">
                <text x="14" y="17" text-anchor="middle" class="hl">b1</text>
                <text x="14" y="33" text-anchor="middle" class="hl">b2</text>
                <text x="14" y="49" text-anchor="middle" class="hl">b3</text>
                <text x="14" y="65" text-anchor="middle" class="hl">b4</text>
                <rect x="26" y="11" width="24" height="6" class="c"/><text x="38" y="9" text-anchor="middle" style="font-size:7.5px">R</text>
                <rect x="26" y="27" width="24" height="6" class="c"/><text x="38" y="25" text-anchor="middle" style="font-size:7.5px">2R</text>
                <rect x="26" y="43" width="24" height="6" class="c"/><text x="38" y="41" text-anchor="middle" style="font-size:7.5px">4R</text>
                <rect x="26" y="59" width="24" height="6" class="c"/><text x="38" y="57" text-anchor="middle" style="font-size:7.5px">8R</text>
                <line x1="22" y1="14" x2="26" y2="14" class="w"/><line x1="50" y1="14" x2="72" y2="14" class="w"/>
                <line x1="22" y1="30" x2="26" y2="30" class="w"/><line x1="50" y1="30" x2="72" y2="30" class="w"/>
                <line x1="22" y1="46" x2="26" y2="46" class="w"/><line x1="50" y1="46" x2="72" y2="46" class="w"/>
                <line x1="22" y1="62" x2="26" y2="62" class="w"/><line x1="50" y1="62" x2="72" y2="62" class="w"/>
                <line x1="72" y1="14" x2="72" y2="62" class="a"/>
                <line x1="72" y1="38" x2="94" y2="38" class="a"/>
                <polygon points="94,28 94,60 124,44" class="c"/>
                <text x="98" y="41">−</text><text x="98" y="55">+</text>
                <polyline points="84,38 84,12 136,12 136,44" class="a"/>
                <rect x="102" y="8" width="20" height="8" class="c"/>
                <text x="112" y="7" text-anchor="middle" class="hl">RN</text>
                <polyline points="94,52 84,52 84,66" class="w"/>
                <line x1="78" y1="66" x2="90" y2="66" class="w"/>
                <line x1="124" y1="44" x2="146" y2="44" class="w"/>
                <text x="155" y="47" text-anchor="middle" class="hl">UA</text>
              </svg>
              <div class="a4-fig-cap">DAC trọng số (R, 2R, 4R, 8R)</div>
            </div>
            <div class="a4-fig">
              <svg viewBox="0 0 165 76" aria-label="Sơ đồ khối ADC đếm xung tiệm cận">
                <text x="10" y="19" text-anchor="middle" class="hl">UA</text>
                <line x1="18" y1="16" x2="30" y2="16" class="w"/>
                <rect x="30" y="10" width="26" height="22" rx="3" class="c"/>
                <text x="43" y="24" text-anchor="middle">So</text>
                <line x1="56" y1="21" x2="70" y2="21" class="a"/>
                <rect x="70" y="12" width="28" height="22" rx="3" class="c"/>
                <text x="84" y="26" text-anchor="middle">AND</text>
                <line x1="84" y1="34" x2="84" y2="44" class="w"/>
                <text x="84" y="52" text-anchor="middle" style="font-size:8px">CLK</text>
                <line x1="98" y1="23" x2="112" y2="23" class="a"/>
                <rect x="112" y="10" width="34" height="26" rx="3" class="c"/>
                <text x="129" y="22" text-anchor="middle" style="font-size:8px">Bộ</text>
                <text x="129" y="31" text-anchor="middle" style="font-size:8px">đếm</text>
                <line x1="146" y1="23" x2="156" y2="23" class="w"/>
                <text x="159" y="26" text-anchor="middle" class="hl">UD</text>
                <!-- Feedback DAC -->
                <polyline points="129,36 129,60 116,60" class="a"/>
                <rect x="82" y="51" width="34" height="18" rx="3" class="c"/>
                <text x="99" y="63" text-anchor="middle" class="hl">DAC</text>
                <polyline points="82,60 22,60 22,26 30,26" class="a"/>
                <text x="48" y="57" text-anchor="middle" class="hl">UM</text>
              </svg>
              <div class="a4-fig-cap">AD tiệm cận / đếm xung (dừng khi UM ≥ UA)</div>
            </div>
          </div>
        `
      },
      {
        id: "cs2_6", title: "MẸO CASIO FX-580VN X & 5 BẪY CẤM SAI",
        html: R`
          • <b>Casio bấm nhanh:</b> (1) JFET bậc 2: nhập <code>X=IDSS(1-(VG-X·RS)/VP)²</code> $\to$ <code>SHIFT+CALC</code>, đoán <code>X=2</code>; (2) Song song: <code>(A⁻¹+B⁻¹)⁻¹</code>; (3) Lưu biến: <code>STO A,B,C</code>; (4) Đổi BIN$\leftrightarrow$DEC: <code>MENU 3 (Base-N)</code>; (5) Đổi tiền tố <code>k,m,µ,n</code>: phím <code>ENG</code>.<br/>
          • <b>Đơn vị vàng:</b> $\text{mA}\cdot\text{k}\Omega=\text{V}$; &nbsp; $\text{mS}\cdot\text{k}\Omega=$ số thuần.<br/>
          • <b>5 bẫy cấm sai:</b> (1) Quên lấy $Z_{\text{in,sau}}$ làm tải tầng trước; (2) Chọn nghiệm JFET có $|V_{GS}|>|V_P|$; (3) Quên dấu trừ ở CE/CS/Op-Amp đảo/DAC đảo; (4) Viết KCL ở ngõ ra Op-Amp thay vì nút $(-)$; (5) Quên ghi đơn vị &amp; đối chiếu $V_i$ trong đề chữ với hình vẽ.
        `
      }
    ]
  }
};
