/* ==================== BỘ SINH BÀI TẬP NGẪU NHIÊN 6 DẠNG (ELE13105) ==================== */

const genState = {
  subTab: { d1: "m1", d2: "m1", d3: "m1", d4: "m1", d5: "m1", d6: "m1" },
  stepCount: {},
  cache: {},
  checkMsg: {}
};

function _pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function _fmt(v, d = 2) { return Number(v.toFixed(d)).toString().replace(".", "{,}"); }

function genLkdtD1() {
  const VCC = _pick([12, 15, 18, 20, 24]);
  const R1 = _pick([68, 82, 91, 100]); // kOhm
  const R2 = _pick([82, 100, 110, 120]); // kOhm
  const RC = _pick([2.2, 2.7, 3.3, 3.9]); // kOhm
  const RE = _pick([0.33, 0.47, 0.51, 0.68]); // kOhm
  const beta = _pick([60, 75, 80, 100]);
  const VBE = 0.7;
  const RB = R1 + R2;
  const IB_mA = (VCC - VBE) / (RB + (beta + 1) * (RC + RE));
  const IB_uA = IB_mA * 1000;
  const IC_mA = beta * IB_mA;
  const IE_mA = (beta + 1) * IB_mA;
  const VC = VCC - IE_mA * RC;
  const VE = IE_mA * RE;
  const VCE = VC - VE;

  return {
    title: `Bài tự sinh BJT hồi tiếp cực góp ($V_{CC}=${VCC}\\text{V},\\ \\beta=${beta}$)`,
    promptHtml: `
      ${LKDT_SVG.bjt_fb}
      <p>Cho mạch BJT hồi tiếp cực góp như hình vẽ. Biết $V_{CC} = ${VCC}\\text{ V}$, $R_1 = ${R1}\\text{ k}\\Omega$, $R_2 = ${R2}\\text{ k}\\Omega$, $R_C = ${_fmt(RC,1)}\\text{ k}\\Omega$, $R_E = ${Math.round(RE*1000)}\\ \\Omega$, $\\beta = ${beta}$, $V_{BE} = 0{,}7\\text{ V}$.</p>
      <p>Xác định các giá trị một chiều $I_B$ ($\\mu\\text{A}$), $I_C$ (mA), $V_C$ (V) và $V_{CE}$ (V).</p>
    `,
    hintHtml: `Ở chế độ DC, tụ hở mạch nên $R_B = R_1 + R_2 = ${RB}\\text{ k}\\Omega$. Tính $I_B = \\frac{${VCC}-0{,}7}{${RB} + ${beta+1}(${_fmt(RC,1)} + ${_fmt(RE,2)})}$ (đơn vị mA).`,
    steps: [
      { title: "Bước 1: Xác định $R_B$ ở chế độ DC", html: `Tụ điện hở mạch ở DC $\\Rightarrow R_B = R_1 + R_2 = ${R1} + ${R2} = ${RB}\\text{ k}\\Omega$.` },
      { title: "Bước 2: Tính dòng cực gốc $I_B$", html: `$$I_B = \\frac{V_{CC} - V_{BE}}{R_B + (\\beta+1)(R_C + R_E)} = \\frac{${VCC} - 0{,}7}{${RB} + ${beta+1}(${_fmt(RC,1)} + ${_fmt(RE,2)})} \\approx ${_fmt(IB_uA, 2)}\\ \\mu\\text{A}$$` },
      { title: "Bước 3: Tính $I_C$ và $I_E$", html: `$$I_C = \\beta I_B \\approx ${_fmt(IC_mA, 3)}\\text{ mA}, \\qquad I_E = (\\beta+1)I_B \\approx ${_fmt(IE_mA, 3)}\\text{ mA}$$` },
      { title: "Bước 4: Tính $V_C, V_E, V_{CE}$", html: `$$V_C = V_{CC} - I_E R_C \\approx ${_fmt(VC, 2)}\\text{ V}, \\qquad V_E = I_E R_E \\approx ${_fmt(VE, 2)}\\text{ V}, \\qquad V_{CE} = V_C - V_E \\approx ${_fmt(VCE, 2)}\\text{ V}$$` }
    ],
    checkFields: [
      { id: "ib", label: "Dòng $I_B$ ($\\mu\\text{A}$)", expected: IB_uA, tol: 0.8 },
      { id: "vc", label: "Điện áp $V_C$ (V)", expected: VC, tol: 0.2 },
      { id: "vce", label: "Điện áp $V_{CE}$ (V)", expected: VCE, tol: 0.2 }
    ]
  };
}

