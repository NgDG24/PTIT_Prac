/* ==========================================================================
   Prac_LKDT — Cheatsheet 2: Thứ tự giải từng bước 100% Đề GV D25CQVT02N
   (2 mặt A4, 8 sơ đồ SVG nét to rõ ràng dễ chép tay + bấm để phóng to)
   ========================================================================== */

function openCs2Zoom(figEl) {
  const svg = figEl.querySelector("svg");
  const cap = figEl.querySelector(".a4-fig-cap")?.textContent || "Sơ đồ mạch";
  if (!svg) return;
  let modal = document.getElementById("cs2ZoomModal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "cs2ZoomModal";
    modal.className = "no-print";
    modal.style.cssText = "position:fixed;inset:0;z-index:9999;background:rgba(15,23,42,0.84);display:flex;align-items:center;justify-content:center;padding:18px;cursor:zoom-out;";
    modal.onclick = () => { modal.style.display = "none"; };
    modal.innerHTML = `
      <div style="background:#fff;border-radius:14px;padding:16px 20px;max-width:92vw;width:760px;max-height:92vh;overflow:auto;text-align:center;box-shadow:0 24px 60px rgba(0,0,0,.45)" onclick="event.stopPropagation()">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;gap:12px">
          <strong id="cs2ZoomTitle" style="color:#0f172a;font-size:15px"></strong>
          <button onclick="document.getElementById('cs2ZoomModal').style.display='none'" style="border:1px solid #cbd5e1;background:#f8fafc;color:#0f172a;border-radius:7px;padding:5px 12px;cursor:pointer;font-weight:700">✕ Đóng</button>
        </div>
        <div id="cs2ZoomBody" class="a4-sheet cs2-mode" style="border:none;box-shadow:none;padding:4px;margin:0;background:#fff"></div>
      </div>
    `;
    document.body.appendChild(modal);
  }
  document.getElementById("cs2ZoomTitle").textContent = cap;
  const body = document.getElementById("cs2ZoomBody");
  body.innerHTML = `<div class="a4-fig" style="border:none;cursor:default;padding:4px">${svg.outerHTML}</div>`;
  const bigSvg = body.querySelector("svg");
  if (bigSvg) {
    bigSvg.style.maxHeight = "72vh";
    bigSvg.style.width = "100%";
  }
  modal.style.display = "flex";
}

