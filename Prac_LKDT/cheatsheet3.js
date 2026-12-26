/* ==========================================================================
   Prac_LKDT — Cheatsheet 3 (Lời giải chi tiết trọn bộ 16 bài Đề GV D25VT02)
   Bố cục 4 trang A4 (1 Câu = 1 Trang A4) — Đủ ý a, b, c, d (kèm sơ đồ AC), e
   ========================================================================== */

const CS3_IMG = (id, label) => `
  <div class="cs3-img-wrap" onclick="openGvZoom('img/${id}.jpg', '${label}')" title="Bấm để phóng to ảnh mạch gốc">
    <img src="img/${id}.jpg" alt="${label}" />
  </div>
`;

/* Helpers vẽ linh kiện chuẩn sách giáo khoa / vẽ tay (Boylestad style) */
const _zzV = (x, y) =>
  `<path class="w" d="M${x} ${y} l0 5 l-5 2.5 l10 5 l-10 5 l10 5 l-10 5 l10 5 l-5 2.5 l0 5"/>`;
const _gnd = (x, y) =>
  `<line class="w" x1="${x}" y1="${y}" x2="${x}" y2="${y + 8}"/>
   <line class="w" x1="${x - 9}" y1="${y + 8}" x2="${x + 9}" y2="${y + 8}"/>
   <line class="w" x1="${x - 5.5}" y1="${y + 12}" x2="${x + 5.5}" y2="${y + 12}"/>
   <line class="w" x1="${x - 2.5}" y1="${y + 16}" x2="${x + 2.5}" y2="${y + 16}"/>`;
const _dSrc = (cx, cy) =>
  `<polygon class="c" points="${cx},${cy - 16} ${cx + 14},${cy} ${cx},${cy + 16} ${cx - 14},${cy}"/>
   <path class="a" d="M${cx} ${cy - 8} L${cx} ${cy + 8} M${cx - 3.5} ${cy + 3.5} L${cx} ${cy + 8} L${cx + 3.5} ${cy + 3.5}"/>`;
const _dot = (x, y) => `<circle class="d" cx="${x}" cy="${y}" r="2.6"/>`;
const _term = (x, y) => `<circle class="c" cx="${x}" cy="${y}" r="3"/>`;

function openCs3SvgZoom(el, title) {
  const svgEl = el.querySelector("svg");
  if (!svgEl) return;
  let modal = document.getElementById("cs3SvgZoomModal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "cs3SvgZoomModal";
    modal.style.cssText = "position:fixed;inset:0;z-index:9999;background:rgba(15,23,42,0.85);display:flex;align-items:center;justify-content:center;padding:16px;cursor:zoom-out;";
    modal.onclick = () => { modal.style.display = "none"; };
    modal.innerHTML = `
      <div style="background:#fff;border-radius:12px;padding:16px 20px;width:min(92vw,860px);max-height:92vh;overflow:auto;text-align:center;box-shadow:0 20px 50px rgba(0,0,0,.4)" onclick="event.stopPropagation()">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;gap:12px">
          <strong id="cs3SvgZoomTitle" style="color:#0f172a;font-size:14px"></strong>
          <button onclick="document.getElementById('cs3SvgZoomModal').style.display='none'" style="border:1px solid #cbd5e1;background:#f8fafc;color:#0f172a;border-radius:6px;padding:4px 10px;cursor:pointer;font-weight:600">✕ Đóng</button>
        </div>
        <div id="cs3SvgZoomBody" class="cs3-ac-svg" style="border:none;padding:0;margin:0"></div>
      </div>
    `;
    document.body.appendChild(modal);
  }
  document.getElementById("cs3SvgZoomTitle").textContent = title;
  const body = document.getElementById("cs3SvgZoomBody");
  body.innerHTML = svgEl.outerHTML;
  const zoomed = body.querySelector("svg");
  if (zoomed) { zoomed.style.maxHeight = "65vh"; zoomed.style.width = "100%"; }
  modal.style.display = "flex";
}

/* Mạch 1.1: JFET (CS) + BJT (CE) */
const CS3_AC_SVG_11 = `
  <div class="cs3-ac-svg" onclick="openCs3SvgZoom(this, 'Mạch tương đương AC tín hiệu nhỏ — Mạch 1.1 (JFET CS + BJT CE)')" title="Bấm để phóng to sơ đồ AC">
    <svg viewBox="0 0 470 132" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- Đường mass chung -->
      <line class="w" x1="22" y1="102" x2="448" y2="102"/>
      ${_gnd(235, 102)}
      <!-- Ngõ vào Vi + RG -->
      ${_term(24, 34)}<text x="12" y="25" class="hl">V_i</text>
      <line class="w" x1="27" y1="34" x2="88" y2="34"/>
      ${_dot(52, 34)}<line class="w" x1="52" y1="34" x2="52" y2="48"/>${_zzV(52, 48)}<line class="w" x1="52" y1="88" x2="52" y2="102"/>${_dot(52, 102)}
      <text x="61" y="65">R_G</text><text x="61" y="77" class="sub">3.3MΩ</text>
      <!-- Cực G - S (hở mạch v_gs) -->
      ${_dot(88, 34)}<text x="86" y="24" class="hl">G</text>
      <text x="95" y="45" class="hl">+</text>
      <text x="92" y="69" class="hl">v_gs</text>
      <text x="95" y="96" class="hl">−</text>
      ${_dot(88, 102)}<text x="86" y="116" class="sub">S (GND)</text>
      <!-- Tầng 1: Nguồn dòng hình thoi gm*vgs + RD -->
      <line class="w" x1="146" y1="34" x2="146" y2="52"/>${_dSrc(146, 68)}<line class="w" x1="146" y1="84" x2="146" y2="102"/>${_dot(146, 102)}
      <text x="142" y="20" text-anchor="middle" class="hl">g_m v_gs</text>
      <line class="w" x1="146" y1="34" x2="318" y2="34"/>
      ${_dot(146, 34)}<text x="172" y="28" class="sub">D</text>
      <!-- RD = 2.4k -->
      ${_dot(190, 34)}<line class="w" x1="190" y1="34" x2="190" y2="48"/>${_zzV(190, 48)}<line class="w" x1="190" y1="88" x2="190" y2="102"/>${_dot(190, 102)}
      <text x="199" y="65">R_D</text><text x="199" y="77" class="sub">2.4kΩ</text>
      <!-- Tầng 2: R1||R2 (15k||4.7k) + ib -> beta*re -->
      ${_dot(246, 34)}<line class="w" x1="246" y1="34" x2="246" y2="48"/>${_zzV(246, 48)}<line class="w" x1="246" y1="88" x2="246" y2="102"/>${_dot(246, 102)}
      <text x="255" y="64">R₁∥R₂</text><text x="255" y="76" class="sub">3.58kΩ</text>
      <path class="a" d="M286 28 L306 28 M301 25 L306 28 L301 31"/><text x="296" y="22" text-anchor="middle" class="hl">i_b</text>
      ${_dot(318, 34)}<text x="318" y="24" text-anchor="middle" class="hl">B</text>
      <line class="w" x1="318" y1="34" x2="318" y2="48"/>${_zzV(318, 48)}<line class="w" x1="318" y1="88" x2="318" y2="102"/>${_dot(318, 102)}
      <text x="327" y="65">βr_e</text><text x="327" y="77" class="sub">1.30kΩ</text>
      <text x="318" y="116" text-anchor="middle" class="sub">E (GND)</text>
      <!-- Tầng 2: Nguồn dòng hình thoi beta*ib + RC + Vo -->
      <line class="w" x1="378" y1="34" x2="378" y2="52"/>${_dSrc(378, 68)}<line class="w" x1="378" y1="84" x2="378" y2="102"/>${_dot(378, 102)}
      <text x="376" y="20" text-anchor="middle" class="hl">βi_b</text>
      <line class="w" x1="378" y1="34" x2="446" y2="34"/>
      ${_dot(378, 34)}<text x="398" y="28" class="sub">C</text>
      ${_dot(414, 34)}<line class="w" x1="414" y1="34" x2="414" y2="48"/>${_zzV(414, 48)}<line class="w" x1="414" y1="88" x2="414" y2="102"/>${_dot(414, 102)}
      <text x="423" y="65">R_C</text><text x="423" y="77" class="sub">2.2kΩ</text>
      ${_term(446, 34)}<text x="446" y="24" text-anchor="middle" class="hl">V_o</text>
    </svg>
    <div class="cs3-ac-cap">✏️ Sơ đồ tương đương AC tín hiệu nhỏ Mạch 1.1 (bấm để phóng to chép theo hình gốc)</div>
  </div>
`;