function genLkdtD2() {
  const VDD = _pick([16, 18, 20]);
  const R2 = 10; // MOhm
  const R1 = _pick([70, 90, 110]); // MOhm
  const RD = _pick([1.5, 1.8, 2.0, 2.2]); // kOhm
  const RS = _pick([0.75, 1.0, 1.2]); // kOhm
  const IDSS = _pick([6, 8, 10]); // mA
  const VP = _pick([-3, -4]); // V
  const VG = VDD * R2 / (R1 + R2);
  // IDSS/VP^2 * x^2 + (-2*IDSS/VP + 1/RS)*x + (IDSS - VG/RS) = 0
  const a = IDSS / (VP * VP);
  const b = -2 * IDSS / VP + 1 / RS;
  const c = IDSS - VG / RS;
  const disc = b * b - 4 * a * c;
  const r1 = (-b + Math.sqrt(disc)) / (2 * a);
  const r2 = (-b - Math.sqrt(disc)) / (2 * a);
  const VGSQ = (r1 > VP && r1 <= 0) ? r1 : r2;
  const IDQ = (VG - VGSQ) / RS;
  const VDS = VDD - IDQ * (RD + RS);

  return {
    title: `Bài tự sinh JFET phân áp ($V_{DD}=${VDD}\\text{V},\\ I_{DSS}=${IDSS}\\text{mA},\\ V_P=${VP}\\text{V}$)`,
    promptHtml: `
      ${LKDT_SVG.jfet_div}
      <p>Cho mạch phân cực JFET kênh N phân áp như hình vẽ: $V_{DD}=${VDD}\\text{ V}$, $R_1=${R1}\\text{ M}\\Omega$, $R_2=${R2}\\text{ M}\\Omega$, $R_D=${_fmt(RD,1)}\\text{ k}\\Omega$, $R_S=${Math.round(RS*1000)}\\ \\Omega$, $I_{DSS}=${IDSS}\\text{ mA}$, $V_P=${VP}\\text{ V}$.</p>
      <p>Xác định $V_{GSQ}$ (V), $I_{DQ}$ (mA) và $V_{DS}$ (V).</p>
    `,
    hintHtml: `$V_G = ${VDD}\\cdot\\frac{${R2}}{${R1+R2}} = ${_fmt(VG,2)}\\text{ V}$. Thế $I_D = \\frac{V_G - V_{GS}}{${_fmt(RS,2)}}$ vào phương trình Shockley rồi chọn nghiệm $V_P < V_{GSQ} \\le 0$.`,
    steps: [
      { title: "Bước 1: Tính điện áp cực cửa $V_G$", html: `$$V_G = V_{DD}\\frac{R_2}{R_1+R_2} = ${VDD}\\cdot\\frac{${R2}}{${R1+R2}} = ${_fmt(VG, 3)}\\text{ V}$$` },
      { title: "Bước 2: Lập phương trình bậc 2 ẩn $V_{GS}$", html: `$$\\frac{${_fmt(VG,3)} - V_{GS}}{${_fmt(RS,2)}} = ${IDSS}\\left(1 - \\frac{V_{GS}}{${VP}}\\right)^2 \\iff ${_fmt(a,3)}V_{GS}^2 + ${_fmt(b,3)}V_{GS} + ${_fmt(c,3)} = 0$$` },
      { title: "Bước 3: Chọn nghiệm $V_{GSQ}$ hợp lệ", html: `Hai nghiệm là $${_fmt(r1,3)}\\text{ V}$ và $${_fmt(r2,3)}\\text{ V}$. Do điều kiện $${VP} < V_{GSQ} \\le 0$, chọn $V_{GSQ} \\approx ${_fmt(VGSQ, 3)}\\text{ V}$.` },
      { title: "Bước 4: Tính $I_{DQ}$ và $V_{DS}$", html: `$$I_{DQ} = \\frac{V_G - V_{GSQ}}{R_S} \\approx ${_fmt(IDQ, 3)}\\text{ mA}, \\qquad V_{DS} = V_{DD} - I_{DQ}(R_D + R_S) \\approx ${_fmt(VDS, 2)}\\text{ V}$$` }
    ],
    checkFields: [
      { id: "vgs", label: "Điện áp $V_{GSQ}$ (V, số âm)", expected: VGSQ, tol: 0.06 },
      { id: "idq", label: "Dòng $I_{DQ}$ (mA)", expected: IDQ, tol: 0.1 },
      { id: "vds", label: "Điện áp $V_{DS}$ (V)", expected: VDS, tol: 0.25 }
    ]
  };
}