const LKDT_CHEATSHEET_2 = {
  side1: {
    title: "CHEATSHEET 2 (MẶT 1/2) — Quy ước SI & Thứ tự giải Câu 1 (KĐ Đa tầng), Câu 2 (Op-Amp)",
    col1: [
      {
        id: "cs2_1", title: "0. Quy ước SI & CÂU 1 · (a)→(c): Mã màu, Tên mạch, DC & S",
        html: R`
          <b>0. Quy ước SI:</b> Làm toàn bộ bằng <b>SI (A, Ω, V, S)</b>, cuối bài đổi sang mA, kΩ, mS. Giả thiết $V_{BE}=0{,}7\text{V}$ (Si), $V_T=0{,}026\text{V}$, $I_G=0$. DC trước (tụ hở) $\to$ AC sau (tụ thành dây, nguồn DC nối đất, tụ bypass bỏ $R$ song song).<br/>
          <b>(a) Mã màu 4 vạch:</b> Viết $R=ab\times 10^n$. Đen(0) Nâu(1,$\pm 1\%$) Đỏ(2,$\pm 2\%$) Cam(3) Vàng(4) Lục(5) Lam(6) Tím(7) Xám(8) Trắng(9); Kim ($\times 0{,}1,\pm 5\%$), Bạc ($\times 0{,}01,\pm 10\%$).<br/>
          <b>(b) Tên mạch:</b> KĐ đa tầng <b>ghép RC (ghép tụ)</b> (CS–CE / CS–CS / CE–CE) hoặc <b>Cascode</b> ($Q_2$ CB chồng lên $Q_1$ CE).<br/>
          <b>(c) Phân tích DC (tính riêng từng tầng):</b><br/>
          • <i>JFET tự phân cực:</i> (1) $I_G=0 \Rightarrow V_G=0, V_{GS}=-I_D R_S$ $\to$ (2) Thế vào Shockley $I_D=I_{DSS}\left(1-\frac{V_{GS}}{V_P}\right)^2$ $\to$ (3) Giải bậc 2 (Casio <code>SOLVE</code> theo SI, đoán <code>X=0.003</code>), <b>loại nghiệm $\gt I_{DSS}$</b> $\to$ (4) Tính $V_{GS}$, $V_{DS}=V_{DD}-I_D(R_D+R_S)$ $\to$ (5) Kiểm tra $V_{DS}\gt 0$ và $V_P \lt V_{GS} \le 0$.<br/>
          • <i>BJT phân áp:</i> (1) $V_{TH}=V_{CC}\frac{R_2}{R_1+R_2}$; $R_{TH}=R_1\parallel R_2$ $\to$ (2) $I_B=\frac{V_{TH}-V_{BE}}{R_{TH}+(\beta+1)R_E}$ $\to$ (3) $I_C=\beta I_B$; $I_E=(\beta+1)I_B$ $\to$ (4) $V_{CE}=V_{CC}-I_C R_C-I_E R_E$ ($\gt 0{,}2\text{V}$) $\to$ (5) <b>Ổn định nhiệt:</b> $S=\dfrac{(1+\beta)(1+R_{TH}/R_E)}{1+\beta+R_{TH}/R_E}$.<br/>
          • <b>Mạch 1.4 (Cascode — DC 5 bước):</b> (1) Bỏ qua $I_B$, tổng cầu $R_\Sigma=R_{B1}+R_{B2}+R_{B3}$ $\to$ (2) $V_{B1}=V_{CC}\frac{R_{B3}}{R_\Sigma}$; $V_{B2}=V_{CC}\frac{R_{B2}+R_{B3}}{R_\Sigma}$ $\to$ (3) $V_{E1}=V_{B1}-0{,}7$; $I_E=\frac{V_{E1}}{R_E}\approx I_{C1}\approx I_{C2}$ $\to$ (4) $V_{C2}=V_{CC}-I_C R_C$; $V_{E2}=V_{C1}=V_{B2}-0{,}7$ $\to$ (5) $V_{CE1}=V_{C1}-V_{E1}$; $V_{CE2}=V_{C2}-V_{E2}$ ($\gt 0{,}2\text{V}$).
          <div class="a4-fig-row">
            <div class="a4-fig" onclick="openCs2Zoom(this)" title="Bấm để phóng to">
              <svg viewBox="0 0 320 156" aria-label="KĐ 2 tầng ghép RC JFET + BJT">
                <!-- +VCC rail -->
                <text x="165" y="14" text-anchor="middle" class="hl">+VCC (+20V)</text>
                <line x1="88" y1="20" x2="262" y2="20" class="w"/>
                <!-- Stage 1: JFET -->
                <line x1="88" y1="20" x2="88" y2="28" class="w"/>
                <rect x="82" y="28" width="12" height="26" class="c"/>
                <text x="76" y="45" text-anchor="end">RD</text>
                <line x1="88" y1="54" x2="88" y2="76" class="w"/>
                <circle cx="88" cy="64" r="2.6" class="d"/>
                <!-- JFET symbol -->
                <circle cx="79" cy="88" r="15" class="w"/>
                <line x1="72" y1="77" x2="72" y2="99" class="w"/>
                <line x1="72" y1="78" x2="88" y2="78" class="w"/>
                <line x1="72" y1="98" x2="88" y2="98" class="w"/>
                <text x="95" y="80">D</text>
                <text x="95" y="102">S</text>
                <!-- Vi + RG -->
                <text x="16" y="92" text-anchor="middle" class="hl">Vi</text>
                <line x1="28" y1="88" x2="71" y2="88" class="a"/>
                <polygon points="71,88 63,84.5 63,91.5" class="d"/>
                <circle cx="44" cy="88" r="2.5" class="d"/>
                <line x1="44" y1="88" x2="44" y2="104" class="w"/>
                <rect x="38" y="104" width="12" height="26" class="c"/>
                <text x="33" y="121" text-anchor="end">RG</text>
                <line x1="44" y1="130" x2="44" y2="142" class="w"/>
                <!-- RS + CS -->
                <line x1="88" y1="98" x2="88" y2="104" class="w"/>
                <rect x="82" y="104" width="12" height="26" class="c"/>
                <text x="76" y="121" text-anchor="end">RS</text>
                <line x1="88" y1="130" x2="88" y2="142" class="w"/>
                <polyline points="88,101 118,101 118,116" class="w"/>
                <line x1="111" y1="116" x2="125" y2="116" class="w"/>
                <line x1="111" y1="122" x2="125" y2="122" class="w"/>
                <line x1="118" y1="122" x2="118" y2="142" class="w"/>
                <text x="128" y="123">CS</text>
                <!-- Coupling C -->
                <line x1="88" y1="64" x2="132" y2="64" class="a"/>
                <line x1="132" y1="55" x2="132" y2="73" class="w"/>
                <line x1="138" y1="55" x2="138" y2="73" class="w"/>
                <text x="135" y="50" text-anchor="middle" class="hl">Cg</text>
                <polyline points="138,64 176,64 176,88 238,88" class="a"/>
                <!-- Stage 2: BJT R1, R2 -->
                <line x1="176" y1="20" x2="176" y2="28" class="w"/>
                <rect x="170" y="28" width="12" height="26" class="c"/>
                <text x="164" y="45" text-anchor="end">R1</text>
                <line x1="176" y1="54" x2="176" y2="104" class="w"/>
                <circle cx="176" cy="88" r="2.6" class="d"/>
                <rect x="170" y="104" width="12" height="26" class="c"/>
                <text x="164" y="121" text-anchor="end">R2</text>
                <line x1="176" y1="130" x2="176" y2="142" class="w"/>
                <!-- BJT RC, Q2, RE, CE -->
                <line x1="262" y1="20" x2="262" y2="28" class="w"/>
                <rect x="256" y="28" width="12" height="26" class="c"/>
                <text x="274" y="45">RC</text>
                <line x1="262" y1="54" x2="262" y2="76" class="w"/>
                <circle cx="262" cy="64" r="2.6" class="d"/>
                <line x1="262" y1="64" x2="298" y2="64" class="a"/>
                <text x="307" y="68" text-anchor="middle" class="hl">Vo</text>
                <!-- BJT symbol -->
                <circle cx="252" cy="88" r="15" class="w"/>
                <line x1="244" y1="77" x2="244" y2="99" class="w"/>
                <line x1="244" y1="83" x2="262" y2="75" class="w"/>
                <line x1="244" y1="93" x2="262" y2="101" class="w"/>
                <polygon points="261,100 253,99 256,94.5" class="d"/>
                <line x1="262" y1="101" x2="262" y2="104" class="w"/>
                <rect x="256" y="104" width="12" height="26" class="c"/>
                <text x="250" y="121" text-anchor="end">RE</text>
                <line x1="262" y1="130" x2="262" y2="142" class="w"/>
                <polyline points="262,102 292,102 292,116" class="w"/>
                <line x1="285" y1="116" x2="299" y2="116" class="w"/>
                <line x1="285" y1="122" x2="299" y2="122" class="w"/>
                <line x1="292" y1="122" x2="292" y2="142" class="w"/>
                <text x="303" y="123">CE</text>
                <!-- Ground rail -->
                <line x1="34" y1="142" x2="302" y2="142" class="w"/>
                <line x1="158" y1="147" x2="178" y2="147" class="w"/>
                <line x1="163" y1="151" x2="173" y2="151" class="w"/>
              </svg>
              <div class="a4-fig-cap">🔍 Hình 1: KĐ 2 tầng ghép RC (JFET CS → BJT CE) — bấm để phóng to</div>
            </div>
            <div class="a4-fig" onclick="openCs2Zoom(this)" title="Bấm để phóng to">
              <svg viewBox="0 0 280 156" aria-label="Mạch Cascode CE-CB">
                <text x="148" y="14" text-anchor="middle" class="hl">+VCC (18V)</text>
                <line x1="98" y1="20" x2="206" y2="20" class="w"/>
                <!-- RB1, RB2, RB3 -->
                <line x1="98" y1="20" x2="98" y2="26" class="w"/>
                <rect x="92" y="26" width="12" height="22" class="c"/>
                <text x="86" y="41" text-anchor="end">RB1</text>
                <line x1="98" y1="48" x2="98" y2="66" class="w"/>
                <circle cx="98" cy="57" r="2.6" class="d"/>
                <!-- C1 nối đất cực B2 -->
                <line x1="34" y1="57" x2="188" y2="57" class="a"/>
                <line x1="56" y1="49" x2="56" y2="65" class="w"/>
                <line x1="50" y1="49" x2="50" y2="65" class="w"/>
                <text x="53" y="44" text-anchor="middle" class="hl">C1</text>
                <line x1="34" y1="57" x2="34" y2="71" class="w"/>
                <line x1="25" y1="71" x2="43" y2="71" class="w"/>
                <line x1="28.5" y1="75" x2="39.5" y2="75" class="w"/>
                <!-- RB2 -->
                <rect x="92" y="66" width="12" height="22" class="c"/>
                <text x="86" y="81" text-anchor="end">RB2</text>
                <line x1="98" y1="88" x2="98" y2="108" class="w"/>
                <circle cx="98" cy="98" r="2.6" class="d"/>
                <!-- Vi vào B1 -->
                <text x="20" y="102" text-anchor="middle" class="hl">Vi</text>
                <line x1="32" y1="98" x2="188" y2="98" class="a"/>
                <!-- RB3 -->
                <rect x="92" y="108" width="12" height="22" class="c"/>
                <text x="86" y="123" text-anchor="end">RB3</text>
                <line x1="98" y1="130" x2="98" y2="142" class="w"/>
                <!-- RC, Q2, Q1, RE -->
                <line x1="206" y1="20" x2="206" y2="24" class="w"/>
                <rect x="200" y="24" width="12" height="19" class="c"/>
                <text x="218" y="38">RC</text>
                <line x1="206" y1="43" x2="206" y2="48" class="w"/>
                <circle cx="206" cy="45" r="2.5" class="d"/>
                <line x1="206" y1="45" x2="246" y2="45" class="a"/>
                <text x="260" y="49" text-anchor="middle" class="hl">Vo</text>
                <!-- Q2 (CB) -->
                <circle cx="196" cy="57" r="13" class="w"/>
                <line x1="189" y1="49" x2="189" y2="65" class="w"/>
                <line x1="189" y1="53" x2="206" y2="47" class="w"/>
                <line x1="189" y1="61" x2="206" y2="67" class="w"/>
                <polygon points="205,66 198,65.5 201,61.5" class="d"/>
                <text x="216" y="61" class="hl">Q2 (CB)</text>
                <line x1="206" y1="67" x2="206" y2="88" class="w"/>
                <!-- Q1 (CE) -->
                <circle cx="196" cy="98" r="13" class="w"/>
                <line x1="189" y1="90" x2="189" y2="106" class="w"/>
                <line x1="189" y1="94" x2="206" y2="88" class="w"/>
                <line x1="189" y1="102" x2="206" y2="108" class="w"/>
                <polygon points="205,107 198,106.5 201,102.5" class="d"/>
                <text x="216" y="102" class="hl">Q1 (CE)</text>
                <!-- RE -->
                <line x1="206" y1="108" x2="206" y2="112" class="w"/>
                <rect x="200" y="112" width="12" height="20" class="c"/>
                <text x="218" y="126">RE</text>
                <line x1="206" y1="132" x2="206" y2="142" class="w"/>
                <!-- Ground rail -->
                <line x1="84" y1="142" x2="220" y2="142" class="w"/>
                <line x1="142" y1="147" x2="162" y2="147" class="w"/>
                <line x1="147" y1="151" x2="157" y2="151" class="w"/>
              </svg>
              <div class="a4-fig-cap">🔍 Hình 2: Mạch Cascode (C1 nối đất B2 ⇒ Zin = RB2 ∥ RB3 ∥ βre)</div>
            </div>
          </div>
        `
      }
    ],
    col2: [
      {
        id: "cs2_2", title: "CÂU 1 · (d)→(e): Vẽ AC & Tính Av, Vo, Zin, Zout (SI)",
        html: R`
          <b>(d) Vẽ mạch AC tương đương:</b> (1) Tụ ghép, $C_S, C_E$ thành dây dẫn; $+V_{CC}/+V_{DD}$ nối đất $\to$ (2) $R_S, R_E$ bị bypass nên loại $\to$ (3) JFET: $R_G$ xuống đất, $g_m v_{gs}\parallel R_D$ $\to$ (4) Nối tầng: $R_D\parallel R_1\parallel R_2\parallel r_\pi$ $\to$ (5) BJT: $r_\pi$ (B–E), $\beta i_b\parallel R_C$, lấy $V_o$ trên $R_C$.<br/>
          <b>(e) Tính AC (8 bước theo SI: $A, \Omega, V, S$):</b><br/>
          &nbsp;&nbsp;(1) $g_m=\dfrac{2I_{DSS}}{|V_P|}\left(1-\dfrac{V_{GS}}{V_P}\right)$; &nbsp; (2) $r_e=\dfrac{0{,}026}{I_E}$; $r_\pi=\beta r_e$.<br/>
          &nbsp;&nbsp;(3) $Z_{in2}=R_{TH}\parallel r_\pi=\dfrac{R_{TH}\cdot r_\pi}{R_{TH}+r_\pi}$ (nếu tầng 2 là JFET: $Z_{in2}=R_G$).<br/>
          &nbsp;&nbsp;(4) $A_{v1}=-g_m(R_D\parallel Z_{in2})$ (nếu tầng 1 là BJT: $A_{v1}=-\dfrac{R_C\parallel Z_{in2}}{r_e}$).<br/>
          &nbsp;&nbsp;(5) $A_{v2}=-\dfrac{R_C}{r_e}$ (nếu tầng 2 là JFET: $A_{v2}=-g_m R_D$).<br/>
          &nbsp;&nbsp;(6) $\mathbf{A_v=A_{v1}\cdot A_{v2}}$; &nbsp; (7) $\mathbf{V_o=A_v\cdot V_i}$; &nbsp; (8) $Z_{in}=$ tầng đầu, $Z_{out}=$ tầng cuối.<br/>
          • <b>Mạch 1.2 (JFET→JFET):</b> 2 tầng giống nhau (không hỏi $S$); $Z_{in2}=R_G \Rightarrow R_D\parallel R_G\approx R_D$; $A_{v1}\approx A_{v2}=-g_m R_D$; $Z_{in}=R_G, Z_{out}=R_D$.<br/>
          • <b>Mạch 1.3 (BJT→BJT):</b> 2 tầng giống nhau (+ $S$); $Z_{in1}=Z_{in2}=R_{TH}\parallel r_\pi$; $A_{v1}=-\frac{R_C\parallel Z_{in2}}{r_e}$, $A_{v2}=-\frac{R_C}{r_e}$, $Z_{out}=R_C$ (dùng $V_i$ theo hình để $V_o$ không vượt nguồn).<br/>
          • <b>Mạch 1.4 (Cascode — AC 5 bước):</b> (1) $C_1$ nối đất $B_2 \Rightarrow R_{B1}$ không vào $Z_{in}$; $C_E$ loại $R_E$ $\to$ (2) $r_e=\frac{0{,}026}{I_E}$, $r_\pi=\beta r_e$ $\to$ (3) $A_{v1}\approx -1$ (tải $Q_1$ là $r_e$ của $Q_2$); $A_{v2}\approx +\frac{R_C}{r_e}$ $\to$ (4) $A_v\approx -\frac{R_C}{r_e}$, $V_o=A_v V_i$ $\to$ (5) $Z_{in}=R_{B2}\parallel R_{B3}\parallel r_\pi$; $Z_{out}=R_C$.
          <div class="a4-fig-row">
            <div class="a4-fig" onclick="openCs2Zoom(this)" title="Bấm để phóng to">
              <svg viewBox="0 0 340 110" aria-label="Sơ đồ tương đương AC tín hiệu nhỏ 2 tầng">
                <!-- Input Vi + RG -->
                <text x="16" y="34" text-anchor="middle" class="hl">Vi</text>
                <line x1="28" y1="30" x2="62" y2="30" class="a"/>
                <circle cx="48" cy="30" r="2.5" class="d"/>
                <line x1="48" y1="30" x2="48" y2="42" class="w"/>
                <rect x="42" y="42" width="12" height="32" class="c"/>
                <line x1="48" y1="74" x2="48" y2="90" class="w"/>
                <text x="37" y="62" text-anchor="end">RG</text>
                <!-- Stage 1 controlled current source gm*vgs -->
                <circle cx="92" cy="58" r="14" class="c"/>
                <line x1="92" y1="48" x2="92" y2="67" class="w"/>
                <polygon points="92,69 88,62 96,62" class="d"/>
                <text x="92" y="18" text-anchor="middle" class="hl">gm·vgs</text>
                <line x1="92" y1="30" x2="92" y2="44" class="w"/>
                <line x1="92" y1="72" x2="92" y2="90" class="w"/>
                <!-- Coupling bus RD || Rth || r_pi -->
                <line x1="92" y1="30" x2="216" y2="30" class="a"/>
                <!-- RD -->
                <line x1="132" y1="30" x2="132" y2="42" class="w"/>
                <rect x="126" y="42" width="12" height="32" class="c"/>
                <line x1="132" y1="74" x2="132" y2="90" class="w"/>
                <text x="142" y="62">RD</text>
                <!-- Rth -->
                <line x1="174" y1="30" x2="174" y2="42" class="w"/>
                <rect x="168" y="42" width="12" height="32" class="c"/>
                <line x1="174" y1="74" x2="174" y2="90" class="w"/>
                <text x="184" y="62">Rth</text>
                <!-- r_pi -->
                <line x1="216" y1="30" x2="216" y2="42" class="w"/>
                <rect x="210" y="42" width="12" height="32" class="c"/>
                <line x1="216" y1="74" x2="216" y2="90" class="w"/>
                <text x="226" y="62" class="hl">rπ</text>
                <!-- Stage 2 controlled current source beta*ib -->
                <circle cx="264" cy="58" r="14" class="c"/>
                <line x1="264" y1="48" x2="264" y2="67" class="w"/>
                <polygon points="264,69 260,62 268,62" class="d"/>
                <text x="264" y="18" text-anchor="middle" class="hl">β·ib</text>
                <line x1="264" y1="30" x2="264" y2="44" class="w"/>
                <line x1="264" y1="72" x2="264" y2="90" class="w"/>
                <!-- Output RC + Vo -->
                <line x1="264" y1="30" x2="322" y2="30" class="a"/>
                <line x1="298" y1="30" x2="298" y2="42" class="w"/>
                <rect x="292" y="42" width="12" height="32" class="c"/>
                <line x1="298" y1="74" x2="298" y2="90" class="w"/>
                <text x="308" y="62">RC</text>
                <text x="330" y="34" text-anchor="middle" class="hl">Vo</text>
                <!-- Ground rail -->
                <line x1="36" y1="90" x2="314" y2="90" class="w"/>
                <line x1="164" y1="96" x2="184" y2="96" class="w"/>
                <line x1="169" y1="101" x2="179" y2="101" class="w"/>
              </svg>
              <div class="a4-fig-cap">🔍 Hình 3a: AC tương đương ghép RC (JFET–BJT)</div>
            </div>
            <div class="a4-fig" onclick="openCs2Zoom(this)" title="Bấm để phóng to">
              <svg viewBox="0 0 340 110" aria-label="Sơ đồ tương đương AC mạch Cascode 1.4">
                <!-- Input Vi -> RB2 || RB3 || r_pi -->
                <text x="14" y="34" text-anchor="middle" class="hl">Vi</text>
                <line x1="25" y1="30" x2="122" y2="30" class="a"/>
                <line x1="48" y1="30" x2="48" y2="42" class="w"/>
                <rect x="42" y="42" width="12" height="32" class="c"/>
                <line x1="48" y1="74" x2="48" y2="90" class="w"/>
                <text x="38" y="62" text-anchor="end">RB2</text>
                <line x1="84" y1="30" x2="84" y2="42" class="w"/>
                <rect x="78" y="42" width="12" height="32" class="c"/>
                <line x1="84" y1="74" x2="84" y2="90" class="w"/>
                <text x="74" y="62" text-anchor="end">RB3</text>
                <line x1="122" y1="30" x2="122" y2="42" class="w"/>
                <rect x="116" y="42" width="12" height="32" class="c"/>
                <line x1="122" y1="74" x2="122" y2="90" class="w"/>
                <text x="132" y="62" class="hl">rπ1</text>
                <!-- Q1 output: beta*ib1 into re2 (CB input) -->
                <circle cx="176" cy="58" r="14" class="c"/>
                <line x1="176" y1="48" x2="176" y2="67" class="w"/>
                <polygon points="176,69 172,62 180,62" class="d"/>
                <text x="176" y="18" text-anchor="middle" class="hl">β·ib1</text>
                <line x1="176" y1="30" x2="176" y2="44" class="w"/>
                <line x1="176" y1="72" x2="176" y2="90" class="w"/>
                <line x1="176" y1="30" x2="218" y2="30" class="a"/>
                <line x1="218" y1="30" x2="218" y2="42" class="w"/>
                <rect x="212" y="42" width="12" height="32" class="c"/>
                <line x1="218" y1="74" x2="218" y2="90" class="w"/>
                <text x="228" y="62" class="hl">re2</text>
                <!-- Q2 output: alpha*ie2 || RC -> Vo -->
                <circle cx="268" cy="58" r="14" class="c"/>
                <line x1="268" y1="48" x2="268" y2="67" class="w"/>
                <polygon points="268,69 264,62 272,62" class="d"/>
                <text x="268" y="18" text-anchor="middle" class="hl">ic2≈ic1</text>
                <line x1="268" y1="30" x2="268" y2="44" class="w"/>
                <line x1="268" y1="72" x2="268" y2="90" class="w"/>
                <line x1="268" y1="30" x2="322" y2="30" class="a"/>
                <line x1="302" y1="30" x2="302" y2="42" class="w"/>
                <rect x="296" y="42" width="12" height="32" class="c"/>
                <line x1="302" y1="74" x2="302" y2="90" class="w"/>
                <text x="312" y="62">RC</text>
                <text x="331" y="34" text-anchor="middle" class="hl">Vo</text>
                <!-- GND rail -->
                <line x1="38" y1="90" x2="316" y2="90" class="w"/>
                <line x1="166" y1="96" x2="186" y2="96" class="w"/>
                <line x1="171" y1="101" x2="181" y2="101" class="w"/>
              </svg>
              <div class="a4-fig-cap">🔍 Hình 3b: AC tương đương Mạch 1.4 Cascode (Av1 ≈ −1, Av2 ≈ RC/re)</div>
            </div>
          </div>
        `
      },
      {
        id: "cs2_3", title: "CÂU 2 · OP-AMP (Trình bày tự luận bằng KCL tại nút −)",
        html: R`
          <b>Mở bài chuẩn:</b> KĐTT lý tưởng có hồi tiếp âm $\Rightarrow I_+=I_-=0$ và $U_-=U_+$. Viết KCL tại nút $(-)$, <b>không viết tại ngõ ra</b>.<br/>
          • <b>Mạch 1 (3 tầng):</b> KCL tầng 1: $\frac{-V_1}{R_1}+\frac{V_{o1}-V_1}{R_{f1}}=0 \Rightarrow A_{v1}=1+\frac{R_{f1}}{R_1}$; tầng 2, 3 (đảo): $A_{v2}=-\frac{R_{f2}}{R_2}$, $A_{v3}=-\frac{R_{f3}}{R_3} \Rightarrow V_o=A_{v1}A_{v2}A_{v3}V_1$.<br/>
          • <b>Mạch 2 (IC1 lặp, IC2 &amp; IC3 cộng đảo):</b> $U_{ra1}=U_2$; KCL IC2: $\frac{U_1}{R_1}+\frac{U_2}{R_2}+\frac{U_{ra2}}{R_3}=0 \Rightarrow U_{ra2}=-R_3(\frac{U_1}{R_1}+\frac{U_2}{R_2})$; KCL IC3: $U_{ra}=-R_6(\frac{U_{ra2}}{R_4}+\frac{U_{ra1}}{R_5})$.<br/>
          • <b>Mạch 3 (Chia nhánh đất ảo):</b> $U_{1o}=-\frac{R_2}{R_1}U_v$; KCL nút $V_x$: $\frac{V_x-U_{1o}}{R_3}+\frac{V_x}{R_4}=0 \Rightarrow V_x=U_{1o}\frac{R_4}{R_3+R_4}$; $U_{ra1}=-\frac{R_5}{R_4}V_x$; $U_{ra2}=(1+\frac{R_6}{R_7})V_x$.<br/>
          • <b>Mạch 4 (IC1 không đảo qua $R_2,R_3$ → IC2 cộng đảo):</b> $I_{+1}=0 \Rightarrow U_{-1}=U_1$; KCL nút $(-)$ IC1: $\frac{-U_1}{R_3}+\frac{U_{ra1}-U_1}{R_2}=0 \Rightarrow U_{ra1}=(1+\frac{R_2}{R_3})U_1$; KCL IC2: $U_{ra}=-R_6(\frac{U_{ra1}}{R_4}+\frac{U_2}{R_5})$.
          <div class="a4-fig-row single">
            <div class="a4-fig" onclick="openCs2Zoom(this)" title="Bấm để phóng to">
              <svg viewBox="0 0 330 124" aria-label="Op-Amp chia nhánh cầu phân áp vào đất ảo">
                <!-- Input U1 + R3 -->
                <text x="16" y="56" text-anchor="middle" class="hl">U1</text>
                <line x1="28" y1="52" x2="44" y2="52" class="w"/>
                <rect x="44" y="46" width="30" height="12" class="c"/>
                <text x="59" y="41" text-anchor="middle" class="hl">R3</text>
                <line x1="74" y1="52" x2="104" y2="52" class="a"/>
                <circle cx="96" cy="52" r="3" class="d"/>
                <text x="96" y="42" text-anchor="middle" class="hl">Ux</text>
                <!-- Upper branch -> R4 -> IC2 (-) -->
                <polyline points="96,52 96,32 122,32" class="w"/>
                <rect x="122" y="26" width="30" height="12" class="c"/>
                <text x="137" y="21" text-anchor="middle" class="hl">R4</text>
                <line x1="152" y1="32" x2="188" y2="32" class="w"/>
                <!-- IC2 -->
                <polygon points="188,20 188,58 228,39" class="c"/>
                <text x="193" y="35">−</text><text x="193" y="51">+</text>
                <!-- R5 feedback -->
                <circle cx="174" cy="32" r="2.5" class="d"/>
                <polyline points="174,32 174,10 242,10 242,39" class="a"/>
                <rect x="196" y="5" width="26" height="10" class="c"/>
                <text x="209" y="13" text-anchor="middle" style="font-size:9px">R5</text>
                <line x1="228" y1="39" x2="274" y2="39" class="w"/>
                <circle cx="242" cy="39" r="2.5" class="d"/>
                <text x="294" y="43" text-anchor="middle" class="hl">Ura1</text>
                <!-- IC2 (+) to GND -->
                <polyline points="188,48 174,48 174,59" class="w"/>
                <line x1="166" y1="59" x2="182" y2="59" class="w"/>
                <line x1="169" y1="63" x2="179" y2="63" class="w"/>
                <!-- Lower branch -> IC3 (+) -->
                <polyline points="96,52 96,86 188,86" class="a"/>
                <polygon points="188,72 188,110 228,91" class="c"/>
                <text x="193" y="88">+</text><text x="193" y="104">−</text>
                <line x1="228" y1="91" x2="274" y2="91" class="w"/>
                <text x="294" y="95" text-anchor="middle" class="hl">Ura2</text>
                <!-- Note -->
                <text x="108" y="114" text-anchor="middle" class="hl">Ux = U1 · R4 / (R3 + R4)</text>
              </svg>
              <div class="a4-fig-cap">🔍 Hình 4: Mạch chia nhánh Op-Amp (Mạch 2.3) — R3, R4 tạo cầu phân áp vào đất ảo IC2</div>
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
            <div class="a4-fig" onclick="openCs2Zoom(this)" title="Bấm để phóng to">
              <svg viewBox="0 0 300 148" aria-label="Cầu Wien có Diode D1 D2">
                <!-- Op-Amp -->
                <polygon points="116,52 116,100 166,76" class="c"/>
                <text x="122" y="70">−</text><text x="122" y="92">+</text>
                <!-- Negative feedback RN + D1, D2 -->
                <polyline points="116,64 88,64 88,22 194,22 194,76" class="w"/>
                <rect x="124" y="16" width="36" height="12" class="c"/>
                <text x="142" y="12" text-anchor="middle">RN</text>
                <!-- D1, D2 parallel anti-parallel -->
                <polyline points="112,22 112,38 172,38 172,22" class="a"/>
                <text x="142" y="48" text-anchor="middle" class="hl">D1 ⇄ D2</text>
                <!-- R1 to GND -->
                <circle cx="88" cy="64" r="2.6" class="d"/>
                <polyline points="88,64 48,64 48,78" class="w"/>
                <rect x="42" y="78" width="12" height="28" class="c"/>
                <text x="36" y="96" text-anchor="end">R1</text>
                <line x1="48" y1="106" x2="48" y2="132" class="w"/>
                <!-- Output -->
                <line x1="166" y1="76" x2="262" y2="76" class="w"/>
                <circle cx="194" cy="76" r="2.6" class="d"/>
                <circle cx="242" cy="76" r="2.6" class="d"/>
                <text x="278" y="80" text-anchor="middle" class="hl">Ura</text>
                <!-- Positive feedback: series R-C -->
                <polyline points="242,76 242,114 210,114" class="a"/>
                <rect x="176" y="108" width="34" height="12" class="c"/>
                <text x="193" y="104" text-anchor="middle" class="hl">R</text>
                <line x1="176" y1="114" x2="156" y2="114" class="a"/>
                <line x1="156" y1="106" x2="156" y2="122" class="w"/>
                <line x1="149" y1="106" x2="149" y2="122" class="w"/>
                <text x="152" y="102" text-anchor="middle" class="hl">C</text>
                <polyline points="149,114 96,114 96,88 116,88" class="a"/>
                <circle cx="96" cy="114" r="2.6" class="d"/>
                <!-- Shunt R || C -->
                <line x1="96" y1="114" x2="96" y2="132" class="w"/>
                <text x="88" y="128" text-anchor="end" class="hl">R ∥ C</text>
                <!-- GND rail -->
                <line x1="36" y1="132" x2="112" y2="132" class="w"/>
                <line x1="66" y1="137" x2="84" y2="137" class="w"/>
                <line x1="71" y1="141" x2="79" y2="141" class="w"/>
              </svg>
              <div class="a4-fig-cap">🔍 Hình 5: Cầu Wien có Diode D1, D2 song song ngược RN (ổn định biên độ)</div>
            </div>
            <div class="a4-fig" onclick="openCs2Zoom(this)" title="Bấm để phóng to">
              <svg viewBox="0 0 300 144" aria-label="Di pha RC 3 khâu dùng FET">
                <text x="242" y="14" text-anchor="middle" class="hl">+E</text>
                <line x1="242" y1="18" x2="242" y2="24" class="w"/>
                <rect x="236" y="24" width="12" height="24" class="c"/>
                <text x="254" y="40">RD</text>
                <line x1="242" y1="48" x2="242" y2="76" class="w"/>
                <circle cx="242" cy="58" r="2.6" class="d"/>
                <!-- 3 RC stages: C-C-C series -->
                <line x1="242" y1="58" x2="188" y2="58" class="a"/>
                <line x1="188" y1="50" x2="188" y2="66" class="w"/><line x1="182" y1="50" x2="182" y2="66" class="w"/>
                <text x="185" y="45" text-anchor="middle" class="hl">C</text>
                <line x1="182" y1="58" x2="136" y2="58" class="a"/>
                <line x1="136" y1="50" x2="136" y2="66" class="w"/><line x1="130" y1="50" x2="130" y2="66" class="w"/>
                <text x="133" y="45" text-anchor="middle" class="hl">C</text>
                <line x1="130" y1="58" x2="84" y2="58" class="a"/>
                <line x1="84" y1="50" x2="84" y2="66" class="w"/><line x1="78" y1="50" x2="78" y2="66" class="w"/>
                <text x="81" y="45" text-anchor="middle" class="hl">C</text>
                <!-- Feedback to Gate -->
                <polyline points="78,58 34,58 34,88 220,88" class="a"/>
                <polygon points="220,88 212,84.5 212,91.5" class="d"/>
                <!-- 3 shunt R to GND -->
                <circle cx="158" cy="58" r="2.4" class="d"/>
                <line x1="158" y1="58" x2="158" y2="96" class="w"/>
                <rect x="153" y="96" width="10" height="24" class="c"/>
                <line x1="158" y1="120" x2="158" y2="130" class="w"/>
                <text x="167" y="112">R</text>
                <circle cx="106" cy="58" r="2.4" class="d"/>
                <line x1="106" y1="58" x2="106" y2="96" class="w"/>
                <rect x="101" y="96" width="10" height="24" class="c"/>
                <line x1="106" y1="120" x2="106" y2="130" class="w"/>
                <text x="115" y="112">R</text>
                <circle cx="56" cy="58" r="2.4" class="d"/>
                <line x1="56" y1="58" x2="56" y2="96" class="w"/>
                <rect x="51" y="96" width="10" height="24" class="c"/>
                <line x1="56" y1="120" x2="56" y2="130" class="w"/>
                <text x="65" y="112">R</text>
                <!-- FET -->
                <circle cx="232" cy="88" r="14" class="w"/>
                <line x1="225" y1="77" x2="225" y2="99" class="w"/>
                <line x1="225" y1="78" x2="242" y2="78" class="w"/>
                <line x1="225" y1="98" x2="242" y2="98" class="w"/>
                <!-- RS -->
                <line x1="242" y1="98" x2="242" y2="104" class="w"/>
                <rect x="236" y="104" width="12" height="20" class="c"/>
                <text x="254" y="118">RS</text>
                <line x1="242" y1="124" x2="242" y2="130" class="w"/>
                <!-- GND rail -->
                <line x1="46" y1="130" x2="256" y2="130" class="w"/>
                <line x1="142" y1="135" x2="162" y2="135" class="w"/>
                <line x1="147" y1="139" x2="157" y2="139" class="w"/>
              </svg>
              <div class="a4-fig-cap">🔍 Hình 6: Di pha RC 3 khâu dùng FET (f0 = 1/2πRC√6, gm·RD∥rds ≥ 29)</div>
            </div>
            <div class="a4-fig" onclick="openCs2Zoom(this)" title="Bấm để phóng to">
              <svg viewBox="0 0 300 128" aria-label="Dao động 3 điểm điện cảm Hartley">
                <!-- Left BJT amplifier stage -->
                <text x="86" y="13" text-anchor="middle" class="hl">+E</text>
                <line x1="48" y1="17" x2="112" y2="17" class="w"/>
                <line x1="48" y1="17" x2="48" y2="23" class="w"/>
                <rect x="43" y="23" width="10" height="20" class="c"/><text x="38" y="36" text-anchor="end">R1</text>
                <line x1="48" y1="43" x2="48" y2="80" class="w"/><circle cx="48" cy="64" r="2.5" class="d"/>
                <rect x="43" y="80" width="10" height="20" class="c"/><text x="38" y="94" text-anchor="end">R2</text>
                <line x1="48" y1="100" x2="48" y2="112" class="w"/>
                <!-- RC, BJT, RE -->
                <line x1="112" y1="17" x2="112" y2="23" class="w"/>
                <rect x="107" y="23" width="10" height="20" class="c"/><text x="122" y="36">RC</text>
                <line x1="112" y1="43" x2="112" y2="54" class="w"/><circle cx="112" cy="48" r="2.5" class="d"/>
                <line x1="48" y1="64" x2="96" y2="64" class="w"/>
                <circle cx="104" cy="64" r="13" class="w"/>
                <line x1="98" y1="56" x2="98" y2="72" class="w"/>
                <line x1="98" y1="60" x2="112" y2="54" class="w"/>
                <line x1="98" y1="68" x2="112" y2="74" class="w"/>
                <polygon points="111,73 105,72.5 107.5,69" class="d"/>
                <line x1="112" y1="74" x2="112" y2="80" class="w"/>
                <rect x="107" y="80" width="10" height="20" class="c"/><text x="122" y="94">RE</text>
                <line x1="112" y1="100" x2="112" y2="112" class="w"/>
                <!-- Feedback tank circuit (L1, L2, C) -->
                <line x1="112" y1="48" x2="206" y2="48" class="a"/>
                <text x="160" y="43" text-anchor="middle" class="hl">C2 (C → L1)</text>
                <!-- L1 coil -->
                <path d="M206,48 C216,48 216,56 206,56 C216,56 216,64 206,64 C216,64 216,72 206,72" class="a"/>
                <text x="195" y="64" text-anchor="end" class="hl">L1</text>
                <!-- Center tap to GND (E) -->
                <circle cx="206" cy="76" r="2.5" class="d"/>
                <line x1="206" y1="72" x2="206" y2="80" class="w"/>
                <polyline points="206,76 184,76 184,112" class="w"/>
                <!-- L2 coil -->
                <path d="M206,80 C216,80 216,88 206,88 C216,88 216,96 206,96 C216,96 216,104 206,104" class="a"/>
                <text x="195" y="96" text-anchor="end" class="hl">L2</text>
                <!-- Tank capacitor C parallel with L1+L2 -->
                <line x1="206" y1="48" x2="256" y2="48" class="a"/>
                <line x1="256" y1="48" x2="256" y2="72" class="a"/>
                <line x1="246" y1="72" x2="266" y2="72" class="w"/>
                <line x1="246" y1="78" x2="266" y2="78" class="w"/>
                <line x1="256" y1="78" x2="256" y2="104" class="a"/>
                <text x="272" y="79" class="hl">C</text>
                <!-- Feedback from bottom of L2 back to B -->
                <polyline points="256,104 206,104 206,120 22,120 22,64 48,64" class="a"/>
                <!-- GND rail -->
                <line x1="38" y1="112" x2="194" y2="112" class="w"/>
                <line x1="106" y1="116" x2="122" y2="116" class="w"/>
              </svg>
              <div class="a4-fig-cap">🔍 Hình 7: Dao động 3 điểm điện cảm Hartley (L = L1 + L2, f0 = 1/2π√LC)</div>
            </div>
          </div>
        `
      }
    ],
    col2: [
      {
        id: "cs2_5", title: "CÂU 4 · DAC, ADC & LẤY MẪU (Theo đúng thứ tự bước)",
        html: R`
          • <b>4.1 DAC trọng số ($R,2R,4R,8R$):</b> (1) $1U_{\text{LSB}}=\frac{R_N}{R}\cdot\frac{U_{ch}}{2^{N-1}}$ $\to$ (2) $U_A=-D_{(10)}\cdot U_{\text{LSB}}$ (dấu âm do mạch đảo) $\to$ (3) Toàn thang: $U_{FS}=(2^N-1)U_{\text{LSB}}$.<br/>
          • <b>4.2 DAC 8-bit DA806:</b> (1) $I_{\text{ref}}=\frac{U_{\text{REF}}}{R_{14}}$ $\to$ (2) $1U_{\text{LSB}}=\frac{I_{\text{ref}}R_N}{256}$ ($R_N=R_{14}\Rightarrow\frac{U_{\text{REF}}}{256}$) $\to$ (3) $U_{FS}=255\,U_{\text{LSB}}$.<br/>
          • <b>4.3 ADC tiệm cận ($N$ bit):</b> (1) $\Delta U=\frac{U_{A\max}}{2^N-1}$ $\to$ (2) Thử từng bit từ <b>MSB → LSB</b> (trọng số $8\Delta U, 4\Delta U, 2\Delta U, \Delta U$), <b>giữ bit nếu tổng chưa vượt $U_A$</b>, vượt thì bỏ ($0$).<br/>
          • <b>4.4 Lấy mẫu:</b> (1) $f_{s\min}=2f_{\max}$ $\to$ (2) Lớn hơn $p\% \Rightarrow f_s=(1+p)f_{s\min}$; $T_s=\frac{1}{f_s}$ $\to$ (3) Độ rộng mỗi bit: $T_b=\frac{T_s}{N}$.
          <div class="a4-fig-row">
            <div class="a4-fig" onclick="openCs2Zoom(this)" title="Bấm để phóng to">
              <svg viewBox="0 0 300 132" aria-label="DAC trọng số 4 bit">
                <!-- 4 bit inputs -->
                <text x="2" y="28" text-anchor="start" class="hl">b1 (MSB)</text>
                <text x="16" y="56" text-anchor="start" class="hl">b2</text>
                <text x="16" y="84" text-anchor="start" class="hl">b3</text>
                <text x="2" y="112" text-anchor="start" class="hl">b4 (LSB)</text>
                <!-- 4 weighted resistors -->
                <line x1="48" y1="24" x2="62" y2="24" class="w"/><rect x="62" y="18" width="42" height="12" class="c"/><text x="83" y="14" text-anchor="middle">R (20k)</text><line x1="104" y1="24" x2="136" y2="24" class="w"/>
                <line x1="48" y1="52" x2="62" y2="52" class="w"/><rect x="62" y="46" width="42" height="12" class="c"/><text x="83" y="42" text-anchor="middle">2R (40k)</text><line x1="104" y1="52" x2="136" y2="52" class="w"/>
                <line x1="48" y1="80" x2="62" y2="80" class="w"/><rect x="62" y="74" width="42" height="12" class="c"/><text x="83" y="70" text-anchor="middle">4R (80k)</text><line x1="104" y1="80" x2="136" y2="80" class="w"/>
                <line x1="48" y1="108" x2="62" y2="108" class="w"/><rect x="62" y="102" width="42" height="12" class="c"/><text x="83" y="98" text-anchor="middle">8R (160k)</text><line x1="104" y1="108" x2="136" y2="108" class="w"/>
                <!-- Summing bus -->
                <line x1="136" y1="24" x2="136" y2="108" class="a"/>
                <circle cx="136" cy="66" r="2.8" class="d"/>
                <line x1="136" y1="66" x2="178" y2="66" class="a"/>
                <!-- Op-Amp -->
                <polygon points="178,48 178,104 232,76" class="c"/>
                <text x="184" y="69">−</text><text x="184" y="93">+</text>
                <!-- Feedback RN -->
                <circle cx="160" cy="66" r="2.6" class="d"/>
                <polyline points="160,66 160,22 252,22 252,76" class="a"/>
                <rect x="190" y="16" width="36" height="12" class="c"/>
                <text x="208" y="12" text-anchor="middle" class="hl">RN</text>
                <!-- (+) to GND -->
                <polyline points="178,90 160,90 160,114" class="w"/>
                <line x1="150" y1="114" x2="170" y2="114" class="w"/>
                <line x1="154" y1="118" x2="166" y2="118" class="w"/>
                <!-- Output UA -->
                <line x1="232" y1="76" x2="270" y2="76" class="w"/>
                <circle cx="252" cy="76" r="2.6" class="d"/>
                <text x="284" y="80" text-anchor="middle" class="hl">UA</text>
              </svg>
              <div class="a4-fig-cap">🔍 Hình 8: DAC trọng số 4-bit (R, 2R, 4R, 8R + Op-Amp đảo RN)</div>
            </div>
            <div class="a4-fig" onclick="openCs2Zoom(this)" title="Bấm để phóng to">
              <svg viewBox="0 0 300 128" aria-label="DAC 8 bit dùng IC DA806">
                <!-- DA806 IC box -->
                <rect x="34" y="14" width="96" height="82" rx="5" class="c"/>
                <text x="82" y="42" text-anchor="middle" class="hl">DA806</text>
                <text x="82" y="58" text-anchor="middle">(8-bit DAC)</text>
                <text x="82" y="76" text-anchor="middle" style="font-size:9.5px">A1(MSB) → A8(LSB)</text>
                <!-- 8-bit input label on left -->
                <line x1="16" y1="68" x2="34" y2="68" class="a"/>
                <text x="14" y="56" text-anchor="middle" class="hl">8 bit</text>
                <text x="14" y="84" text-anchor="middle" class="hl">UD</text>
                <!-- Uref+ via R14 & Uref- via R15 on top right -->
                <line x1="130" y1="26" x2="146" y2="26" class="w"/>
                <rect x="146" y="21" width="26" height="10" class="c"/>
                <text x="159" y="17" text-anchor="middle">R15</text>
                <polyline points="172,26 184,26 184,36" class="w"/>
                <line x1="178" y1="36" x2="190" y2="36" class="w"/>
                <line x1="130" y1="44" x2="146" y2="44" class="a"/>
                <rect x="146" y="39" width="26" height="10" class="c"/>
                <text x="159" y="59" text-anchor="middle" class="hl">R14</text>
                <line x1="172" y1="44" x2="196" y2="44" class="a"/>
                <text x="218" y="48" text-anchor="middle" class="hl">+UREF</text>
                <!-- Output pin 4 -> Op-Amp (-) -->
                <polyline points="130,82 192,82" class="a"/>
                <polygon points="192,70 192,114 236,92" class="c"/>
                <text x="197" y="86">−</text><text x="197" y="106">+</text>
                <!-- RN feedback -->
                <circle cx="176" cy="82" r="2.5" class="d"/>
                <polyline points="176,82 176,64 252,64 252,92" class="a"/>
                <rect x="200" y="59" width="28" height="10" class="c"/>
                <text x="214" y="56" text-anchor="middle" class="hl">RN</text>
                <!-- (+) to GND -->
                <polyline points="192,102 178,102 178,118" class="w"/>
                <line x1="170" y1="118" x2="186" y2="118" class="w"/>
                <!-- Output UA -->
                <line x1="236" y1="92" x2="270" y2="92" class="w"/>
                <circle cx="252" cy="92" r="2.5" class="d"/>
                <text x="284" y="96" text-anchor="middle" class="hl">UA</text>
              </svg>
              <div class="a4-fig-cap">🔍 Hình 9: DAC 8-bit IC DA806 (Iref = UREF/R14, 1ULSB = Iref·RN/256)</div>
            </div>
            <div class="a4-fig" onclick="openCs2Zoom(this)" title="Bấm để phóng to">
              <svg viewBox="0 0 300 124" aria-label="Sơ đồ khối ADC đếm xung tiệm cận">
                <!-- UA input -->
                <text x="16" y="34" text-anchor="middle" class="hl">UA</text>
                <line x1="28" y1="30" x2="54" y2="30" class="w"/>
                <polygon points="54,30 47,26.5 47,33.5" class="d"/>
                <!-- Comparator So -->
                <rect x="54" y="18" width="46" height="36" rx="5" class="c"/>
                <text x="77" y="40" text-anchor="middle">So</text>
                <line x1="100" y1="36" x2="128" y2="36" class="a"/>
                <polygon points="128,36 121,32.5 121,39.5" class="d"/>
                <!-- AND gate -->
                <rect x="128" y="20" width="48" height="36" rx="5" class="c"/>
                <text x="152" y="42" text-anchor="middle">AND</text>
                <line x1="152" y1="56" x2="152" y2="74" class="w"/>
                <text x="152" y="85" text-anchor="middle">Xung nhịp</text>
                <line x1="176" y1="38" x2="202" y2="38" class="a"/>
                <polygon points="202,38 195,34.5 195,41.5" class="d"/>
                <!-- Counter -->
                <rect x="202" y="16" width="64" height="44" rx="5" class="c"/>
                <text x="234" y="35" text-anchor="middle">Bộ đếm</text>
                <text x="234" y="50" text-anchor="middle">xung</text>
                <line x1="266" y1="38" x2="282" y2="38" class="w"/>
                <text x="291" y="42" text-anchor="middle" class="hl">UD</text>
                <!-- Feedback DAC -->
                <polyline points="234,60 234,104 204,104" class="a"/>
                <rect x="144" y="90" width="60" height="28" rx="5" class="c"/>
                <text x="174" y="108" text-anchor="middle" class="hl">DAC</text>
                <polyline points="144,104 38,104 38,44 54,44" class="a"/>
                <polygon points="54,44 47,40.5 47,47.5" class="d"/>
                <text x="86" y="98" text-anchor="middle" class="hl">UM</text>
              </svg>
              <div class="a4-fig-cap">🔍 Hình 10: Sơ đồ khối AD tiệm cận / đếm xung (thử từ MSB → LSB)</div>
            </div>
          </div>
        `
      },
      {
        id: "cs2_6", title: "ỔN ÁP NỐI TIẾP BJT + ZENER & ĐỔI ĐƠN VỊ SI CUỐI BÀI",
        html: R`
          <b>Quan hệ dòng:</b> Nút B: $I_{R1}=I_Z+I_B$; BJT: $I_E=(\beta+1)I_B$; Nút E: $I_E=I_{RE}+I_{Rt}$.<br/>
          <b>Khi $U_1 \gt U_z$ (Zener dẫn, ổn áp):</b> (1) $U_2=U_z-U_{BE}$ $\to$ (2) $I_{R1}=\frac{U_1-U_z}{R_1}$ (bỏ qua $r_z$) $\to$ (3) Hở tải: $I_E=\frac{U_2}{R_E}$; Có tải: $I_E=\frac{U_2}{R_E}+\frac{U_2}{R_t}$ $\to$ (4) $I_B=\frac{I_E}{\beta+1} \Rightarrow \mathbf{I_z=I_{R1}-I_B}$.<br/>
          <b>Khi $U_1 \le U_z$ (Zener ngắt, $I_z=0$, mất ổn áp):</b> Đặt $R=R_E\parallel R_t \Rightarrow I_B=\frac{U_1-U_{BE}}{R_1+(\beta+1)R}$; $U_2=(\beta+1)I_B R$.<br/>
          <b>Đổi SI cuối bài &amp; Casio:</b> $\text{A}\to\text{mA}$ ($\times 10^3$), $\text{A}\to\mu\text{A}$ ($\times 10^6$), $\text{S}\to\text{mS}$ ($\times 10^3$), $\Omega\to\text{k}\Omega$ ($\div 10^3$). Casio: JFET <code>SOLVE</code> đoán <code>X=0.003</code> (A); song song <code>(A⁻¹+B⁻¹)⁻¹</code>; lưu <code>STO A,B,C</code>; đổi BIN$\leftrightarrow$DEC: <code>MENU 3</code>.
          <div class="a4-fig-row single">
            <div class="a4-fig" onclick="openCs2Zoom(this)" title="Bấm để phóng to">
              <svg viewBox="0 0 320 118" aria-label="Mạch ổn áp nối tiếp BJT và Zener">
                <text x="18" y="28" text-anchor="middle" class="hl">+U1</text>
                <line x1="32" y1="24" x2="132" y2="24" class="w"/>
                <circle cx="68" cy="24" r="2.6" class="d"/>
                <!-- R1 + Zener -->
                <line x1="68" y1="24" x2="68" y2="30" class="w"/>
                <rect x="62" y="30" width="12" height="24" class="c"/>
                <text x="56" y="46" text-anchor="end">R1</text>
                <line x1="68" y1="54" x2="68" y2="74" class="w"/>
                <circle cx="68" cy="64" r="2.6" class="d"/>
                <polygon points="60,90 76,90 68,74" class="c"/>
                <polyline points="59,77 61,74 75,74 77,71" class="a"/>
                <text x="54" y="88" text-anchor="end" class="hl">Dz</text>
                <text x="80" y="88">Uz</text>
                <line x1="68" y1="90" x2="68" y2="104" class="w"/>
                <!-- Base IB -->
                <polyline points="68,64 152,64 152,42" class="a"/>
                <text x="110" y="59" text-anchor="middle" class="hl">IB</text>
                <!-- Pass BJT NPN -->
                <circle cx="152" cy="31" r="15" class="w"/>
                <line x1="141" y1="40" x2="163" y2="40" class="w"/>
                <line x1="146" y1="40" x2="132" y2="24" class="w"/>
                <line x1="158" y1="40" x2="172" y2="24" class="w"/>
                <polygon points="171,25 163,27 167,31.5" class="d"/>
                <text x="152" y="12" text-anchor="middle">T (NPN)</text>
                <!-- Output U2 -->
                <line x1="172" y1="24" x2="282" y2="24" class="w"/>
                <text x="300" y="28" text-anchor="middle" class="hl">+U2</text>
                <!-- RE & Rt -->
                <circle cx="216" cy="24" r="2.6" class="d"/>
                <line x1="216" y1="24" x2="216" y2="48" class="w"/>
                <rect x="210" y="48" width="12" height="28" class="c"/>
                <text x="204" y="66" text-anchor="end">RE</text>
                <line x1="216" y1="76" x2="216" y2="104" class="w"/>
                <circle cx="262" cy="24" r="2.6" class="d"/>
                <line x1="262" y1="24" x2="262" y2="48" class="w"/>
                <rect x="256" y="48" width="12" height="28" class="c"/>
                <text x="274" y="66" class="hl">Rt</text>
                <line x1="262" y1="76" x2="262" y2="104" class="w"/>
                <!-- GND -->
                <line x1="56" y1="104" x2="276" y2="104" class="w"/>
                <line x1="156" y1="109" x2="176" y2="109" class="w"/>
                <line x1="161" y1="113" x2="171" y2="113" class="w"/>
              </svg>
              <div class="a4-fig-cap">🔍 Hình 11: Ổn áp nối tiếp BJT + Zener (U2 = Uz − UBE, Iz = IR1 − IB)</div>
            </div>
          </div>
        `
      }
    ]
  }
};