/* Mạch 1.2: JFET (CS) + JFET (CS) */
const CS3_AC_SVG_12 = `
  <div class="cs3-ac-svg" onclick="openCs3SvgZoom(this, 'Mạch tương đương AC tín hiệu nhỏ — Mạch 1.2 (JFET CS + JFET CS)')" title="Bấm để phóng to sơ đồ AC">
    <svg viewBox="0 0 470 132" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line class="w" x1="22" y1="102" x2="448" y2="102"/>
      ${_gnd(235, 102)}
      <!-- Ngõ vào Vi + RG1 -->
      ${_term(24, 34)}<text x="12" y="25" class="hl">V_i</text>
      <line class="w" x1="27" y1="34" x2="86" y2="34"/>
      ${_dot(52, 34)}<line class="w" x1="52" y1="34" x2="52" y2="48"/>${_zzV(52, 48)}<line class="w" x1="52" y1="88" x2="52" y2="102"/>${_dot(52, 102)}
      <text x="61" y="65">R_G1</text><text x="61" y="77" class="sub">3.3MΩ</text>
      ${_dot(86, 34)}<text x="86" y="24" text-anchor="middle" class="hl">G₁</text>
      <text x="94" y="45" class="hl">+</text><text x="90" y="69" class="hl">v_gs1</text><text x="94" y="96" class="hl">−</text>
      ${_dot(86, 102)}<text x="86" y="116" text-anchor="middle" class="sub">S₁</text>
      <!-- Tầng 1: gm1*vgs1 + RD1 + RG2 -->
      <line class="w" x1="150" y1="34" x2="150" y2="52"/>${_dSrc(150, 68)}<line class="w" x1="150" y1="84" x2="150" y2="102"/>${_dot(150, 102)}
      <text x="150" y="23" text-anchor="middle" class="hl">g_m1 v_gs1</text>
      <line class="w" x1="150" y1="34" x2="292" y2="34"/>
      ${_dot(150, 34)}
      ${_dot(198, 34)}<line class="w" x1="198" y1="34" x2="198" y2="48"/>${_zzV(198, 48)}<line class="w" x1="198" y1="88" x2="198" y2="102"/>${_dot(198, 102)}
      <text x="207" y="65">R_D1</text><text x="207" y="77" class="sub">2.4kΩ</text>
      ${_dot(252, 34)}<line class="w" x1="252" y1="34" x2="252" y2="48"/>${_zzV(252, 48)}<line class="w" x1="252" y1="88" x2="252" y2="102"/>${_dot(252, 102)}
      <text x="261" y="65">R_G2</text><text x="261" y="77" class="sub">3.3MΩ</text>
      <!-- G2 - S2 -->
      ${_dot(292, 34)}<text x="292" y="24" text-anchor="middle" class="hl">G₂</text>
      <text x="300" y="45" class="hl">+</text><text x="296" y="69" class="hl">v_gs2</text><text x="300" y="96" class="hl">−</text>
      ${_dot(292, 102)}<text x="292" y="116" text-anchor="middle" class="sub">S₂</text>
      <!-- Tầng 2: gm2*vgs2 + RD2 + Vo -->
      <line class="w" x1="358" y1="34" x2="358" y2="52"/>${_dSrc(358, 68)}<line class="w" x1="358" y1="84" x2="358" y2="102"/>${_dot(358, 102)}
      <text x="358" y="23" text-anchor="middle" class="hl">g_m2 v_gs2</text>
      <line class="w" x1="358" y1="34" x2="446" y2="34"/>
      ${_dot(358, 34)}
      ${_dot(406, 34)}<line class="w" x1="406" y1="34" x2="406" y2="48"/>${_zzV(406, 48)}<line class="w" x1="406" y1="88" x2="406" y2="102"/>${_dot(406, 102)}
      <text x="415" y="65">R_D2</text><text x="415" y="77" class="sub">2.4kΩ</text>
      ${_term(446, 34)}<text x="446" y="24" text-anchor="middle" class="hl">V_o</text>
    </svg>
    <div class="cs3-ac-cap">✏️ Sơ đồ tương đương AC tín hiệu nhỏ Mạch 1.2 (bấm để phóng to chép theo hình gốc)</div>
  </div>
`;

/* Mạch 1.3: BJT (CE) + BJT (CE) */
const CS3_AC_SVG_13 = `
  <div class="cs3-ac-svg" onclick="openCs3SvgZoom(this, 'Mạch tương đương AC tín hiệu nhỏ — Mạch 1.3 (BJT CE + BJT CE)')" title="Bấm để phóng to sơ đồ AC">
    <svg viewBox="0 0 470 132" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line class="w" x1="20" y1="102" x2="450" y2="102"/>
      ${_gnd(235, 102)}
      <!-- Ngõ vào Vi + Rth1 + beta*re1 -->
      ${_term(22, 34)}<text x="12" y="25" class="hl">V_i</text>
      <line class="w" x1="25" y1="34" x2="104" y2="34"/>
      ${_dot(46, 34)}<line class="w" x1="46" y1="34" x2="46" y2="48"/>${_zzV(46, 48)}<line class="w" x1="46" y1="88" x2="46" y2="102"/>${_dot(46, 102)}
      <text x="55" y="64">R_th1</text><text x="55" y="76" class="sub">3.58k</text>
      <path class="a" d="M78 28 L94 28 M89 25 L94 28 L89 31"/><text x="86" y="22" text-anchor="middle" class="hl">i_b1</text>
      ${_dot(104, 34)}<text x="104" y="24" text-anchor="middle" class="hl">B₁</text>
      <line class="w" x1="104" y1="34" x2="104" y2="48"/>${_zzV(104, 48)}<line class="w" x1="104" y1="88" x2="104" y2="102"/>${_dot(104, 102)}
      <text x="113" y="64">βr_e1</text><text x="113" y="76" class="sub">1.30k</text>
      <!-- Tầng 1: beta*ib1 + RC1 + Rth2 + beta*re2 -->
      <line class="w" x1="162" y1="34" x2="162" y2="52"/>${_dSrc(162, 68)}<line class="w" x1="162" y1="84" x2="162" y2="102"/>${_dot(162, 102)}
      <text x="162" y="23" text-anchor="middle" class="hl">βi_b1</text>
      <line class="w" x1="162" y1="34" x2="318" y2="34"/>
      ${_dot(162, 34)}
      ${_dot(204, 34)}<line class="w" x1="204" y1="34" x2="204" y2="48"/>${_zzV(204, 48)}<line class="w" x1="204" y1="88" x2="204" y2="102"/>${_dot(204, 102)}
      <text x="213" y="64">R_C1</text><text x="213" y="76" class="sub">2.2k</text>
      ${_dot(256, 34)}<line class="w" x1="256" y1="34" x2="256" y2="48"/>${_zzV(256, 48)}<line class="w" x1="256" y1="88" x2="256" y2="102"/>${_dot(256, 102)}
      <text x="265" y="64">R_th2</text><text x="265" y="76" class="sub">3.58k</text>
      <path class="a" d="M292 28 L308 28 M303 25 L308 28 L303 31"/><text x="300" y="22" text-anchor="middle" class="hl">i_b2</text>
      ${_dot(318, 34)}<text x="318" y="24" text-anchor="middle" class="hl">B₂</text>
      <line class="w" x1="318" y1="34" x2="318" y2="48"/>${_zzV(318, 48)}<line class="w" x1="318" y1="88" x2="318" y2="102"/>${_dot(318, 102)}
      <text x="327" y="64">βr_e2</text><text x="327" y="76" class="sub">1.30k</text>
      <!-- Tầng 2: beta*ib2 + RC2 + Vo -->
      <line class="w" x1="378" y1="34" x2="378" y2="52"/>${_dSrc(378, 68)}<line class="w" x1="378" y1="84" x2="378" y2="102"/>${_dot(378, 102)}
      <text x="378" y="23" text-anchor="middle" class="hl">βi_b2</text>
      <line class="w" x1="378" y1="34" x2="448" y2="34"/>
      ${_dot(378, 34)}
      ${_dot(414, 34)}<line class="w" x1="414" y1="34" x2="414" y2="48"/>${_zzV(414, 48)}<line class="w" x1="414" y1="88" x2="414" y2="102"/>${_dot(414, 102)}
      <text x="423" y="64">R_C2</text><text x="423" y="76" class="sub">2.2k</text>
      ${_term(448, 34)}<text x="448" y="24" text-anchor="middle" class="hl">V_o</text>
    </svg>
    <div class="cs3-ac-cap">✏️ Sơ đồ tương đương AC tín hiệu nhỏ Mạch 1.3 (bấm để phóng to chép theo hình gốc)</div>
  </div>
`;