function genLkdtD3() {
  const R3 = _pick([10, 20, 30, 40]);
  const R4 = _pick([10, 20]);
  const R5 = _pick([10, 15, 20]);
  const R6 = _pick([10, 15, 20, 30]);
  const R7 = _pick([30, 60]);
  const Uv = _pick([0.5, 1.0, 1.5, 2.0]);
  const g2 = 1 + R3 / R4;
  const Ku = -R7 * (1 / R5 + g2 / R6);
  const Ura = Ku * Uv;

  return {
    title: `Bài tự sinh Op-Amp 3 tầng ($R_3=${R3}\\text{k}, R_4=${R4}\\text{k}, R_5=${R5}\\text{k}, R_6=${R6}\\text{k}, R_7=${R7}\\text{k}$)`,
    promptHtml: `
      ${LKDT_SVG.opamp_3}
      <p>Cho mạch Op-Amp 3 tầng lý tưởng như hình vẽ với $R_3=${R3}\\text{ k}\\Omega$, $R_4=${R4}\\text{ k}\\Omega$, $R_5=${R5}\\text{ k}\\Omega$, $R_6=${R6}\\text{ k}\\Omega$, $R_7=${R7}\\text{ k}\\Omega$ và điện áp vào $U_v = ${_fmt(Uv,1)}\\text{ V}$.</p>
      <p>Tính: a) $U_{ra1}$ và $U_{ra2}$; b) Hệ số khuếch đại tổng $K_u = U_{ra}/U_v$; c) Điện áp ra $U_{ra}$.</p>
    `,
    hintHtml: `$U_{ra1}=U_v$; $U_{ra2}=(1+R_3/R_4)U_v = ${_fmt(g2,2)}U_v$; $IC_3$ là mạch cộng đảo: $U_{ra} = -R_7(U_{ra1}/R_5 + U_{ra2}/R_6)$.`,
    steps: [
      { title: "Bước 1: Tính đầu ra tầng $IC_1$ (Lặp điện áp)", html: `Do $I_{+1}=0$ nên $U_{ra1} = U_v = ${_fmt(Uv,2)}\\text{ V}$.` },
      { title: "Bước 2: Tính đầu ra tầng $IC_2$ (KĐ không đảo)", html: `$$U_{ra2} = \\left(1 + \\frac{R_3}{R_4}\\right)U_v = \\left(1 + \\frac{${R3}}{${R4}}\\right)U_v = ${_fmt(g2,2)}U_v = ${_fmt(g2*Uv,2)}\\text{ V}$$` },
      { title: "Bước 3: Tính hệ số khuếch đại tổng $K_u$", html: `$$K_u = -R_7\\left(\\frac{1}{R_5} + \\frac{${_fmt(g2,2)}}{R_6}\\right) = -${R7}\\left(\\frac{1}{${R5}} + \\frac{${_fmt(g2,2)}}{${R6}}\\right) = ${_fmt(Ku, 2)}$$` },
      { title: "Bước 4: Tính điện áp ra $U_{ra}$", html: `$$U_{ra} = K_u \\cdot U_v = ${_fmt(Ku, 2)} \\times ${_fmt(Uv,1)} = ${_fmt(Ura, 2)}\\text{ V}$$` }
    ],
    checkFields: [
      { id: "ku", label: "Hệ số khuếch đại tổng $K_u$ (số âm)", expected: Ku, tol: 0.1 },
      { id: "ura", label: "Điện áp ra $U_{ra}$ (V)", expected: Ura, tol: 0.1 }
    ]
  };
}

function genLkdtD4() {
  const Rr = _pick([4, 8, 10, 16]);
  const Pra = _pick([8, 10, 12, 16, 20]);
  const Udu = _pick([0.5, 1.0]);
  const beta = _pick([50, 60, 70, 80]);
  const Icm = Math.sqrt(2 * Pra / Rr);
  const Urm = Icm * Rr;
  const UCE0 = Urm + Udu;
  const E = 2 * UCE0;
  const P0 = (E / Math.PI) * Icm;
  const eta = (Pra / P0) * 100;

  return {
    title: `Bài tự sinh KĐCS đẩy-kéo chế độ B ($R_r=${Rr}\\ \\Omega,\\ P_{ra}=${Pra}\\text{W}$)`,
    promptHtml: `
      ${LKDT_SVG.otl_b}
      <p>Cho mạch KĐ công suất đẩy-kéo chế độ B (OTL nguồn đơn) như hình vẽ với $R_r = ${Rr}\\ \\Omega$, $P_{ra} = ${Pra}\\text{ W}$, $\\beta_{\\min} = ${beta}$, $U_{\\text{dư}} = ${_fmt(Udu,1)}\\text{ V}$.</p>
      <p>Tính $I_{cm}$ (A), $U_{CE0}$ (V), nguồn cung cấp $E$ (V) và hiệu suất $\\eta$ (%).</p>
    `,
    hintHtml: `$I_{cm} = \\sqrt{2 P_{ra}/R_r}$, $U_{CE0} = I_{cm}R_r + U_{\\text{dư}}$, $E = 2U_{CE0}$, $P_0 = \\frac{E}{\\pi}I_{cm}$.`,
    steps: [
      { title: "Bước 1: Tính dòng cực đại $I_{cm}$", html: `$$I_{cm} = \\sqrt{\\frac{2 P_{ra}}{R_r}} = \\sqrt{\\frac{2\\times ${Pra}}{${Rr}}} \\approx ${_fmt(Icm, 3)}\\text{ A}, \\qquad I_{bm} = \\frac{I_{cm}}{${beta}} \\approx ${_fmt(Icm*1000/beta, 1)}\\text{ mA}$$` },
      { title: "Bước 2: Tính điện áp tĩnh $U_{CE0}$", html: `$$U_{rm} = I_{cm}R_r \\approx ${_fmt(Urm, 2)}\\text{ V} \\Rightarrow U_{CE0} = U_{rm} + U_{\\text{dư}} \\approx ${_fmt(UCE0, 2)}\\text{ V}$$` },
      { title: "Bước 3: Tính nguồn cung cấp $E$", html: `$$E = 2 U_{CE0} \\approx ${_fmt(E, 2)}\\text{ V}$$` },
      { title: "Bước 4: Tính $P_0$ và hiệu suất $\\eta$", html: `$$P_0 = \\frac{E}{\\pi}I_{cm} \\approx ${_fmt(P0, 2)}\\text{ W} \\Rightarrow \\eta = \\frac{P_{ra}}{P_0} \\approx ${_fmt(eta, 1)}\\%$$` }
    ],
    checkFields: [
      { id: "icm", label: "Dòng cực đại $I_{cm}$ (A)", expected: Icm, tol: 0.05 },
      { id: "uce0", label: "Điện áp $U_{CE0}$ (V)", expected: UCE0, tol: 0.15 },
      { id: "e", label: "Nguồn cung cấp $E$ (V)", expected: E, tol: 0.3 }
    ]
  };
}