/* Mạch 1.4: Cascode (Q1 CE nối tiếp Q2 CB, B2 nối mass AC qua C1) */
const CS3_AC_SVG_14 = `
  <div class="cs3-ac-svg" onclick="openCs3SvgZoom(this, 'Mạch tương đương AC tín hiệu nhỏ — Mạch 1.4 (Cascode CE–CB)')" title="Bấm để phóng to sơ đồ AC">
    <svg viewBox="0 0 470 132" fill="none" xmlns="http://www.w3.org/2000/svg">
      <line class="w" x1="18" y1="102" x2="452" y2="102"/>
      ${_gnd(154, 102)}
      <!-- Ngõ vào Vi1 + RB3 || RB2 (vì C1 nối B2 xuống mass AC) + beta*re1 -->
      ${_term(20, 34)}<text x="12" y="24" class="hl">V_i1</text>
      <line class="w" x1="23" y1="34" x2="120" y2="34"/>
      ${_dot(44, 34)}<line class="w" x1="44" y1="34" x2="44" y2="48"/>${_zzV(44, 48)}<line class="w" x1="44" y1="88" x2="44" y2="102"/>${_dot(44, 102)}
      <text x="53" y="63" style="font-size:8.6px">R_B2∥R_B3</text><text x="53" y="75" class="sub">2.55kΩ</text>
      ${_dot(120, 34)}<text x="120" y="24" text-anchor="middle" class="hl">B₁</text>
      <line class="w" x1="120" y1="34" x2="120" y2="48"/>${_zzV(120, 48)}<line class="w" x1="120" y1="88" x2="120" y2="102"/>${_dot(120, 102)}
      <text x="129" y="64">βr_e1</text><text x="129" y="76" class="sub">1.35k</text>
      <!-- Q1 (CE): beta*ib1 -> nút C1 = E2 (Vo1) -> Q2 (CB): r_e2 xuống B2 (mass AC) -->
      <line class="w" x1="182" y1="34" x2="182" y2="52"/>${_dSrc(182, 68)}<line class="w" x1="182" y1="84" x2="182" y2="102"/>${_dot(182, 102)}
      <text x="182" y="22" text-anchor="middle" class="hl">βi_b1</text>
      <line class="w" x1="182" y1="34" x2="270" y2="34"/>
      ${_dot(182, 34)}
      ${_term(226, 34)}<text x="226" y="22" text-anchor="middle" class="hl">V_o1</text>
      <text x="226" y="48" text-anchor="middle" class="sub">(C₁≡E₂)</text>
      ${_dot(270, 34)}<line class="w" x1="270" y1="34" x2="270" y2="48"/>${_zzV(270, 48)}<line class="w" x1="270" y1="88" x2="270" y2="102"/>${_dot(270, 102)}
      <text x="279" y="64">r_e2</text><text x="279" y="76" class="sub">6.73Ω</text>
      <text x="270" y="116" text-anchor="middle" class="sub">B₂ (GND qua C₁)</text>
      <!-- Q2 (CB): nguồn dòng alpha*ie2 (= ic1) + RC + Vo2 -->
      <line class="w" x1="346" y1="34" x2="346" y2="52"/>${_dSrc(346, 68)}<line class="w" x1="346" y1="84" x2="346" y2="102"/>${_dot(346, 102)}
      <text x="346" y="22" text-anchor="middle" class="hl">αi_e2 ≈ βi_b1</text>
      <line class="w" x1="346" y1="34" x2="448" y2="34"/>
      ${_dot(346, 34)}
      ${_dot(404, 34)}<line class="w" x1="404" y1="34" x2="404" y2="48"/>${_zzV(404, 48)}<line class="w" x1="404" y1="88" x2="404" y2="102"/>${_dot(404, 102)}
      <text x="413" y="64">R_C</text><text x="413" y="76" class="sub">1.8kΩ</text>
      ${_term(448, 34)}<text x="448" y="24" text-anchor="middle" class="hl">V_o2</text>
    </svg>
    <div class="cs3-ac-cap">✏️ Sơ đồ tương đương AC tín hiệu nhỏ Mạch 1.4 — Cascode CE–CB (bấm để phóng to)</div>
  </div>
`;