function genLkdtD5() {
  const f0 = _pick([500, 1000, 1200, 1500, 2000, 2500, 4000]);
  const C_nF = _pick([10, 22, 47]);
  const R_kOhm = 1 / (2 * Math.PI * f0 * C_nF * 1e-9) / 1000;
  const R1 = _pick([10, 15, 20]);
  const Rf_min = 2 * R1;

  return {
    title: `Bài tự sinh thiết kế Cầu Wien ($f_0=${f0}\\text{ Hz}$, cho trước $C=${C_nF}\\text{ nF}, R_1=${R1}\\text{ k}\\Omega$)`,
    promptHtml: `
      ${LKDT_SVG.wien}
      <p>Thiết kế mạch dao động cầu Wien dùng Op-Amp để tạo sóng sin tần số $f_0 = ${f0}\\text{ Hz}$. Biết chọn tụ $C = ${C_nF}\\text{ nF}$ và điện trở $R_1 = ${R1}\\text{ k}\\Omega$.</p>
      <p>Tính giá trị điện trở $R$ ($\\text{k}\\Omega$) và giá trị tối thiểu $R_{f\\min}$ ($\\text{k}\\Omega$) để mạch tự kích dao động.</p>
    `,
    hintHtml: `Dùng $R = \\frac{1}{2\\pi f_0 C}$ và điều kiện $K_u = 1 + R_f/R_1 \\ge 3 \\Rightarrow R_{f\\min} = 2R_1$.`,
    steps: [
      { title: "Bước 1: Tính điện trở $R$ theo tần số $f_0$", html: `$$R = \\frac{1}{2\\pi f_0 C} = \\frac{1}{2\\pi \\times ${f0} \\times ${C_nF}\\cdot 10^{-9}} \\approx ${_fmt(R_kOhm, 2)}\\text{ k}\\Omega$$` },
      { title: "Bước 2: Áp dụng điều kiện Barkhausen", html: `Tại $f_0$, hệ số hồi tiếp cầu Wien là $\\beta = \\frac{1}{3}$ ($\\varphi_\\beta = 0$). Do đó cần $K_u = 1 + \\dfrac{R_f}{R_1} \\ge 3$.` },
      { title: "Bước 3: Tìm $R_{f\\min}$", html: `$$\\frac{R_f}{R_1} \\ge 2 \\Rightarrow R_{f\\min} = 2 R_1 = ${Rf_min}\\text{ k}\\Omega$$` },
      { title: "Bước 4: Chọn linh kiện thực tế", html: `Chọn $C=${C_nF}\\text{ nF}$, $R \\approx ${_fmt(R_kOhm, 2)}\\text{ k}\\Omega$, $R_1=${R1}\\text{ k}\\Omega$, $R_f$ dùng biến trở lớn hơn $${Rf_min}\\text{ k}\\Omega$ kèm diode hạn biên.` }
    ],
    checkFields: [
      { id: "r", label: "Điện trở $R$ ($\\text{k}\\Omega$)", expected: R_kOhm, tol: 0.15 },
      { id: "rf", label: "Giá trị tối thiểu $R_{f\\min}$ ($\\text{k}\\Omega$)", expected: Rf_min, tol: 0.1 }
    ]
  };
}

function genLkdtD6() {
  const U1 = _pick([15, 16, 18, 20]);
  const Uz = _pick([9, 10, 12]);
  const UBE = 0.6;
  const R1 = _pick([300, 390, 470]);
  const RE = 10; // kOhm
  const Rt = _pick([200, 240, 300]);
  const beta = _pick([49, 50, 60]);
  const U2 = Uz - UBE;
  const IR1_mA = (U1 - Uz) / R1 * 1000;
  const IRE_mA = U2 / RE;
  const IB_nl = IRE_mA / (beta + 1);
  const Iz_nl = IR1_mA - IB_nl;
  const IRt_mA = U2 / Rt * 1000;
  const IE_fl = IRE_mA + IRt_mA;
  const IB_fl = IE_fl / (beta + 1);
  const Iz_fl = IR1_mA - IB_fl;

  return {
    title: `Bài tự sinh Ổn áp BJT + Zener ($U_1=${U1}\\text{V},\\ U_z=${Uz}\\text{V},\\ R_t=${Rt}\\ \\Omega$)`,
    promptHtml: `
      ${LKDT_SVG.zener_bjt}
      <p>Cho mạch ổn áp BJT + Diode Zener như hình vẽ: $U_1 = ${U1}\\text{ V}$, $U_z = ${Uz}\\text{ V}$, $U_{BE} = 0{,}6\\text{ V}$, $R_1 = ${R1}\\ \\Omega$, $R_E = ${RE}\\text{ k}\\Omega$, $R_t = ${Rt}\\ \\Omega$, $\\beta = ${beta}$.</p>
      <p>Tính: a) $U_2$ (V) và $I_{R1}$ (mA); b) Dòng $I_z$ (mA) khi hở tải và khi có tải $R_t$.</p>
    `,
    hintHtml: `$U_2 = U_z - U_{BE} = ${_fmt(U2,1)}\\text{ V}$; $I_{R1} = (U_1-U_z)/R_1$; $I_B = I_E/(\\beta+1)$; $I_z = I_{R1} - I_B$.`,
    steps: [
      { title: "Bước 1: Tính điện áp ra $U_2$ và dòng $I_{R1}$", html: `$$U_2 = U_z - U_{BE} = ${Uz} - 0{,}6 = ${_fmt(U2, 1)}\\text{ V}, \\qquad I_{R1} = \\frac{${U1} - ${Uz}}{${R1}} \\approx ${_fmt(IR1_mA, 2)}\\text{ mA}$$` },
      { title: "Bước 2: Khi hở tải ($R_t = \\infty$)", html: `$$I_E = I_{RE} = \\frac{${_fmt(U2,1)}}{${RE}\\text{ k}\\Omega} = ${_fmt(IRE_mA, 2)}\\text{ mA} \\Rightarrow I_B = \\frac{I_E}{${beta+1}} \\approx ${_fmt(IB_nl, 3)}\\text{ mA}$$` },
      { title: "Bước 3: Dòng Zener khi hở tải", html: `$$I_{z(\\text{hở tải})} = I_{R1} - I_B \\approx ${_fmt(Iz_nl, 2)}\\text{ mA}$$` },
      { title: "Bước 4: Khi có tải $R_t$", html: `$$I_{Rt} = \\frac{${_fmt(U2,1)}}{${Rt}} \\approx ${_fmt(IRt_mA, 2)}\\text{ mA} \\Rightarrow I_E \\approx ${_fmt(IE_fl, 2)}\\text{ mA} \\Rightarrow I_B \\approx ${_fmt(IB_fl, 2)}\\text{ mA} \\Rightarrow I_{z(\\text{có tải})} \\approx ${_fmt(Iz_fl, 2)}\\text{ mA}$$` }
    ],
    checkFields: [
      { id: "u2", label: "Điện áp ra $U_2$ (V)", expected: U2, tol: 0.05 },
      { id: "iz_nl", label: "Dòng $I_z$ khi hở tải (mA)", expected: Iz_nl, tol: 0.2 },
      { id: "iz_fl", label: "Dòng $I_z$ khi có tải (mA)", expected: Iz_fl, tol: 0.2 }
    ]
  };
}