const LKDT_CHEATSHEET_3 = {
  sides: [
    /* ==================== TRANG 1: CÂU 1 (KĐ ĐA TẦNG — 4 MẠCH) ==================== */
    {
      title: "CHEATSHEET 3 · LỜI GIẢI CHI TIẾT ĐỀ GV D25VT02 — TRANG 1/4: CÂU 1 (KĐ ĐA TẦNG)",
      badge: "Trang 1 / 4 · Câu 1",
      col1: [
        {
          id: "cs3_1_1",
          title: "CÂU 1 · MẠCH 1.1 — JFET (CS) + BJT (CE) ghép RC (+20V)",
          html: `
            ${CS3_IMG("gv_1_1", "Câu 1 · Mạch 1.1 (JFET + BJT)")}
            <div class="cs3-body">
              <div><strong>a) Đọc 4 vạch màu $R_D = 2{,}4\\text{ k}\\Omega = 24\\times 10^2\\,\\Omega \\pm 5\\%$:</strong><br/>
              Vạch 1: <strong>Đỏ (2)</strong> – Vạch 2: <strong>Vàng (4)</strong> – Vạch 3: <strong>Đỏ ($\\times 10^2$)</strong> – Vạch 4: <strong>Vàng kim ($\\pm 5\\%$)</strong>.</div>
              <div><strong>b) Tên gọi mạch:</strong> Mạch khuếch đại 2 tầng <strong>ghép tụ RC</strong> gồm Tầng 1 JFET mắc <strong>nguồn chung (CS)</strong> tự phân cực + Tầng 2 BJT mắc <strong>cực phát chung (CE)</strong> phân áp.</div>
              <div><strong>c) Phân tích DC (các tụ hở mạch) &amp; Hệ số ổn định nhiệt $S$:</strong><br/>
              • <em>Tầng 1 (JFET):</em> $I_G = 0 \\Rightarrow V_G = 0 \\Rightarrow V_{GS} = -I_D R_S = -0{,}68 I_D$.<br/>
              Phương trình Shockley: $I_D = I_{DSS}\\left(1 - \\frac{V_{GS}}{V_P}\\right)^2 = 10\\left(1 - \\frac{-0{,}68 I_D}{-4}\\right)^2 = 10(1 - 0{,}17 I_D)^2$.<br/>
              Giải PT bậc 2 (chọn $0 \\lt I_D \\lt 10\\text{ mA}$): $\\mathbf{I_{DQ} \\approx 2{,}78\\text{ mA}}$; $\\mathbf{V_{GSQ} = -0{,}68\\times 2{,}78 \\approx -1{,}89\\text{ V}}$; $\\mathbf{V_{DSQ} = 20 - 2{,}78(2{,}4 + 0{,}68) \\approx 11{,}44\\text{ V}}$.<br/>
              • <em>Tầng 2 (BJT):</em> $V_{th} = 20\\cdot\\frac{4{,}7}{15+4{,}7} \\approx 4{,}772\\text{ V}$; $R_{th} = 15\\parallel 4{,}7 \\approx 3{,}579\\text{ k}\\Omega$.<br/>
              $I_{BQ} = \\frac{V_{th} - 0{,}7}{R_{th} + (\\beta+1)R_E} = \\frac{4{,}772 - 0{,}7}{3{,}579 + 201\\cdot 1} \\approx \\mathbf{19{,}9\\,\\mu\\text{A}} \\Rightarrow \\mathbf{I_{CQ} = 200 I_{BQ} \\approx 3{,}98\\text{ mA}}$, $\\mathbf{I_{EQ} \\approx 4{,}00\\text{ mA}}$.<br/>
              $\\mathbf{V_{CEQ} = 20 - 3{,}98(2{,}2) - 4{,}00(1) \\approx 7{,}24\\text{ V}}$ (vùng khuếch đại).<br/>
              • <em>Hệ số ổn định nhiệt $S$ tầng 2:</em> $S = \\frac{(1+\\beta)(1+R_{th}/R_E)}{1+\\beta+R_{th}/R_E} = \\frac{201(1+3{,}579)}{201+3{,}579} \\approx \\mathbf{4{,}50}$.</div>
              <div><strong>d) Mạch tương đương AC tín hiệu nhỏ:</strong> Tụ nối tầng và $C_S, C_E$ ngắn mạch; $+20\\text{ V}$ nối đất.</div>
              ${CS3_AC_SVG_11}
              <div><strong>e) Tính $A_v, V_o, Z_{\\text{in}}, Z_{\\text{out}}$:</strong><br/>
              • JFET: $g_{m0} = \\frac{2 I_{DSS}}{|V_P|} = 5\\text{ mS} \\Rightarrow g_m = 5\\left(1 - \\frac{-1{,}891}{-4}\\right) \\approx \\mathbf{2{,}64\\text{ mS}}$.<br/>
              • BJT: $r_e = \\frac{26\\text{ mV}}{4{,}00\\text{ mA}} = \\mathbf{6{,}50\\,\\Omega}$; $\\beta r_e = 1{,}30\\text{ k}\\Omega \\Rightarrow Z_{\\text{in2}} = 3{,}579\\parallel 1{,}30 \\approx \\mathbf{0{,}954\\text{ k}\\Omega}$.<br/>
              • $A_{v2} = -\\frac{R_C}{r_e} = -\\frac{2200}{6{,}5} \\approx \\mathbf{-338{,}5}$; $R_{L1} = R_D\\parallel Z_{\\text{in2}} = 2{,}4\\parallel 0{,}954 = 0{,}682\\text{ k}\\Omega \\Rightarrow A_{v1} = -g_m R_{L1} \\approx \\mathbf{-1{,}80}$.<br/>
              • Toàn mạch: $\\mathbf{A_v = A_{v1}A_{v2} \\approx +609}$; với $V_i = 10\\text{ mV} \\Rightarrow \\mathbf{V_o \\approx 6{,}09\\text{ V}}$ ($V_i = 1\\text{ mV}$ trên hình $\\Rightarrow \\mathbf{0{,}609\\text{ V}}$); $\\mathbf{Z_{\\text{in}} = R_G = 3{,}3\\text{ M}\\Omega}$; $\\mathbf{Z_{\\text{out}} = R_C = 2{,}2\\text{ k}\\Omega}$.</div>
            </div>
          `
        },
        {
          id: "cs3_1_2",
          title: "CÂU 1 · MẠCH 1.2 — JFET (CS) + JFET (CS) ghép RC (+20V)",
          html: `
            ${CS3_IMG("gv_1_2", "Câu 1 · Mạch 1.2 (JFET + JFET)")}
            <div class="cs3-body">
              <div><strong>a) 4 vạch màu $R_D = 2{,}4\\text{ k}\\Omega \\pm 5\\%$:</strong> <strong>Đỏ – Vàng – Đỏ – Vàng kim</strong>.</div>
              <div><strong>b) Tên gọi mạch:</strong> KĐ 2 tầng JFET mắc <strong>nguồn chung (CS – CS)</strong> tự phân cực ghép tụ RC giống hệt nhau.</div>
              <div><strong>c) Phân tích DC (2 tầng giống hệt nhau):</strong><br/>
              $V_{GS} = -I_D R_S = -0{,}68 I_D$; Shockley: $I_D = 10(1 - 0{,}17 I_D)^2 \\Rightarrow \\mathbf{I_{DQ1} = I_{DQ2} \\approx 2{,}78\\text{ mA}}$; $\\mathbf{V_{GSQ1} = V_{GSQ2} \\approx -1{,}89\\text{ V}}$; $\\mathbf{V_{DSQ1} = V_{DSQ2} = 20 - 2{,}78(3{,}08) \\approx 11{,}44\\text{ V}}$.</div>
              <div><strong>d) Mạch tương đương AC tín hiệu nhỏ:</strong></div>
              ${CS3_AC_SVG_12}
              <div><strong>e) Tính $A_v, V_o, Z_{\\text{in}}, Z_{\\text{out}}$:</strong><br/>
              $g_{m1} = g_{m2} = 5(1 - 1{,}891/4) \\approx \\mathbf{2{,}64\\text{ mS}}$.<br/>
              $Z_{\\text{in2}} = R_{G2} = 3{,}3\\text{ M}\\Omega \\gg R_D = 2{,}4\\text{ k}\\Omega \\Rightarrow R_{L1} = R_D\\parallel R_G \\approx 2{,}398\\text{ k}\\Omega$.<br/>
              $A_{v1} \\approx A_{v2} = -g_m R_D = -2{,}637\\times 2{,}4 \\approx \\mathbf{-6{,}33}$.<br/>
              $\\Rightarrow \\mathbf{A_v = (-6{,}32)(-6{,}33) \\approx +40{,}0}$; $\\mathbf{V_o = 40\\times 10\\text{ mV} = 0{,}40\\text{ V}}$; $\\mathbf{Z_{\\text{in}} = 3{,}3\\text{ M}\\Omega}$; $\\mathbf{Z_{\\text{out}} = 2{,}4\\text{ k}\\Omega}$.</div>
            </div>
          `
        }
      ],
      col2: [
        {
          id: "cs3_1_3",
          title: "CÂU 1 · MẠCH 1.3 — BJT (CE) + BJT (CE) ghép RC (+20V)",
          html: `
            ${CS3_IMG("gv_1_3", "Câu 1 · Mạch 1.3 (BJT + BJT)")}
            <div class="cs3-body">
              <div><strong>a) 4 vạch màu:</strong> Nếu hỏi $R_D = 2{,}4\\text{ k}\\Omega \\pm 5\\%$: <strong>Đỏ – Vàng – Đỏ – Vàng kim</strong> (với $R_C = 2{,}2\\text{ k}\\Omega \\pm 5\\%$: Đỏ – Đỏ – Đỏ – Vàng kim).</div>
              <div><strong>b) Tên gọi mạch:</strong> KĐ 2 tầng BJT mắc <strong>cực phát chung (CE – CE)</strong> phân áp ghép tụ RC giống hệt nhau.</div>
              <div><strong>c) Phân tích DC (2 tầng giống nhau) &amp; Hệ số $S$:</strong><br/>
              $V_{th} = 20\\cdot\\frac{4{,}7}{15+4{,}7} = 4{,}772\\text{ V}$; $R_{th} = 15\\parallel 4{,}7 = 3{,}579\\text{ k}\\Omega$.<br/>
              $I_{BQ} = \\frac{4{,}772 - 0{,}7}{3{,}579 + 201\\cdot 1} \\approx \\mathbf{19{,}9\\,\\mu\\text{A}} \\Rightarrow \\mathbf{I_{CQ} \\approx 3{,}98\\text{ mA}}$, $\\mathbf{I_{EQ} \\approx 4{,}00\\text{ mA}}$.<br/>
              $\\mathbf{V_{CEQ} = 20 - 3{,}98(2{,}2) - 4{,}00(1) \\approx 7{,}24\\text{ V}}$; $\\mathbf{S = \\frac{201(1+3{,}579)}{201+3{,}579} \\approx 4{,}50}$.</div>
              <div><strong>d) Mạch tương đương AC tín hiệu nhỏ:</strong></div>
              ${CS3_AC_SVG_13}
              <div><strong>e) Tính $A_v, V_o, Z_{\\text{in}}, Z_{\\text{out}}$:</strong><br/>
              $r_e = \\frac{26}{4{,}00} = \\mathbf{6{,}50\\,\\Omega}$; $\\beta r_e = 1{,}30\\text{ k}\\Omega \\Rightarrow \\mathbf{Z_{\\text{in1}} = Z_{\\text{in2}} = 3{,}579\\parallel 1{,}30 \\approx 0{,}954\\text{ k}\\Omega}$.<br/>
              • Tầng 1: $R_{L1} = R_C\\parallel Z_{\\text{in2}} = 2{,}2\\parallel 0{,}954 = 0{,}665\\text{ k}\\Omega \\Rightarrow A_{v1} = -\\frac{665}{6{,}5} \\approx \\mathbf{-102{,}4}$.<br/>
              • Tầng 2: $A_{v2} = -\\frac{2200}{6{,}5} \\approx \\mathbf{-338{,}5}$.<br/>
              • Toàn mạch: $\\mathbf{A_v = (-102{,}35)(-338{,}49) \\approx +34\\,644}$; $\\mathbf{V_o = 34\\,644\\times 25\\,\\mu\\text{V} \\approx 0{,}866\\text{ V}}$; $\\mathbf{Z_{\\text{in}} \\approx 0{,}954\\text{ k}\\Omega}$; $\\mathbf{Z_{\\text{out}} = 2{,}2\\text{ k}\\Omega}$.</div>
            </div>
          `
        },
        {
          id: "cs3_1_4",
          title: "CÂU 1 · MẠCH 1.4 — Cascode (Q₁ CE nối tiếp Q₂ CB, +18V)",
          html: `
            ${CS3_IMG("gv_1_4", "Câu 1 · Mạch 1.4 (Cascode CE–CB)")}
            <div class="cs3-body">
              <div><strong>a–b) Tên gọi mạch:</strong> Mạch khuếch đại <strong>Cascode (CE – CB)</strong>: $Q_1$ mắc cực phát chung (CE), $Q_2$ mắc cực gốc chung (CB, vì $C_1$ nối tắt chân $B_2$ xuống đất ở AC) $\\to$ triệt hiệu ứng Miller, mở rộng băng thông cao tần.</div>
              <div><strong>c) Phân tích DC (cầu phân áp cứng vì $\\beta = 200$ lớn):</strong><br/>
              $R_\\Sigma = 6{,}8 + 5{,}6 + 4{,}7 = 17{,}1\\text{ k}\\Omega$.<br/>
              $V_{B1} \\approx 18\\cdot\\frac{4{,}7}{17{,}1} \\approx \\mathbf{4{,}95\\text{ V}}$; $V_{B2} \\approx 18\\cdot\\frac{4{,}7 + 5{,}6}{17{,}1} \\approx \\mathbf{10{,}84\\text{ V}}$.<br/>
              $V_{E1} = V_{B1} - 0{,}7 = 4{,}25\\text{ V} \\Rightarrow \\mathbf{I_{E1} = \\frac{4{,}25}{1{,}1} \\approx 3{,}86\\text{ mA} \\approx I_{C1} \\approx I_{E2} \\approx I_{C2}}$.<br/>
              $V_{C1} = V_{E2} = V_{B2} - 0{,}7 = 10{,}14\\text{ V} \\Rightarrow \\mathbf{V_{CE1} = 10{,}14 - 4{,}25 = 5{,}89\\text{ V}}$.<br/>
              $V_{C2} = 18 - 3{,}86\\times 1{,}8 = 11{,}05\\text{ V} \\Rightarrow \\mathbf{V_{CE2} = V_{C2} - V_{E2} = 11{,}05 - 10{,}14 = 0{,}91\\text{ V}}$ (cả 2 BJT khuếch đại).</div>
              <div><strong>d) Mạch tương đương AC tín hiệu nhỏ:</strong></div>
              ${CS3_AC_SVG_14}
              <div><strong>e) Tính $A_v, V_o, Z_{\\text{in}}, Z_{\\text{out}}$:</strong><br/>
              $r_{e1} = r_{e2} = \\frac{26}{3{,}86} \\approx \\mathbf{6{,}73\\,\\Omega}$; $\\beta r_{e1} = 1{,}35\\text{ k}\\Omega$.<br/>
              • $A_{v1} = -\\frac{r_{e2}}{r_{e1}} = \\mathbf{-1}$; $A_{v2} = +\\frac{R_C}{r_{e2}} = +\\frac{1800}{6{,}73} \\approx \\mathbf{+267{,}3}$.<br/>
              • $\\mathbf{A_v = A_{v1}A_{v2} \\approx -267{,}3}$; nếu $V_i = 10\\text{ mV} \\Rightarrow \\mathbf{V_o \\approx -2{,}67\\text{ V}}$; $\\mathbf{Z_{\\text{in}} = R_{B3}\\parallel R_{B2}\\parallel \\beta r_{e1} \\approx 0{,}88\\text{ k}\\Omega}$; $\\mathbf{Z_{\\text{out}} = R_C = 1{,}8\\text{ k}\\Omega}$.</div>
            </div>
          `
        }
      ]
    },

    /* ==================== TRANG 2: CÂU 2 (OP-AMP NHIỀU TẦNG — 4 MẠCH) ==================== */
    {
      title: "CHEATSHEET 3 · LỜI GIẢI CHI TIẾT ĐỀ GV D25VT02 — TRANG 2/4: CÂU 2 (OP-AMP NHIỀU TẦNG)",
      badge: "Trang 2 / 4 · Câu 2",
      col1: [
        {
          id: "cs3_2_1",
          title: "CÂU 2 · MẠCH 2.1 — 3 tầng Op-Amp nối tiếp (Tính V₀)",
          html: `
            ${CS3_IMG("gv_2_1", "Câu 2 · Mạch 2.1 (3 tầng Op-Amp)")}
            <div class="cs3-body">
              <div><strong>Lời giải tự luận chuẩn:</strong> Giả thiết cả 3 KĐTT đều lý tưởng và có hồi tiếp âm nên dòng vào bằng không ($I_+ = I_- = 0$) và $U_+ = U_-$. Gọi điện áp ngõ ra các tầng là $V_{o1}, V_{o2}, V_o$:</div>
              <div><strong>Bước 1 — Tầng 1 (KĐ không đảo):</strong><br/>
              Có $U_{+1} = V_1 \\Rightarrow U_{-1} = V_1$. Viết KCL tại nút $(-)$ tầng 1:<br/>
              $\\dfrac{0 - V_1}{18\\text{k}} + \\dfrac{V_{o1} - V_1}{510\\text{k}} = 0 \\Rightarrow V_{o1} = \\left(1 + \\dfrac{510}{18}\\right)V_1 \\Rightarrow A_{v1} = 1 + \\dfrac{510}{18} \\approx \\mathbf{29{,}333}$.</div>
              <div><strong>Bước 2 — Tầng 2 (KĐ đảo):</strong><br/>
              Cửa $(+)$ nối đất $\\Rightarrow U_{-2} = U_{+2} = 0$. Viết KCL tại nút $(-)$ tầng 2:<br/>
              $\\dfrac{V_{o1} - 0}{22\\text{k}} + \\dfrac{V_{o2} - 0}{680\\text{k}} = 0 \\Rightarrow V_{o2} = -\\dfrac{680}{22}V_{o1} \\Rightarrow A_{v2} = -\\dfrac{680}{22} \\approx \\mathbf{-30{,}909}$.</div>
              <div><strong>Bước 3 — Tầng 3 (KĐ đảo):</strong><br/>
              Cửa $(+)$ nối đất $\\Rightarrow U_{-3} = U_{+3} = 0$. Viết KCL tại nút $(-)$ tầng 3:<br/>
              $\\dfrac{V_{o2}}{33\\text{k}} + \\dfrac{V_o}{750\\text{k}} = 0 \\Rightarrow V_o = -\\dfrac{750}{33}V_{o2} \\Rightarrow A_{v3} = -\\dfrac{750}{33} \\approx \\mathbf{-22{,}727}$.</div>
              <div><strong>Bước 4 — Hệ số khuếch đại toàn mạch &amp; $V_o$:</strong><br/>
              $A_v = A_{v1}\\cdot A_{v2}\\cdot A_{v3} = 29{,}333\\times(-30{,}909)\\times(-22{,}727) \\approx \\mathbf{+20\\,606{,}1}$.<br/>
              $\\mathbf{V_o = A_v\\cdot V_1 = 20\\,606{,}1\\times 20\\times 10^{-6} \\approx 0{,}412\\text{ V}}$ ($412{,}1\\text{ mV}$).</div>
            </div>
          `
        },
        {
          id: "cs3_2_2",
          title: "CÂU 2 · MẠCH 2.2 — Lặp áp (IC₁) + Cộng đảo (IC₂, IC₃)",
          html: `
            ${CS3_IMG("gv_2_2", "Câu 2 · Mạch 2.2 (3 IC Op-Amp)")}
            <div class="cs3-body">
              <div><strong>Lời giải tự luận chuẩn:</strong> Giả thiết $IC_1, IC_2, IC_3$ là KĐTT lý tưởng có hồi tiếp âm nên $I_+ = I_- = 0$ và $U_+ = U_-$.</div>
              <div><strong>Bước 1 — Tìm $U_{ra1}$ (tại $IC_1$ — mạch lặp điện áp):</strong><br/>
              Cửa $(+)$ nối với $U_2 \\Rightarrow U_{+1} = U_2$. Ngõ ra $U_{ra1}$ nối trực tiếp về cửa $(-)$ nên $U_{-1} = U_{ra1}$.<br/>
              Vì $U_{-1} = U_{+1} \\Rightarrow \\mathbf{U_{ra1} = U_2}$.</div>
              <div><strong>Bước 2 — Tìm $U_{ra2}$ (tại $IC_2$ — mạch cộng đảo):</strong><br/>
              Cửa $(+)$ nối đất $\\Rightarrow U_{-2} = U_{+2} = 0$ (đất ảo). Viết KCL tại nút $(-)$ của $IC_2$:<br/>
              $\\dfrac{U_1 - 0}{R_1} + \\dfrac{U_2 - 0}{R_2} + \\dfrac{U_{ra2} - 0}{R_3} = 0 \\Rightarrow \\dfrac{U_{ra2}}{R_3} = -\\left(\\dfrac{U_1}{R_1} + \\dfrac{U_2}{R_2}\\right)$<br/>
              $\\Rightarrow \\mathbf{U_{ra2} = -R_3\\left(\\dfrac{U_1}{R_1} + \\dfrac{U_2}{R_2}\\right)}$.</div>
              <div><strong>Bước 3 — Tìm $U_{ra}$ (tại $IC_3$ — mạch cộng đảo):</strong><br/>
              Cửa $(+)$ nối đất $\\Rightarrow U_{-3} = U_{+3} = 0$. Viết KCL tại nút $(-)$ của $IC_3$:<br/>
              $\\dfrac{U_{ra2} - 0}{R_4} + \\dfrac{U_{ra1} - 0}{R_5} + \\dfrac{U_{ra} - 0}{R_6} = 0 \\Rightarrow \\mathbf{U_{ra} = -R_6\\left(\\dfrac{U_{ra2}}{R_4} + \\dfrac{U_{ra1}}{R_5}\\right)}$.</div>
              <div><strong>Bước 4 — Thế $U_{ra1}, U_{ra2}$ vào $U_{ra}$:</strong><br/>
              $U_{ra} = -R_6\\left[-\\dfrac{R_3}{R_4}\\left(\\dfrac{U_1}{R_1} + \\dfrac{U_2}{R_2}\\right) + \\dfrac{U_2}{R_5}\\right] = \\mathbf{\\dfrac{R_3 R_6}{R_1 R_4}U_1 + \\left(\\dfrac{R_3 R_6}{R_2 R_4} - \\dfrac{R_6}{R_5}\\right)U_2}$.</div>
            </div>
          `
        }
      ],
      col2: [
        {
          id: "cs3_2_3",
          title: "CÂU 2 · MẠCH 2.3 — IC₁ đảo → chia nhánh IC₂ đảo & IC₃ không đảo",
          html: `
            ${CS3_IMG("gv_2_3", "Câu 2 · Mạch 2.3 (Chia 2 nhánh)")}
            <div class="cs3-body">
              <div><strong>Lời giải tự luận chuẩn:</strong> Giả thiết $IC_1, IC_2, IC_3$ là KĐTT lý tưởng có hồi tiếp âm nên $I_+ = I_- = 0$ và $U_+ = U_-$. Gọi áp ngõ ra $IC_1$ là $U_{1o}$, áp tại nút chia nhánh sau $R_3$ là $V_x$:</div>
              <div><strong>Bước 1 — Xét $IC_1$ (KĐ đảo):</strong><br/>
              Cửa $(+)$ nối đất $\\Rightarrow U_{-1} = U_{+1} = 0$. Viết KCL tại nút $(-)$ của $IC_1$:<br/>
              $\\dfrac{U_v - 0}{R_1} + \\dfrac{U_{1o} - 0}{R_2} = 0 \\Rightarrow U_{1o} = -\\dfrac{R_2}{R_1}U_v$.</div>
              <div><strong>Bước 2 — Tìm điện áp nút chia nhánh $V_x$:</strong><br/>
              Tại $IC_2$, cửa $(+)$ nối đất $\\Rightarrow U_{-2} = 0$ (đất ảo). Tại $IC_3$, dòng vào cửa $(+)$ bằng $0$ ($I_{+3} = 0$).<br/>
              Viết KCL tại nút $V_x$: $\\dfrac{V_x - U_{1o}}{R_3} + \\dfrac{V_x - 0}{R_4} + 0 = 0 \\Rightarrow V_x\\left(\\dfrac{1}{R_3} + \\dfrac{1}{R_4}\\right) = \\dfrac{U_{1o}}{R_3}$<br/>
              $\\Rightarrow V_x = U_{1o}\\cdot\\dfrac{R_4}{R_3 + R_4} = -\\dfrac{R_2 R_4}{R_1(R_3 + R_4)}U_v$.</div>
              <div><strong>Bước 3 — Tìm $U_{ra1}$ (tại $IC_2$ — KĐ đảo):</strong><br/>
              Viết KCL tại nút $(-)$ của $IC_2$ ($U_{-2} = 0$):<br/>
              $\\dfrac{V_x - 0}{R_4} + \\dfrac{U_{ra1} - 0}{R_5} = 0 \\Rightarrow U_{ra1} = -\\dfrac{R_5}{R_4}V_x = \\mathbf{+\\dfrac{R_2 R_5}{R_1(R_3 + R_4)}U_v}$.</div>
              <div><strong>Bước 4 — Tìm $U_{ra2}$ (tại $IC_3$ — KĐ không đảo):</strong><br/>
              Có $U_{+3} = V_x \\Rightarrow U_{-3} = V_x$. Viết KCL tại nút $(-)$ của $IC_3$:<br/>
              $\\dfrac{0 - V_x}{R_7} + \\dfrac{U_{ra2} - V_x}{R_6} = 0 \\Rightarrow U_{ra2} = \\left(1 + \\dfrac{R_6}{R_7}\\right)V_x = \\mathbf{-\\left(1 + \\dfrac{R_6}{R_7}\\right)\\dfrac{R_2 R_4}{R_1(R_3 + R_4)}U_v}$.</div>
            </div>
          `
        },
        {
          id: "cs3_2_4",
          title: "CÂU 2 · MẠCH 2.4 — IC₁ không đảo (R₂, R₃) + IC₂ cộng đảo với U₂",
          html: `
            ${CS3_IMG("gv_2_4", "Câu 2 · Mạch 2.4 (2 IC Op-Amp)")}
            <div class="cs3-body">
              <div><strong>Lời giải tự luận chuẩn:</strong> Giả thiết $IC_1, IC_2$ là KĐTT lý tưởng có hồi tiếp âm nên $I_+ = I_- = 0$ và $U_+ = U_-$.</div>
              <div><strong>Bước 1 — Tìm $U_{ra1}$ (tại $IC_1$ — mạch KĐ không đảo):</strong><br/>
              • Do $I_{+1} = 0$ nên không có dòng qua $R_1 \\Rightarrow$ không có sụt áp trên $R_1 \\Rightarrow U_{+1} = U_1$.<br/>
              • Vì $IC_1$ có hồi tiếp âm qua cầu $R_2, R_3$ nên $U_{-1} = U_{+1} = U_1$.<br/>
              • Viết KCL tại nút $(-)$ của $IC_1$ (điểm giữa $R_2$ và $R_3$):<br/>
              $\\dfrac{0 - U_1}{R_3} + \\dfrac{U_{ra1} - U_1}{R_2} = 0 \\Rightarrow \\dfrac{U_{ra1}}{R_2} = U_1\\left(\\dfrac{1}{R_2} + \\dfrac{1}{R_3}\\right) \\Rightarrow \\mathbf{U_{ra1} = \\left(1 + \\dfrac{R_2}{R_3}\\right)U_1}$.</div>
              <div><strong>Bước 2 — Tìm $U_{ra}$ (tại $IC_2$ — mạch cộng đảo):</strong><br/>
              • Cửa $(+)$ của $IC_2$ nối đất $\\Rightarrow U_{-2} = U_{+2} = 0$ (đất ảo).<br/>
              • Viết KCL tại nút $(-)$ của $IC_2$:<br/>
              $\\dfrac{U_{ra1} - 0}{R_4} + \\dfrac{U_2 - 0}{R_5} + \\dfrac{U_{ra} - 0}{R_6} = 0 \\Rightarrow \\mathbf{U_{ra} = -R_6\\left(\\dfrac{U_{ra1}}{R_4} + \\dfrac{U_2}{R_5}\\right)}$.</div>
              <div><strong>Bước 3 — Thế $U_{ra1}$ vào $U_{ra}$:</strong><br/>
              $\\mathbf{U_{ra} = -\\dfrac{R_6}{R_4}\\left(1 + \\dfrac{R_2}{R_3}\\right)U_1 - \\dfrac{R_6}{R_5}U_2}$.</div>
            </div>
          `
        }
      ]
    },

    /* ==================== TRANG 3: CÂU 3 (MẠCH TẠO DAO ĐỘNG — 4 BÀI) ==================== */
    {
      title: "CHEATSHEET 3 · LỜI GIẢI CHI TIẾT ĐỀ GV D25VT02 — TRANG 3/4: CÂU 3 (MẠCH DAO ĐỘNG)",
      badge: "Trang 3 / 4 · Câu 3",
      col1: [
        {
          id: "cs3_3_1",
          title: "CÂU 3 · BÀI 3.1 — Dao động Cầu Wien cơ bản",
          html: `
            ${CS3_IMG("gv_3_1", "Câu 3 · Bài 3.1 (Cầu Wien)")}
            <div class="cs3-body">
              <div><strong>Đề bài:</strong> $R = 36\\text{ k}\\Omega$, $C = 10\\text{ nF}$, $R_1 = 63\\text{ k}\\Omega$. Tính $f_0$ và $R_N$.</div>
              <div><strong>a) Xác định tần số dao động $f_0$:</strong><br/>
              Với mạch dao động cầu Wien gồm 2 nhánh RC nối tiếp và song song giống nhau ($R_a = R_b = R,\; C_a = C_b = C$), điều kiện cân bằng pha $\\varphi_\\beta = 0^\\circ$ xảy ra tại:<br/>
              $$f_0 = \\frac{1}{2\\pi R C} = \\frac{1}{2\\pi \\times 36\\times 10^3 \\times 10\\times 10^{-9}} \\approx \\mathbf{442{,}10\\text{ Hz}}$$</div>
              <div><strong>b) Tính trị số $R_N$ khi $R_1 = 63\\text{ k}\\Omega$:</strong><br/>
              Tại $f_0$, hệ số hồi tiếp dương của cầu Wien là $\\beta(f_0) = \\dfrac{1}{3}$.<br/>
              Điều kiện cân bằng biên độ (Barkhausen): $|K_u \\cdot \\beta| \\ge 1 \\Leftrightarrow K_u \\ge 3$.<br/>
              Op-Amp mắc khuếch đại không đảo có $K_u = 1 + \\dfrac{R_N}{R_1}$, suy ra:<br/>
              $$1 + \\frac{R_N}{R_1} \\ge 3 \\Leftrightarrow \\frac{R_N}{R_1} \\ge 2 \\Rightarrow R_N \\ge 2 R_1 = 2 \\times 63 = \\mathbf{126\\text{ k}\\Omega}$$</div>
            </div>
          `
        },
        {
          id: "cs3_3_2",
          title: "CÂU 3 · BÀI 3.2 — Dao động di pha RC 3 khâu dùng FET",
          html: `
            ${CS3_IMG("gv_3_2", "Câu 3 · Bài 3.2 (Di pha RC FET)")}
            <div class="cs3-body">
              <div><strong>Đề bài:</strong> $g_m = 8\\text{ mS}$, $r_{ds} = 50\\text{ k}\\Omega$, $R = 20\\text{ k}\\Omega$, $f_0 = 1000\\text{ Hz}$. Tìm $C$ và $R_D$.</div>
              <div><strong>a) Xác định trị số tụ $C$ để mạch dao động ở $f_0 = 1000\\text{ Hz}$:</strong><br/>
              Tầng khuếch đại FET mắc nguồn chung (CS) đảo pha $180^\\circ$, nên mạng di pha RC 3 khâu phải quay pha thêm $180^\\circ$ (tổng $360^\\circ$). Tần số dao động:<br/>
              $$f_0 = \\frac{1}{2\\pi R C \\sqrt{6}} \\Rightarrow C = \\frac{1}{2\\pi f_0 R \\sqrt{6}} = \\frac{1}{2\\pi \\times 1000 \\times 20\\times 10^3 \\times \\sqrt{6}} \\approx \\mathbf{3{,}25\\text{ nF}}$$</div>
              <div><strong>b) Tính trị số điện trở $R_D$:</strong><br/>
              Tại $f_0$, hệ số suy hao của mạng RC 3 khâu là $|\\beta| = \\dfrac{1}{29} \\Rightarrow$ điều kiện dao động $|A_v| \\ge 29$.<br/>
              Độ lợi áp tầng FET nguồn chung (có xét $r_{ds}$): $|A_v| = g_m (R_D \\parallel r_{ds}) \\ge 29$.<br/>
              $$R_D \\parallel r_{ds} \\ge \\frac{29}{g_m} = \\frac{29}{8\\times 10^{-3}} = 3{,}625\\text{ k}\\Omega$$<br/>
              Ta có $\\dfrac{1}{R_D} + \\dfrac{1}{r_{ds}} \\le \\dfrac{1}{3{,}625} \\Rightarrow \\dfrac{1}{R_D} \\le \\dfrac{1}{3{,}625} - \\dfrac{1}{50} \\Rightarrow \\mathbf{R_D \\ge 3{,}91\\text{ k}\\Omega}$.</div>
            </div>
          `
        }
      ],
      col2: [
        {
          id: "cs3_3_3",
          title: "CÂU 3 · BÀI 3.3 — Cầu Wien có Diode ổn định biên độ D₁, D₂",
          html: `
            ${CS3_IMG("gv_3_3", "Câu 3 · Bài 3.3 (Cầu Wien + Diode)")}
            <div class="cs3-body">
              <div><strong>Đề bài:</strong> $R_1 = 22\\text{ k}\\Omega$, $R = 5{,}1\\text{ k}\\Omega$, $f_0$ thay đổi từ $100\\text{ Hz}$ đến $2000\\text{ Hz}$.</div>
              <div><strong>a) Tính $R_N$ &amp; giải thích tác dụng của $D_1, D_2$:</strong><br/>
              • Để mạch tự khởi động dao động: $K_u = 1 + \\dfrac{R_N}{R_1} \\gt 3 \\Rightarrow \\mathbf{R_N \\ge 2 R_1 = 2\\times 22 = 44\\text{ k}\\Omega}$ (chọn thực tế $R_N = 47\\text{ k}\\Omega$).<br/>
              • <strong>Tác dụng của 2 diode $D_1, D_2$ mắc song song ngược với $R_N$:</strong> <strong>Tự động ổn định biên độ dao động và giảm méo dạng sóng sin</strong>. Khi biên độ ngõ ra tăng lớn làm sụt áp trên $R_N$ vượt ngưỡng dẫn ($\\approx 0{,}7\\text{ V}$), $D_1$ dẫn ở bán kỳ dương và $D_2$ dẫn ở bán kỳ âm, nối song song điện trở thuận nhỏ vào $R_N$ $\\to$ làm giảm điện trở hồi tiếp tương đương $R_{N,\\text{td}}$ $\\to$ giảm $K_u$ về đúng $3$, giữ dao động sin ổn định không bị xén ngọn bão hòa.</div>
              <div><strong>b) Khoảng biến đổi của tụ $C$ ($C = \\dfrac{1}{2\\pi f_0 R}$):</strong><br/>
              • Tại $f_{\\min} = 100\\text{ Hz}$: $C_{\\max} = \\dfrac{1}{2\\pi \\times 100 \\times 5{,}1\\times 10^3} \\approx \\mathbf{312{,}07\\text{ nF}}$ ($0{,}312\\,\\mu\\text{F}$).<br/>
              • Tại $f_{\\max} = 2000\\text{ Hz}$: $C_{\\min} = \\dfrac{1}{2\\pi \\times 2000 \\times 5{,}1\\times 10^3} \\approx \\mathbf{15{,}60\\text{ nF}}$.<br/>
              Vậy tụ $C$ cần biến thiên từ $\\mathbf{15{,}60\\text{ nF}}$ đến $\\mathbf{312{,}07\\text{ nF}}$.</div>
            </div>
          `
        },
        {
          id: "cs3_3_4",
          title: "CÂU 3 · BÀI 3.4 — Dao động 3 điểm điện cảm (Hartley)",
          html: `
            ${CS3_IMG("gv_3_4", "Câu 3 · Bài 3.4 (Hartley)")}
            <div class="cs3-body">
              <div><strong>Đề bài:</strong> Mạch dao động 3 điểm điện cảm Hartley, $L = L_1 + L_2 = 0{,}1\\text{ mH}$.</div>
              <div><strong>a) Xác định tần số dao động $f_0$ khi $C = 0{,}47\\,\\mu\\text{F}$:</strong><br/>
              Tần số cộng hưởng của khung dao động LC:<br/>
              $$f_0 = \\frac{1}{2\\pi\\sqrt{L C}} = \\frac{1}{2\\pi\\sqrt{0{,}1\\times 10^{-3} \\times 0{,}47\\times 10^{-6}}} \\approx \\mathbf{23{,}22\\text{ kHz}}$$</div>
              <div><strong>b) Khoảng biến thiên của tụ $C$ để $f_0$ từ $12\\text{ kHz}$ đến $120\\text{ kHz}$:</strong><br/>
              Từ $f_0 = \\dfrac{1}{2\\pi\\sqrt{LC}} \\Rightarrow C = \\dfrac{1}{(2\\pi f_0)^2 L}$:<br/>
              • Tại $f_{\\min} = 12\\text{ kHz}$:<br/>
              $C_{\\max} = \\dfrac{1}{(2\\pi \\times 12\\times 10^3)^2 \\times 0{,}1\\times 10^{-3}} \\approx \\mathbf{1{,}759\\,\\mu\\text{F}}$.<br/>
              • Tại $f_{\\max} = 120\\text{ kHz}$ (tần số tăng 10 lần $\\Rightarrow C$ giảm $10^2 = 100$ lần):<br/>
              $C_{\\min} = \\dfrac{1{,}759\\,\\mu\\text{F}}{100} = \\mathbf{17{,}59\\text{ nF}}$.<br/>
              Vậy $C$ biến thiên trong khoảng $\\mathbf{[17{,}59\\text{ nF};\\; 1{,}759\\,\\mu\\text{F}]}$.</div>
            </div>
          `
        }
      ]
    },

    /* ==================== TRANG 4: CÂU 4 (CHUYỂN ĐỔI DAC & ADC — 4 BÀI) ==================== */
    {
      title: "CHEATSHEET 3 · LỜI GIẢI CHI TIẾT ĐỀ GV D25VT02 — TRANG 4/4: CÂU 4 (DAC & ADC)",
      badge: "Trang 4 / 4 · Câu 4",
      col1: [
        {
          id: "cs3_4_1",
          title: "CÂU 4 · BÀI 4.1 — DAC thang điện trở trọng số 4-bit",
          html: `
            ${CS3_IMG("gv_4_1", "Câu 4 · Bài 4.1 (DAC 4-bit)")}
            <div class="cs3-body">
              <div><strong>Đề bài:</strong> $N = 4\\text{ bit}$, $R_N = R = 20\\text{ k}\\Omega$, $U_{ch} = 4\\text{ V}$.</div>
              <div><strong>Công thức mạch cộng đảo trọng số nhị phân:</strong><br/>
              $$U_A = -U_{ch}\\cdot R_N\\left(\\frac{b_1}{R} + \\frac{b_2}{2R} + \\frac{b_3}{4R} + \\frac{b_4}{8R}\\right) = -U_{ch}\\frac{R_N}{8R}(8b_1 + 4b_2 + 2b_3 + b_4)$$</div>
              <div><strong>a) Xác định $1\\,U_{\\text{LSB}}$ và tính $U_A$:</strong><br/>
              • Bit có nghĩa nhỏ nhất (ứng với $U_D = 0001_2$):<br/>
              $|1\\,U_{\\text{LSB}}| = U_{ch}\\cdot\\dfrac{R_N}{8R} = 4\\cdot\\dfrac{20}{160} = \\mathbf{0{,}5\\text{ V}}$ (vì Op-Amp đảo nên $\\mathbf{U_{\\text{LSB}} = -0{,}5\\text{ V}}$).<br/>
              • Khi $U_D = 0110_2 = 0\\cdot 8 + 1\\cdot 4 + 1\\cdot 2 + 0\\cdot 1 = 6_{10}$:<br/>
              $\\mathbf{U_A = 6 \\times (-0{,}5) = -3{,}0\\text{ V}}$ (độ lớn $3\\text{ V}$).<br/>
              • Khi $U_D = 0011_2 = 0\\cdot 8 + 0\\cdot 4 + 1\\cdot 2 + 1\\cdot 1 = 3_{10}$:<br/>
              $\\mathbf{U_A = 3 \\times (-0{,}5) = -1{,}5\\text{ V}}$ (độ lớn $1{,}5\\text{ V}$).</div>
              <div><strong>b) Tính điện áp toàn thang ($U_{FS}$, ứng với $U_D = 1111_2 = 15_{10}$):</strong><br/>
              $$U_{FS} = (2^4 - 1)\\cdot U_{\\text{LSB}} = 15 \\times (-0{,}5) = \\mathbf{-7{,}5\\text{ V}} \\quad (\\text{độ lớn } 7{,}5\\text{ V})$$</div>
            </div>
          `
        },
        {
          id: "cs3_4_2",
          title: "CÂU 4 · BÀI 4.2 — DAC 8-bit dùng IC DA806 (DAC0808)",
          html: `
            ${CS3_IMG("gv_4_2", "Câu 4 · Bài 4.2 (DAC 8-bit DA806)")}
            <div class="cs3-body">
              <div><strong>Đề bài:</strong> $N = 8\\text{ bit}$, $R_{14} = R_{15} = R_N = R = 10\\text{ k}\\Omega$, $U_{\\text{REF}} = U_{ch} = 5\\text{ V}$.</div>
              <div><strong>Công thức IC DA806 kết hợp tầng chuyển dòng–áp Op-Amp:</strong><br/>
              $$U_A = U_{\\text{REF}}\\frac{R_N}{R_{14}}\\left(\\frac{A_1}{2} + \\frac{A_2}{4} + \\dots + \\frac{A_8}{256}\\right) = \\frac{U_{\\text{REF}}}{2^8}\\cdot D_{10} \\quad (D_{10} \\in [0, 255])$$</div>
              <div><strong>a) Xác định bit có nghĩa nhỏ nhất $1\\,U_{\\text{LSB}}$:</strong><br/>
              $$1\\,U_{\\text{LSB}} = \\frac{U_{\\text{REF}}}{2^8} = \\frac{5}{256} \\approx \\mathbf{19{,}53\\text{ mV}} \\quad (0{,}01953\\text{ V})$$</div>
              <div><strong>b) Xác định điện áp toàn thang ($D_{10} = 2^8 - 1 = 255$):</strong><br/>
              $$U_{FS} = (2^8 - 1)\\cdot 1\\,U_{\\text{LSB}} = \\frac{255}{256}\\times 5 \\approx \\mathbf{4{,}98\\text{ V}}$$
              <em>(Ghi chú: Hình gốc ghi $U_{\\text{REF}} = 5{,}12\\text{ V}$; nếu đề thi lấy $5{,}12\\text{ V}$ thì $1\\,U_{\\text{LSB}} = 5{,}12/256 = 20\\text{ mV}$ và $U_{FS} = 5{,}10\\text{ V}$.)</em></div>
            </div>
          `
        }
      ],
      col2: [
        {
          id: "cs3_4_3",
          title: "CÂU 4 · BÀI 4.3 — Chuyển đổi AD tiệm cận / bộ đếm xung 4-bit",
          html: `
            ${CS3_IMG("gv_4_3", "Câu 4 · Bài 4.3 (ADC 4-bit)")}
            <div class="cs3-body">
              <div><strong>Đề bài:</strong> $N = 4\\text{ bit}$, $U_{A\\max} = 6\\text{ V}$. Tìm mã nhị phân $U_D$ cho $U_A = 6\\text{ V}$ và $U_A = 1{,}75\\text{ V}$.</div>
              <div><strong>Bước 1 — Bước lượng tử (độ phân giải):</strong><br/>
              Với $N = 4\\text{ bit}$, số mức chuyển đổi từ $0000_2$ đến $1111_2$ là $2^4 - 1 = 15$ bước:<br/>
              $$1\\,U_{\\text{LSB}} = \\Delta U = \\frac{U_{A\\max}}{2^4 - 1} = \\frac{6}{15} = \\mathbf{0{,}4\\text{ V}}$$</div>
              <div><strong>Bước 2 — Trường hợp $U_A = 6\\text{ V}$:</strong><br/>
              Số bước $k = \\dfrac{6}{0{,}4} = 15_{10} \\Rightarrow \\mathbf{U_D = 1111_2}$.</div>
              <div><strong>Bước 3 — Trường hợp $U_A = 1{,}75\\text{ V}$:</strong><br/>
              Ta có $k = \\dfrac{1{,}75}{0{,}4} = 4{,}375$. Theo nguyên lý bộ đếm xung (cổng AND mở khi $U_M \\lt U_A$, khóa dừng đếm ngay khi $U_M \\ge U_A$):<br/>
              • Xung 1 ($0001$): $U_M = 0{,}4\\text{ V} \\lt 1{,}75\\text{ V}$ (đếm tiếp)<br/>
              • Xung 2 ($0010$): $U_M = 0{,}8\\text{ V} \\lt 1{,}75\\text{ V}$ (đếm tiếp)<br/>
              • Xung 3 ($0011$): $U_M = 1{,}2\\text{ V} \\lt 1{,}75\\text{ V}$ (đếm tiếp)<br/>
              • Xung 4 ($0100$): $U_M = 1{,}6\\text{ V} \\lt 1{,}75\\text{ V}$ (đếm tiếp)<br/>
              • Xung 5 ($0101$): $U_M = 2{,}0\\text{ V} \\ge 1{,}75\\text{ V}$ $\\to$ <strong>khóa cổng AND, dừng đếm</strong> $\\Rightarrow \\mathbf{U_D = 0101_2}$ <em>(nếu làm tròn gần nhất thì $4_{10} = \\mathbf{0100_2}$)</em>.</div>
            </div>
          `
        },
        {
          id: "cs3_4_4",
          title: "CÂU 4 · BÀI 4.4 — Lấy mẫu Nyquist & Độ rộng bit ADC 8-bit",
          html: `
            <div class="cs3-body">
              <div><strong>Đề bài:</strong> Tín hiệu $U_A$ có tần số từ $0$ đến $f_{\\max} = 2{,}5\\text{ kHz}$. Tốc độ lấy mẫu thực tế lớn hơn tần số lấy mẫu cực tiểu lý thuyết $50\\%$. Sử dụng ADC $N = 8\\text{ bit}$.</div>
              <div><strong>a) Xác định tần số lấy mẫu $f_s$ và chu kỳ lấy mẫu $T_s$:</strong><br/>
              • Theo định lý lấy mẫu Nyquist, tần số lấy mẫu cực tiểu lý thuyết:<br/>
              $$f_{s,\\min} = 2 f_{\\max} = 2 \\times 2{,}5 = \\mathbf{5\\text{ kHz}}$$<br/>
              • Tần số lấy mẫu thực tế (lớn hơn $50\\%$):<br/>
              $$f_s = (1 + 50\\%)\\,f_{s,\\min} = 1{,}5 \\times 5 = \\mathbf{7{,}5\\text{ kHz}} \\quad (7500\\text{ Hz})$$<br/>
              • Chu kỳ lấy mẫu:<br/>
              $$T_s = \\frac{1}{f_s} = \\frac{1}{7500} \\approx \\mathbf{133{,}33\\,\\mu\\text{s}} \\quad (0{,}1333\\text{ ms})$$</div>
              <div><strong>b) Xác định độ rộng mỗi bit ($N = 8\\text{ bit}$):</strong><br/>
              • Trong mỗi chu kỳ lấy mẫu $T_s$ truyền mã hóa $N = 8\\text{ bit}$, tốc độ bit $R_b = N\\cdot f_s = 8\\times 7{,}5 = 60\\text{ kbps}$.<br/>
              • Độ rộng (thời gian) của mỗi bit:<br/>
              $$T_b = \\frac{T_s}{N} = \\frac{133{,}33\\,\\mu\\text{s}}{8} \\approx \\mathbf{16{,}67\\,\\mu\\text{s}}$$</div>
            </div>
          `
        }
      ]
    }
  ]
};