function getOrCreateGen(key) {
  if (!genState.cache[key]) regenerateLkdtDang(key, false);
  return genState.cache[key];
}

function regenerateLkdtDang(key, rerender = true) {
  const map = { d1: genLkdtD1, d2: genLkdtD2, d3: genLkdtD3, d4: genLkdtD4, d5: genLkdtD5, d6: genLkdtD6 };
  if (map[key]) genState.cache[key] = map[key]();
  genState.stepCount[key + "_gen"] = 0;
  genState.checkMsg[key] = "";
  genState.subTab[key] = "gen";
  if (rerender) renderCurrentView();
}

function setDangSubTab(key, tab) {
  genState.subTab[key] = tab;
  if (tab === "gen" && !genState.cache[key]) regenerateLkdtDang(key, false);
  renderCurrentView();
}

function revealNextStep(stepKey, maxSteps) {
  genState.stepCount[stepKey] = Math.min(maxSteps, (genState.stepCount[stepKey] || 0) + 1);
  renderCurrentView();
}

function revealAllSteps(stepKey, maxSteps) {
  const cur = genState.stepCount[stepKey] || 0;
  genState.stepCount[stepKey] = cur >= maxSteps ? 0 : maxSteps;
  renderCurrentView();
}

function verifyLkdtGen(key) {
  const g = genState.cache[key];
  if (!g || !g.checkFields) return;
  let allOk = true;
  const rows = [];
  for (const f of g.checkFields) {
    const el = document.getElementById(`check-${key}-${f.id}`);
    if (!el) continue;
    const raw = (el.value || "").trim().replace(",", ".");
    if (!raw) {
      allOk = false;
      rows.push(`⚪ ${f.label}: chưa nhập`);
      continue;
    }
    const val = Number(raw);
    const ok = !Number.isNaN(val) && Math.abs(val - f.expected) <= Math.max(f.tol || 0.05, Math.abs(f.expected) * 0.025);
    if (!ok) allOk = false;
    rows.push(ok ? `✅ ${f.label}: Chính xác!` : `❌ ${f.label}: Chưa khớp (sai số vượt ±2,5%).`);
  }
  genState.checkMsg[key] = `
    <div class="callout ${allOk ? "callout-solution" : "callout-hint"}" style="margin-top:10px">
      <div class="callout-title">${allOk ? "🎉 Chính xác hoàn toàn!" : "🔎 Kết quả kiểm tra"}</div>
      <ul style="margin:0;padding-left:18px">${rows.map(r => `<li>${r}</li>`).join("")}</ul>
    </div>
  `;
  const box = document.getElementById(`check-result-${key}`);
  if (box) {
    box.innerHTML = genState.checkMsg[key];
    renderMath(box);
  }
}
