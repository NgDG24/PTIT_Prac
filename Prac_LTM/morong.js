// ==================== MỞ RỘNG: 4 DẠNG BÀI TẬP TỪ ĐỀ SỐ 04 (PTIT MIỀN BẮC) ====================
// Bỏ qua Câu 1 lý thuyết; chỉ gồm 4 dạng tính toán:
// MR1: Khâu lọc tích cực RC dùng Op-Amp (Câu 2 · Hình 1)
// MR2: Mạng 4 cực hình T có hỗ cảm M (Câu 3 · Hình 2)
// MR3: Mạch xác lập không sin DC + AC / Nguyên lý xếp chồng (Câu 4 · Hình 3)
// MR4: Quá độ RC tác động hàm bước nhảy u(t) = E·1(t) (Câu 5 · Hình 4)

let mrSub = 'mr1';
const mrStepState = { mr1: 0, mr2: 0, mr3: 0, mr4: 0 };

const mrState = {
  mr1: { k: 2, Rk: 10, CnF: 10, x: 1, preset: 'de04' },
  mr2: { R1: 1, R2: 1, L1mH: 30, L2mH: 20, MmH: 10, w: 100, U1m: 10, phi1: -15, dotMode: 'diff', preset: 'de04' },
  mr3: { R: 10, LmH: 0.2, U0: 10, U1rms: 10, w: 10000, phi: -30, preset: 'de04' },
  mr4: { R1: 12, R2: 60, CuF: 20, E: 12, preset: 'de04' }
};

function mrPick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function mrFmtRad(deg) {
  return fmt(deg * Math.PI / 180, 4);
}

function mrFmtSignedDeg(deg) {
  const d = Number(deg.toFixed(3));
  if (Math.abs(d) < 1e-9) return '';
  return d > 0 ? ` + ${d}°` : ` − ${Math.abs(d)}°`;
}

function mrStepWrap(key, steps) {
  const shown = mrStepState[key] || 0;
  const total = steps.length;
  const listHtml = steps.map((s, idx) => `
    <div class="step-card ${idx < shown ? '' : 'hidden'} bg-[var(--content)] border border-[var(--border)] rounded-lg p-3 space-y-1">
      <div class="text-xs font-bold text-[var(--primary)]">Bước ${idx + 1} — ${s.title}</div>
      <div class="text-xs sm:text-sm space-y-1">${s.body}</div>
    </div>
  `).join('');
  return `
    <div class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-4 space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <h3 class="text-sm font-bold">Lời giải chi tiết từng bước (${shown}/${total})</h3>
        <div class="flex gap-2">
          <button onclick="mrRevealNext('${key}', ${total})" class="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[var(--primary)] text-[var(--primary-foreground)] cursor-pointer ${shown >= total ? 'opacity-50' : ''}" ${shown >= total ? 'disabled' : ''}>
            Mở bước tiếp theo
          </button>
          <button onclick="mrToggleAll('${key}', ${total})" class="px-3 py-1.5 rounded-lg text-xs font-semibold border border-[var(--border)] bg-[var(--content)] cursor-pointer">
            ${shown >= total ? 'Ẩn lời giải' : 'Hiện tất cả'}
          </button>
        </div>
      </div>
      <div class="space-y-2.5">${listHtml}</div>
      ${shown === 0 ? '<p class="text-xs text-[var(--muted-foreground)] italic">Hãy tự giải ra giấy và nhập kiểm tra kết quả trước khi mở từng bước lời giải.</p>' : ''}
    </div>
  `;
}

function mrRevealNext(key, total) {
  mrStepState[key] = Math.min(total, (mrStepState[key] || 0) + 1);
  renderMrActive();
}

function mrToggleAll(key, total) {
  mrStepState[key] = (mrStepState[key] || 0) >= total ? 0 : total;
  renderMrActive();
}

function setMrSub(sub) {
  mrSub = sub;
  ['mr1', 'mr2', 'mr3', 'mr4'].forEach(k => {
    const btn = document.getElementById('mr-sub-' + k);
    if (btn) btn.setAttribute('data-active', k === sub ? 'true' : 'false');
  });
  renderMrActive();
}

function openMrSub(sub) {
  mrSub = sub;
  switchTab('morong');
}

function renderMrActive() {
  ['mr1', 'mr2', 'mr3', 'mr4'].forEach(k => {
    const btn = document.getElementById('mr-sub-' + k);
    if (btn) btn.setAttribute('data-active', k === mrSub ? 'true' : 'false');
  });
  const box = document.getElementById('mr-container');
  if (!box) return;
  if (mrSub === 'mr1') renderMr1(box);
  else if (mrSub === 'mr2') renderMr2(box);
  else if (mrSub === 'mr3') renderMr3(box);
  else if (mrSub === 'mr4') renderMr4(box);
  renderMath(box);
}

function redrawMrCanvas() {
  if (mrSub === 'mr1') drawMr1Chart();
  else if (mrSub === 'mr3') drawMr3Chart();
  else if (mrSub === 'mr4') drawMr4Chart();
}

function mrCheckBox(items) {
  return items.map(it => {
    if (it.kind === 'select') {
      return `
        <div>
          <label class="block text-[var(--muted-foreground)] mb-1">${it.label}</label>
          <select id="${it.id}" class="text-xs">
            ${it.options.map(o => `<option value="${o.val}">${o.text}</option>`).join('')}
          </select>
        </div>
      `;
    }
    return `
      <div>
        <label class="block text-[var(--muted-foreground)] mb-1">${it.label}</label>
        <input id="${it.id}" type="number" step="any" placeholder="${it.placeholder || ''}" />
      </div>
    `;
  }).join('');
}

// ==================== MR1: KHÂU LỌC TÍCH CỰC RC DÙNG OP-AMP (CÂU 2 · HÌNH 1) ====================
function svgMr1(k) {
  return `
    <svg class="circuit w-full max-w-[490px] mx-auto block" viewBox="0 0 490 215" role="img" aria-label="Sơ đồ khâu lọc tích cực RC dùng Op-Amp">
      <!-- Input terminals -->
      <circle cx="38" cy="92" r="3.5" class="comp"/>
      <circle cx="38" cy="168" r="3.5" class="comp"/>
      <line x1="26" y1="100" x2="26" y2="156" class="wire"/>
      <polygon points="26,162 21,152 31,152" class="node-dot"/>
      <text x="10" y="135" class="label-accent">u₁</text>
      <text x="20" y="88" class="label-muted">+</text>
      <text x="20" y="176" class="label-muted">−</text>
      <!-- Input capacitor C -->
      <line x1="42" y1="92" x2="88" y2="92" class="wire"/>
      <line x1="88" y1="77" x2="88" y2="107" class="wire"/>
      <line x1="97" y1="77" x2="97" y2="107" class="wire"/>
      <text x="92" y="69" text-anchor="middle">C</text>
      <line x1="97" y1="92" x2="146" y2="92" class="wire"/>
      <!-- Node A -->
      <circle cx="146" cy="92" r="3.5" class="node-dot"/>
      <text x="146" y="76" text-anchor="middle" class="label-accent">A</text>
      <!-- Shunt R from A to GND -->
      <line x1="146" y1="92" x2="146" y2="112" class="wire"/>
      <rect x="137" y="112" width="18" height="36" rx="2" class="comp"/>
      <text x="122" y="134" text-anchor="end">R</text>
      <line x1="146" y1="148" x2="146" y2="168" class="wire"/>
      <!-- Series R from A to inverting input -->
      <line x1="146" y1="92" x2="180" y2="92" class="wire"/>
      <rect x="180" y="83" width="44" height="18" rx="2" class="comp"/>
      <text x="202" y="75" text-anchor="middle">R</text>
      <line x1="224" y1="92" x2="278" y2="92" class="wire"/>
      <circle cx="256" cy="92" r="3.5" class="node-dot"/>
      <text x="256" y="110" text-anchor="middle" class="label-muted">E</text>
      <!-- Op-Amp -->
      <polygon points="278,66 278,144 360,105" class="comp"/>
      <text x="287" y="96">−</text>
      <text x="287" y="128">+</text>
      <!-- Non-inverting input to GND -->
      <polyline points="278,124 256,124 256,168" class="wire"/>
      <!-- Feedback resistor kR -->
      <polyline points="256,92 256,42 302,42" class="wire"/>
      <rect x="302" y="33" width="52" height="18" rx="2" class="comp"/>
      <text x="328" y="25" text-anchor="middle" class="label-accent">${k}R</text>
      <polyline points="354,42 386,42 386,105 360,105" class="wire"/>
      <circle cx="386" cy="105" r="3.5" class="node-dot"/>
      <!-- Output u2 -->
      <line x1="386" y1="105" x2="438" y2="105" class="wire"/>
      <circle cx="442" cy="105" r="3.5" class="comp"/>
      <circle cx="442" cy="168" r="3.5" class="comp"/>
      <line x1="456" y1="112" x2="456" y2="156" class="wire"/>
      <polygon points="456,162 451,152 461,152" class="node-dot"/>
      <text x="466" y="140" class="label-accent">u₂</text>
      <!-- Ground rail & symbol -->
      <line x1="42" y1="168" x2="438" y2="168" class="wire"/>
      <circle cx="146" cy="168" r="3" class="node-dot"/>
      <circle cx="256" cy="168" r="3" class="node-dot"/>
      <line x1="256" y1="168" x2="256" y2="184" class="wire"/>
      <line x1="242" y1="184" x2="270" y2="184" class="wire"/>
      <line x1="247" y1="190" x2="265" y2="190" class="wire"/>
      <line x1="252" y1="196" x2="260" y2="196" class="wire"/>
    </svg>
  `;
}

function solveMr1(s) {
  const R = s.Rk * 1000;
  const Cval = s.CnF * 1e-9;
  const wc = 2 / (R * Cval);
  const fc = wc / (2 * Math.PI);
  const x = s.x;
  const mag = s.k * x / Math.hypot(1, x);
  const phase = -90 - Math.atan(x) * 180 / Math.PI;
  return { R, Cval, wc, fc, x, mag, phase };
}

function loadMr1Preset(mode) {
  if (mode === 'de04') {
    mrState.mr1 = { k: 2, Rk: 10, CnF: 10, x: 1, preset: 'de04' };
  } else {
    mrState.mr1 = {
      k: mrPick([2, 3, 4, 5]),
      Rk: mrPick([5, 10, 20, 25, 40]),
      CnF: mrPick([10, 20, 40, 50, 100]),
      x: 1,
      preset: 'random'
    };
  }
  mrStepState.mr1 = 0;
  renderMrActive();
}

function updateMr1Param(field, val) {
  const num = parseFloat(val);
  if (!isNaN(num) && num > 0) {
    mrState.mr1[field] = num;
    mrState.mr1.preset = 'custom';
    renderMrActive();
  }
}

function renderMr1(box) {
  const s = mrState.mr1;
  const res = solveMr1(s);
  const steps = [
    {
      title: 'Áp dụng tính chất Op-Amp lý tưởng & tính điện áp nút A',
      body: `Vì Op-Amp lý tưởng có hồi tiếp âm và cực $(+)$ nối đất nên $U_- = U_+ = 0$ (đất ảo) và $I_- = I_+ = 0$.<br/>
             Suy ra hai điện trở $R$ nối từ nút $A$ (một xuống đất, một về đất ảo $E$) mắc <strong>song song</strong>: $R_{\\parallel} = R \\parallel R = \\dfrac{R}{2}$.<br/>
             $$U_A(s) = \\frac{R/2}{R/2 + \\frac{1}{sC}}\\,U_1(s) = \\frac{sRC}{sRC + 2}\\,U_1(s)$$`
    },
    {
      title: 'Tính hàm truyền đạt điện áp $K_u(s)$ của khâu lọc',
      body: `Tầng Op-Amp là khâu khuếch đại đảo với đầu vào $U_A$, điện trở vào $R$ và điện trở hồi tiếp $${s.k}R$:
             $$U_2(s) = -\\frac{${s.k}R}{R}\\,U_A(s) = -${s.k}\\,U_A(s)$$
             $$\\Rightarrow K_u(s) = \\frac{U_2(s)}{U_1(s)} = -\\frac{${s.k}\\,sRC}{sRC + 2} = -\\frac{${s.k}\\,s}{s + \\omega_c}, \\qquad \\omega_c = \\frac{2}{RC} = ${fmt(res.wc, 2)}\\ \\text{rad/s}$$
             <span class="text-xs text-[var(--muted-foreground)]">(Tần số cắt $f_c = \\omega_c/(2\\pi) \\approx ${fmt(res.fc, 2)}\\text{ Hz}$. Nếu đề in điện trở hồi tiếp là $3R$ thì chỉ cần đổi hệ số trên dropdown thành <b>3R</b>.)</span>`
    },
    {
      title: 'Chuyển sang miền tần số $s = j\\omega$, tính biên độ & pha',
      body: `Đặt tần số chuẩn hóa $x = \\dfrac{\\omega}{\\omega_c} = \\dfrac{\\omega RC}{2}$:
             $$K_u(j\\omega) = -\\frac{${s.k}\\,jx}{1 + jx} \\Rightarrow |K_u(j\\omega)| = \\frac{${s.k}\\,x}{\\sqrt{1 + x^2}}, \\qquad \\varphi(\\omega) = -90^\\circ - \\arctan(x)$$`
    },
    {
      title: 'Xác định đặc tính của khâu lọc',
      body: `• Khi $\\omega \\to 0$ ($x \\to 0$): $|K_u(0)| = 0$ (chặn hoàn toàn thành phần DC và tần số thấp).<br/>
             • Khi $\\omega \\to \\infty$ ($x \\to \\infty$): $|K_u(\\infty)| = ${s.k}$ (cho tín hiệu tần số cao đi qua và khuếch đại ${s.k} lần, đảo pha $-180^\\circ$).<br/>
             • Tại $\\omega = \\omega_c = ${fmt(res.wc, 2)}\\text{ rad/s}$ ($x = 1$): $|K_u(\\omega_c)| = \\dfrac{${s.k}}{\\sqrt{2}} \\approx ${fmt(s.k / Math.SQRT2, 4)}$ (mức $-3\\text{ dB}$), pha $\\varphi = -135^\\circ$.<br/>
             <strong>Kết luận:</strong> Đây là <strong>khâu lọc thông cao tích cực bậc 1 (HPF)</strong> với độ lợi dải thông $K_{\\max} = ${s.k}$.`
    }
  ];

  box.innerHTML = `
    <div class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
      <div class="flex flex-wrap items-center gap-2">
        <button class="pill-btn px-3 py-1.5 rounded-lg text-xs font-semibold border border-[var(--border)] bg-[var(--content)] cursor-pointer" data-active="${s.preset === 'de04'}" onclick="loadMr1Preset('de04')">Đề 04 gốc (Câu 2 · Hình 1)</button>
        <button class="pill-btn px-3 py-1.5 rounded-lg text-xs font-semibold border border-[var(--border)] bg-[var(--content)] cursor-pointer" data-active="${s.preset === 'random'}" onclick="loadMr1Preset('random')">🎲 Sinh bài mới</button>
      </div>
      <div class="flex flex-wrap items-center gap-3 text-xs">
        <label class="flex items-center gap-1.5">Hồi tiếp:
          <select id="mr1-k" onchange="updateMr1Param('k', this.value)" class="!w-auto text-xs">
            ${[2, 3, 4, 5].map(v => `<option value="${v}" ${s.k === v ? 'selected' : ''}>${v}R</option>`).join('')}
          </select>
        </label>
        <label class="flex items-center gap-1.5">R (kΩ): <input type="number" step="1" min="0.1" value="${s.Rk}" onchange="updateMr1Param('Rk', this.value)" class="!w-20 text-xs"/></label>
        <label class="flex items-center gap-1.5">C (nF): <input type="number" step="1" min="0.1" value="${s.CnF}" onchange="updateMr1Param('CnF', this.value)" class="!w-20 text-xs"/></label>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-5 gap-4">
      <div class="lg:col-span-2 bg-[var(--card)] border border-[var(--border)] rounded-xl p-4 space-y-3">
        <div class="flex items-center justify-between">
          <h3 class="text-sm font-bold">Sơ đồ khâu lọc tích cực RC (Op-Amp)</h3>
          <span class="text-xs mono px-2 py-0.5 rounded bg-[var(--content)] border border-[var(--border)]">HPF · ${s.k}R</span>
        </div>
        <div class="w-full overflow-x-auto">${svgMr1(s.k)}</div>
        <div class="text-xs bg-[var(--content)] border border-[var(--border)] rounded-lg p-3 space-y-1">
          <p><strong>Đề bài:</strong> Xét khâu lọc tích cực như hình vẽ với $R = ${s.Rk}\\text{ k}\\Omega$, $C = ${s.CnF}\\text{ nF}$ và điện trở hồi tiếp $${s.k}R$.<br/>
          a. Tính hàm truyền đạt điện áp $K_u(s) = U_2(s)/U_1(s)$.<br/>
          b. Xác định đặc tính biên độ, pha và loại khâu lọc.</p>
          <p class="text-[var(--muted-foreground)] italic">Lưu ý: Ảnh Đề 04 mờ ở chữ số trên điện trở hồi tiếp (có thể là $2R$ hoặc $3R$) — bạn có thể đổi nhanh giữa <b>2R / 3R</b> ở góc phải trên.</p>
        </div>
      </div>

      <div class="lg:col-span-3 bg-[var(--card)] border border-[var(--border)] rounded-xl p-4 space-y-3">
        <div class="flex items-center justify-between">
          <h3 class="text-sm font-bold">Đặc tuyến biên độ $|K_u(x)|$ &amp; pha $\\varphi(x)$ ($x = \\omega/\\omega_c$)</h3>
          <span class="text-xs mono text-[var(--primary)]">ωc = ${fmt(res.wc, 1)} rad/s</span>
        </div>
        <canvas id="mr1-chart" class="w-full rounded-lg bg-[var(--content)] border border-[var(--border)]" height="235"></canvas>
        <div class="space-y-1.5">
          <div class="flex justify-between text-xs">
            <span class="text-[var(--muted-foreground)]">Tần số chuẩn hóa x = ω / ωc:</span>
            <span id="mr1-x-readout" class="mono font-semibold text-[var(--primary)]">x = ${fmt(s.x, 2)}</span>
          </div>
          <input id="mr1-x-slider" type="range" min="0" max="5" step="0.05" value="${s.x}" oninput="mrState.mr1.x=parseFloat(this.value); drawMr1Chart();" class="w-full accent-[var(--primary)]"/>
          <div id="mr1-x-values" class="text-xs mono bg-[var(--content)] border border-[var(--border)] rounded-lg p-2"></div>
        </div>
      </div>
    </div>

    <div class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-4 space-y-3">
      <div class="text-xs font-bold">Tự kiểm tra nhanh kết quả (sai số ±2%)</div>
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
        ${mrCheckBox([
          { id: 'mr1-chk-k', label: 'Độ lợi dải thông |Ku(∞)|:', placeholder: 'VD: 2' },
          { id: 'mr1-chk-wc', label: 'Tần số góc cắt ωc (rad/s):', placeholder: 'VD: 20000' },
          { id: 'mr1-chk-type', kind: 'select', label: 'Loại mạch lọc:', options: [
            { val: '', text: '-- Chọn loại --' },
            { val: 'lpf', text: 'Lọc thông thấp (LPF)' },
            { val: 'hpf', text: 'Lọc thông cao (HPF)' },
            { val: 'bpf', text: 'Lọc thông dải (BPF)' }
          ] }
        ])}
      </div>
      <div class="flex flex-wrap items-center gap-3">
        <button onclick="checkMr1()" class="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-[var(--primary)] text-[var(--primary-foreground)] cursor-pointer">Kiểm tra</button>
        <div id="mr1-chk-fb" class="text-xs"></div>
      </div>
    </div>

    ${mrStepWrap('mr1', steps)}
  `;
  drawMr1Chart();
}

function checkMr1() {
  const res = solveMr1(mrState.mr1);
  const uk = parseFloat(document.getElementById('mr1-chk-k')?.value);
  const uw = parseFloat(document.getElementById('mr1-chk-wc')?.value);
  const ut = document.getElementById('mr1-chk-type')?.value;
  const near = (u, t) => !isNaN(u) && Math.abs(u - t) / Math.max(Math.abs(t), 0.01) <= 0.02;
  const msgs = [];
  if (!isNaN(uk)) msgs.push(near(uk, mrState.mr1.k) ? '✅ |Ku(∞)| đúng' : '❌ |Ku(∞)| sai');
  if (!isNaN(uw)) msgs.push(near(uw, res.wc) ? '✅ ωc đúng' : '❌ ωc sai');
  if (ut) msgs.push(ut === 'hpf' ? '✅ Loại lọc đúng (HPF)' : '❌ Chưa đúng loại lọc');
  const fb = document.getElementById('mr1-chk-fb');
  if (fb) fb.textContent = msgs.length ? msgs.join(' · ') : 'Hãy nhập ít nhất 1 giá trị để kiểm tra.';
}

function drawMr1Chart() {
  const canvas = document.getElementById('mr1-chart');
  if (!canvas) return;
  const s = mrState.mr1;
  const res = solveMr1(s);
  const dpr = window.devicePixelRatio || 1;
  const w = canvas.clientWidth || 380;
  const h = 235;
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  const tc = getThemeColors();
  ctx.clearRect(0, 0, w, h);

  const pad = { l: 42, r: 46, t: 22, b: 30 };
  const pw = w - pad.l - pad.r;
  const ph = h - pad.t - pad.b;
  const xMax = 5;
  const tx = x => pad.l + (x / xMax) * pw;
  const tyMag = m => pad.t + ph - (m / (s.k * 1.12)) * ph;
  const tyPh = deg => pad.t + ph - ((deg + 190) / 110) * ph;

  // Grid
  ctx.strokeStyle = tc.border;
  ctx.lineWidth = 1;
  for (let i = 0; i <= 5; i++) {
    const gx = tx(i);
    ctx.beginPath(); ctx.moveTo(gx, pad.t); ctx.lineTo(gx, pad.t + ph); ctx.stroke();
  }
  [0, 0.25, 0.5, 0.75, 1].forEach(f => {
    const gy = pad.t + ph * f;
    ctx.beginPath(); ctx.moveTo(pad.l, gy); ctx.lineTo(pad.l + pw, gy); ctx.stroke();
  });

  // x = 1 cutoff marker
  ctx.setLineDash([4, 4]);
  ctx.strokeStyle = tc.c3;
  ctx.beginPath(); ctx.moveTo(tx(1), pad.t); ctx.lineTo(tx(1), pad.t + ph); ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = tc.c3;
  ctx.font = '11px ui-monospace, monospace';
  ctx.fillText('x=1 (ωc)', tx(1) + 4, pad.t + 12);

  // Magnitude curve
  ctx.strokeStyle = tc.c1;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  for (let i = 0; i <= 200; i++) {
    const xv = (i / 200) * xMax;
    const mv = s.k * xv / Math.hypot(1, xv);
    const px = tx(xv), py = tyMag(mv);
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.stroke();

  // Phase curve
  ctx.strokeStyle = tc.c2;
  ctx.lineWidth = 2;
  ctx.setLineDash([5, 3]);
  ctx.beginPath();
  for (let i = 1; i <= 200; i++) {
    const xv = (i / 200) * xMax;
    const deg = -90 - Math.atan(xv) * 180 / Math.PI;
    const px = tx(xv), py = tyPh(deg);
    if (i === 1) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.stroke();
  ctx.setLineDash([]);

  // Slider point
  const pxc = tx(res.x);
  ctx.fillStyle = tc.c1;
  ctx.beginPath(); ctx.arc(pxc, tyMag(res.mag), 4.5, 0, Math.PI * 2); ctx.fill();
  if (res.x > 0) {
    ctx.fillStyle = tc.c2;
    ctx.beginPath(); ctx.arc(pxc, tyPh(res.phase), 4.5, 0, Math.PI * 2); ctx.fill();
  }

  // Labels
  ctx.fillStyle = tc.muted;
  ctx.font = '11px ui-monospace, monospace';
  for (let i = 0; i <= 5; i++) ctx.fillText(String(i), tx(i) - 3, pad.t + ph + 16);
  ctx.fillStyle = tc.c1;
  ctx.fillText(`|Ku| (${s.k})`, 4, pad.t + 8);
  ctx.fillText('0', 28, pad.t + ph + 4);
  ctx.fillStyle = tc.c2;
  ctx.fillText('−90°', w - 40, tyPh(-90) + 4);
  ctx.fillText('−180°', w - 43, tyPh(-180) + 4);

  const ro = document.getElementById('mr1-x-readout');
  if (ro) ro.textContent = `x = ${fmt(res.x, 2)} (ω = ${fmt(res.x * res.wc, 0)} rad/s)`;
  const valBox = document.getElementById('mr1-x-values');
  if (valBox) {
    valBox.textContent = `|Ku(x)| = ${fmt(res.mag, 4)}   |   φ(x) = ${res.x === 0 ? 'không xác định (|Ku|=0)' : fmt(res.phase, 2) + '°'}   |   Mức tại x=1: ${fmt(s.k / Math.SQRT2, 4)} (−3 dB)`;
  }
}

// ==================== MR2: MẠNG 4 CỰC HÌNH T CÓ HỖ CẢM M (CÂU 3 · HÌNH 2) ====================
function svgMr2Original(dotMode) {
  const dot1x = dotMode === 'diff' ? 204 : 158;
  const dot2x = dotMode === 'diff' ? 304 : 258;
  return `
    <svg class="circuit w-full max-w-[448px] mx-auto block" viewBox="-10 0 450 190" role="img" aria-label="Sơ đồ mạng bốn cực có hỗ cảm M">
      <!-- Input port -->
      <circle cx="38" cy="68" r="3.5" class="comp"/>
      <circle cx="38" cy="156" r="3.5" class="comp"/>
      <line x1="22" y1="78" x2="22" y2="144" class="wire"/>
      <polygon points="22,150 17,140 27,140" class="node-dot"/>
      <text x="-4" y="118" class="label-accent">u₁</text>
      <text x="48" y="60" class="label-muted">I₁ →</text>
      <!-- R1 -->
      <line x1="42" y1="68" x2="72" y2="68" class="wire"/>
      <rect x="72" y="59" width="44" height="18" rx="2" class="comp"/>
      <text x="94" y="51" text-anchor="middle">R₁</text>
      <line x1="116" y1="68" x2="152" y2="68" class="wire"/>
      <!-- L1 inductor (4 arcs from 152 to 208) -->
      <path d="M152,68 C152,50 166,50 166,68 C166,50 180,50 180,68 C180,50 194,50 194,68 C194,50 208,50 208,68" class="wire"/>
      <circle cx="${dot1x}" cy="50" r="3.6" class="node-dot"/>
      <text x="180" y="90" text-anchor="middle">L₁</text>
      <line x1="208" y1="68" x2="252" y2="68" class="wire"/>
      <!-- Junction T -->
      <circle cx="230" cy="68" r="3.5" class="node-dot"/>
      <!-- R2 shunt -->
      <line x1="230" y1="68" x2="230" y2="92" class="wire"/>
      <rect x="221" y="92" width="18" height="42" rx="2" class="comp"/>
      <text x="214" y="117" text-anchor="end">R₂</text>
      <line x1="230" y1="134" x2="230" y2="156" class="wire"/>
      <circle cx="230" cy="156" r="3" class="node-dot"/>
      <!-- L2 inductor (4 arcs from 252 to 308) -->
      <path d="M252,68 C252,50 266,50 266,68 C266,50 280,50 280,68 C280,50 294,50 294,68 C294,50 308,50 308,68" class="wire"/>
      <circle cx="${dot2x}" cy="50" r="3.6" class="node-dot"/>
      <text x="280" y="90" text-anchor="middle">L₂</text>
      <line x1="308" y1="68" x2="380" y2="68" class="wire"/>
      <text x="330" y="60" class="label-muted">← I₂</text>
      <!-- Mutual coupling arc M -->
      <path d="M182,42 Q230,12 278,42" class="accent-wire"/>
      <polygon points="178,44 188,43 183,35" fill="var(--primary)"/>
      <polygon points="282,44 277,35 272,43" fill="var(--primary)"/>
      <text x="230" y="21" text-anchor="middle" class="label-accent">M (${dotMode === 'diff' ? '−jωM' : '+jωM'})</text>
      <!-- Output port -->
      <circle cx="384" cy="68" r="3.5" class="comp"/>
      <circle cx="384" cy="156" r="3.5" class="comp"/>
      <line x1="402" y1="78" x2="402" y2="144" class="wire"/>
      <polygon points="402,150 397,140 407,140" class="node-dot"/>
      <text x="412" y="118" class="label-accent">u₂</text>
      <!-- Bottom rail -->
      <line x1="42" y1="156" x2="380" y2="156" class="wire"/>
    </svg>
  `;
}

function svgMr2TEquiv(res) {
  return `
    <svg class="circuit w-full max-w-[440px] mx-auto block" viewBox="0 0 440 165" role="img" aria-label="Sơ đồ tương đương hình T đã khử hỗ cảm">
      <circle cx="38" cy="48" r="3.5" class="comp"/>
      <circle cx="38" cy="136" r="3.5" class="comp"/>
      <line x1="42" y1="48" x2="96" y2="48" class="wire"/>
      <rect x="96" y="38" width="84" height="20" rx="3" class="comp"/>
      <text x="138" y="30" text-anchor="middle" class="label-accent">Za = Z₁₁ − Z₁₂</text>
      <text x="138" y="52" text-anchor="middle" style="font-size:11px">${fmtC(res.Za, 2)} Ω</text>
      <line x1="180" y1="48" x2="260" y2="48" class="wire"/>
      <circle cx="220" cy="48" r="3.5" class="node-dot"/>
      <line x1="220" y1="48" x2="220" y2="70" class="wire"/>
      <rect x="176" y="70" width="88" height="36" rx="3" class="comp"/>
      <text x="220" y="85" text-anchor="middle" class="label-accent">Zc = Z₁₂</text>
      <text x="220" y="100" text-anchor="middle" style="font-size:11px">${fmtC(res.Zc, 2)} Ω</text>
      <line x1="220" y1="106" x2="220" y2="136" class="wire"/>
      <circle cx="220" cy="136" r="3" class="node-dot"/>
      <rect x="260" y="38" width="84" height="20" rx="3" class="comp"/>
      <text x="302" y="30" text-anchor="middle" class="label-accent">Zb = Z₂₂ − Z₁₂</text>
      <text x="302" y="52" text-anchor="middle" style="font-size:11px">${fmtC(res.Zb, 2)} Ω</text>
      <line x1="344" y1="48" x2="394" y2="48" class="wire"/>
      <circle cx="398" cy="48" r="3.5" class="comp"/>
      <circle cx="398" cy="136" r="3.5" class="comp"/>
      <line x1="42" y1="136" x2="394" y2="136" class="wire"/>
      <text x="220" y="156" text-anchor="middle" class="label-muted">Sơ đồ tương đương hình T (đã khử hỗ cảm M)</text>
    </svg>
  `;
}

function solveMr2(s) {
  const sigma = s.dotMode === 'diff' ? -1 : 1;
  const XL1 = s.w * s.L1mH * 1e-3;
  const XL2 = s.w * s.L2mH * 1e-3;
  const XM = s.w * s.MmH * 1e-3;
  const Z11 = { re: s.R1 + s.R2, im: XL1 };
  const Z22 = { re: s.R2, im: XL2 };
  const Z12 = { re: s.R2, im: sigma * XM };
  const Za = C.sub(Z11, Z12);
  const Zb = C.sub(Z22, Z12);
  const Zc = Z12;
  const U1mVec = C.fromPolar(s.U1m, s.phi1);
  const Ku = C.div(Z12, Z11);
  const U2mVec = C.mul(Ku, U1mVec);
  return { sigma, XL1, XL2, XM, Z11, Z12, Z22, Za, Zb, Zc, Ku, U2mVec, absU2m: C.abs(U2mVec), phiU2: C.argDeg(U2mVec) };
}

function loadMr2Preset(mode) {
  if (mode === 'de04') {
    mrState.mr2 = { R1: 1, R2: 1, L1mH: 30, L2mH: 20, MmH: 10, w: 100, U1m: 10, phi1: -15, dotMode: 'diff', preset: 'de04' };
  } else {
    const L1 = mrPick([20, 30, 40, 50]);
    const L2 = mrPick([20, 30, 40]);
    const maxM = Math.floor(Math.sqrt(L1 * L2) * 0.7 / 5) * 5;
    const M = Math.max(5, maxM);
    mrState.mr2 = {
      R1: mrPick([1, 2, 3, 4]),
      R2: mrPick([1, 2, 3]),
      L1mH: L1, L2mH: L2, MmH: M,
      w: mrPick([100, 200]),
      U1m: mrPick([10, 12, 15, 20]),
      phi1: mrPick([-30, -15, 0, 30]),
      dotMode: mrPick(['diff', 'same']),
      preset: 'random'
    };
  }
  mrStepState.mr2 = 0;
  renderMrActive();
}

function updateMr2Param(field, val) {
  if (field === 'dotMode') {
    mrState.mr2.dotMode = val;
  } else {
    const num = parseFloat(val);
    if (isNaN(num)) return;
    mrState.mr2[field] = num;
  }
  mrState.mr2.preset = 'custom';
  renderMrActive();
}

function renderMr2(box) {
  const s = mrState.mr2;
  const res = solveMr2(s);
  const sgnTxt = s.dotMode === 'diff' ? '−' : '+';
  const signNote = s.dotMode === 'diff'
    ? 'Dòng $I_1$ đi <b>ra</b> khỏi cực cùng tên của $L_1$, dòng $I_2$ đi <b>vào</b> cực cùng tên của $L_2$ (khác chiều tại nút T) $\\Rightarrow$ hỗ cảm mang dấu <strong>âm</strong> ($-j\\omega M$).'
    : 'Cả hai dòng $I_1, I_2$ cùng đi <b>ra</b> khỏi cực cùng tên tại nút T $\\Rightarrow$ hỗ cảm mang dấu <strong>dương</strong> ($+j\\omega M$).';

  const steps = [
    {
      title: 'Tính cảm kháng & xác định dấu hỗ cảm',
      body: `Tại tần số góc $\\omega = ${s.w}\\text{ rad/s}$:
             $$X_{L1} = \\omega L_1 = ${fmt(res.XL1, 3)}\\ \\Omega, \\quad X_{L2} = \\omega L_2 = ${fmt(res.XL2, 3)}\\ \\Omega, \\quad X_M = \\omega M = ${fmt(res.XM, 3)}\\ \\Omega$$
             ${signNote}`
    },
    {
      title: 'Câu a — Lập ma trận trở kháng hở mạch $[Z]$',
      body: `Viết KVL cho hai vòng (quy ước $I_1, I_2$ hướng vào hai cửa):
             $$\\begin{cases} \\dot{U}_1 = (R_1 + R_2 + jX_{L1})\\dot{I}_1 + (R_2 ${sgnTxt} jX_M)\\dot{I}_2 \\\\ \\dot{U}_2 = (R_2 ${sgnTxt} jX_M)\\dot{I}_1 + (R_2 + jX_{L2})\\dot{I}_2 \\end{cases}$$
             $$\\Rightarrow [Z] = \\begin{bmatrix} ${fmtC(res.Z11, 3)} & ${fmtC(res.Z12, 3)} \\\\ ${fmtC(res.Z12, 3)} & ${fmtC(res.Z22, 3)} \\end{bmatrix}\\ (\\Omega)$$
             <i>Kiểm tra tương hỗ:</i> $Z_{12} = Z_{21} = ${fmtC(res.Z12, 3)}\\ \\Omega$.`
    },
    {
      title: 'Câu b — Các thông số sơ đồ tương đương hình T (khử hỗ cảm)',
      body: `$$Z_a = Z_{11} - Z_{12} = ${fmtC(res.Za, 3)}\\ \\Omega$$
             $$Z_b = Z_{22} - Z_{12} = ${fmtC(res.Zb, 3)}\\ \\Omega$$
             $$Z_c = Z_{12} = ${fmtC(res.Zc, 3)}\\ \\Omega$$`
    },
    {
      title: 'Câu c — Đáp ứng xác lập $u_2(t)$ khi đầu ra hở tải ($\\dot{I}_2 = 0$)',
      body: `Khi hở mạch cửa 2 ($\\dot{I}_2 = 0$), ta có $\\dot{U}_1 = Z_{11}\\dot{I}_1$ và $\\dot{U}_2 = Z_{21}\\dot{I}_1$:
             $$\\dot{K}_u = \\frac{\\dot{U}_2}{\\dot{U}_1} = \\frac{Z_{21}}{Z_{11}} = \\frac{${fmtC(res.Z12, 3)}}{${fmtC(res.Z11, 3)}} = ${fmtC(res.Ku, 4)} \\approx ${fmt(C.abs(res.Ku), 4)}\\angle(${fmt(C.argDeg(res.Ku), 3)}^\\circ)$$
             Với $\\dot{U}_{1m} = ${s.U1m}\\angle(${s.phi1}^\\circ)\\text{ V}$:
             $$\\dot{U}_{2m} = \\dot{K}_u \\dot{U}_{1m} \\approx ${fmt(res.absU2m, 4)}\\angle(${fmt(res.phiU2, 3)}^\\circ)\\text{ V}$$
             $$\\Rightarrow u_2(t) = ${fmt(res.absU2m, 4)}\\cos\\!\\left(${s.w}t ${res.phiU2 >= 0 ? '+' : '-'} ${fmt(Math.abs(res.phiU2), 3)}^\\circ\\right)\\text{ V} \\quad (\\text{hay } ${mrFmtRad(res.phiU2)}\\text{ rad})$$`
    }
  ];

  box.innerHTML = `
    <div class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
      <div class="flex flex-wrap items-center gap-2">
        <button class="pill-btn px-3 py-1.5 rounded-lg text-xs font-semibold border border-[var(--border)] bg-[var(--content)] cursor-pointer" data-active="${s.preset === 'de04'}" onclick="loadMr2Preset('de04')">Đề 04 gốc (Câu 3 · Hình 2)</button>
        <button class="pill-btn px-3 py-1.5 rounded-lg text-xs font-semibold border border-[var(--border)] bg-[var(--content)] cursor-pointer" data-active="${s.preset === 'random'}" onclick="loadMr2Preset('random')">🎲 Sinh bài mới</button>
      </div>
      <div class="flex flex-wrap items-center gap-2 text-xs">
        <label class="text-[var(--muted-foreground)]">Cực tính hỗ cảm:</label>
        <select onchange="updateMr2Param('dotMode', this.value)" class="!w-auto text-xs">
          <option value="diff" ${s.dotMode === 'diff' ? 'selected' : ''}>Khác cực nút T (−jωM · Đề 04)</option>
          <option value="same" ${s.dotMode === 'same' ? 'selected' : ''}>Cùng cực nút T (+jωM)</option>
        </select>
      </div>
    </div>

    <div class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-3 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2 text-xs">
      <label>R₁ (Ω)<input type="number" step="0.5" value="${s.R1}" onchange="updateMr2Param('R1', this.value)"/></label>
      <label>R₂ (Ω)<input type="number" step="0.5" value="${s.R2}" onchange="updateMr2Param('R2', this.value)"/></label>
      <label>L₁ (mH)<input type="number" step="5" value="${s.L1mH}" onchange="updateMr2Param('L1mH', this.value)"/></label>
      <label>L₂ (mH)<input type="number" step="5" value="${s.L2mH}" onchange="updateMr2Param('L2mH', this.value)"/></label>
      <label>M (mH)<input type="number" step="5" value="${s.MmH}" onchange="updateMr2Param('MmH', this.value)"/></label>
      <label>ω (rad/s)<input type="number" step="10" value="${s.w}" onchange="updateMr2Param('w', this.value)"/></label>
      <label>U₁ₘ (V)<input type="number" step="1" value="${s.U1m}" onchange="updateMr2Param('U1m', this.value)"/></label>
      <label>φ₁ (độ)<input type="number" step="5" value="${s.phi1}" onchange="updateMr2Param('phi1', this.value)"/></label>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <div class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-4 space-y-2">
        <div class="flex items-center justify-between">
          <h3 class="text-sm font-bold">Mạch gốc có hỗ cảm $M$</h3>
          <span class="text-xs mono px-2 py-0.5 rounded bg-[var(--content)] border border-[var(--border)]">u₁(t)=${s.U1m}cos(${s.w}t${mrFmtSignedDeg(s.phi1)})</span>
        </div>
        ${svgMr2Original(s.dotMode)}
        <p class="text-xs text-[var(--muted-foreground)]">Tìm: a) $[Z]$ hở mạch; b) Sơ đồ tương đương hình T; c) $u_2(t)$ khi hở tải.</p>
      </div>
      <div class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-4 space-y-2">
        <h3 class="text-sm font-bold">Sơ đồ tương đương hình T (khử hỗ cảm)</h3>
        ${svgMr2TEquiv(res)}
        <div class="text-xs mono bg-[var(--content)] border border-[var(--border)] rounded-lg p-2.5 text-center">
          |Z₁₁| = ${fmt(C.abs(res.Z11), 4)} Ω &nbsp;|&nbsp; |Z₁₂| = ${fmt(C.abs(res.Z12), 4)} Ω &nbsp;|&nbsp; |U₂ₘ| = ${fmt(res.absU2m, 4)} V
        </div>
      </div>
    </div>

    <div class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-4 space-y-3">
      <div class="text-xs font-bold">Tự kiểm tra nhanh kết quả (sai số ±2%)</div>
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
        ${mrCheckBox([
          { id: 'mr2-chk-z11', label: 'Mô-đun |Z₁₁| (Ω):', placeholder: 'VD: 3.606' },
          { id: 'mr2-chk-z12', label: 'Mô-đun |Z₁₂| (Ω):', placeholder: 'VD: 1.414' },
          { id: 'mr2-chk-u2m', label: 'Biên độ |U₂ₘ| hở tải (V):', placeholder: 'VD: 3.922' }
        ])}
      </div>
      <div class="flex flex-wrap items-center gap-3">
        <button onclick="checkMr2()" class="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-[var(--primary)] text-[var(--primary-foreground)] cursor-pointer">Kiểm tra</button>
        <div id="mr2-chk-fb" class="text-xs"></div>
      </div>
    </div>

    ${mrStepWrap('mr2', steps)}
  `;
}

function checkMr2() {
  const res = solveMr2(mrState.mr2);
  const u1 = parseFloat(document.getElementById('mr2-chk-z11')?.value);
  const u2 = parseFloat(document.getElementById('mr2-chk-z12')?.value);
  const u3 = parseFloat(document.getElementById('mr2-chk-u2m')?.value);
  const near = (u, t) => !isNaN(u) && Math.abs(u - t) / Math.max(Math.abs(t), 0.01) <= 0.02;
  const msgs = [];
  if (!isNaN(u1)) msgs.push(near(u1, C.abs(res.Z11)) ? '✅ |Z₁₁| đúng' : '❌ |Z₁₁| sai');
  if (!isNaN(u2)) msgs.push(near(u2, C.abs(res.Z12)) ? '✅ |Z₁₂| đúng' : '❌ |Z₁₂| sai');
  if (!isNaN(u3)) msgs.push(near(u3, res.absU2m) ? '✅ |U₂ₘ| đúng' : '❌ |U₂ₘ| sai');
  const fb = document.getElementById('mr2-chk-fb');
  if (fb) fb.textContent = msgs.length ? msgs.join(' · ') : 'Hãy nhập ít nhất 1 giá trị để kiểm tra.';
}

// ==================== MR3: MẠCH XÁC LẬP KHÔNG SIN DC + AC / XẾP CHỒNG (CÂU 4 · HÌNH 3) ====================
function svgMr3() {
  return `
    <svg class="circuit w-full max-w-[390px] mx-auto block" viewBox="0 0 390 175" role="img" aria-label="Sơ đồ mạch RL nối tiếp nguồn DC cộng AC">
      <circle cx="52" cy="40" r="3.5" class="comp"/>
      <circle cx="52" cy="142" r="3.5" class="comp"/>
      <line x1="34" y1="54" x2="34" y2="128" class="wire"/>
      <polygon points="34,134 29,124 39,124" class="node-dot"/>
      <text x="16" y="96" class="label-accent">u</text>
      <text x="48" y="32" class="label-muted">i(t) →</text>
      <!-- L inductor -->
      <line x1="56" y1="40" x2="140" y2="40" class="wire"/>
      <path d="M140,40 C140,18 156,18 156,40 C156,18 172,18 172,40 C172,18 188,18 188,40 C188,18 204,18 204,40" class="wire"/>
      <text x="172" y="16" text-anchor="middle">L</text>
      <polyline points="204,40 310,40 310,70" class="wire"/>
      <!-- R resistor -->
      <rect x="301" y="70" width="18" height="44" rx="2" class="comp"/>
      <text x="292" y="96" text-anchor="end">R</text>
      <polyline points="310,114 310,142 56,142" class="wire"/>
    </svg>
  `;
}

function solveMr3(s) {
  const I0 = s.U0 / s.R;
  const XL = s.w * s.LmH * 1e-3;
  const Z = { re: s.R, im: XL };
  const absZ = C.abs(Z);
  const phiZ = C.argDeg(Z);
  const I1rms = s.U1rms / absZ;
  const I1m = I1rms * Math.SQRT2;
  const phiI = s.phi - phiZ;
  const Irms = Math.hypot(I0, I1rms);
  const P = s.R * Irms * Irms;
  return { I0, XL, Z, absZ, phiZ, I1rms, I1m, phiI, Irms, P };
}

function loadMr3Preset(mode) {
  if (mode === 'de04') {
    mrState.mr3 = { R: 10, LmH: 0.2, U0: 10, U1rms: 10, w: 10000, phi: -30, preset: 'de04' };
  } else {
    mrState.mr3 = {
      R: mrPick([4, 6, 8, 10, 12]),
      LmH: mrPick([0.2, 0.4, 0.5, 0.6, 0.8]),
      U0: mrPick([8, 10, 12, 16, 20]),
      U1rms: mrPick([10, 12, 15, 20]),
      w: mrPick([10000, 20000]),
      phi: mrPick([-45, -30, 0, 30, 45]),
      preset: 'random'
    };
  }
  mrStepState.mr3 = 0;
  renderMrActive();
}

function updateMr3Param(field, val) {
  const num = parseFloat(val);
  if (isNaN(num)) return;
  mrState.mr3[field] = num;
  mrState.mr3.preset = 'custom';
  renderMrActive();
}

function renderMr3(box) {
  const s = mrState.mr3;
  const res = solveMr3(s);
  const steps = [
    {
      title: 'Tách nguồn thành 2 thành phần khác tần số & áp dụng nguyên lý xếp chồng',
      body: `$$u(t) = u_0 + u_1(t) = ${s.U0} + ${s.U1rms}\\sqrt{2}\\cos\\!\\left(${s.w}t ${s.phi >= 0 ? '+' : '-'} ${Math.abs(s.phi)}^\\circ\\right)\\ \\text{(V)}$$
             Do hai nguồn khác tần số ($\\omega_0 = 0$ và $\\omega_1 = ${s.w}\\text{ rad/s}$), <strong>không được cộng số phức trực tiếp</strong> mà phải xếp chồng: $i(t) = I_0 + i_1(t)$.`
    },
    {
      title: 'Xét thành phần một chiều DC ($\\omega_0 = 0$)',
      body: `Với nguồn DC, cảm kháng $X_L = 0 \\Rightarrow$ cuộn cảm $L$ <strong>ngắn mạch</strong>:
             $$I_0 = \\frac{U_0}{R} = \\frac{${s.U0}}{${s.R}} = ${fmt(res.I0, 4)}\\text{ A}$$`
    },
    {
      title: 'Xét thành phần xoay chiều AC ($\\omega_1 = ' + s.w + '\\text{ rad/s}$)',
      body: `$$Z = R + j\\omega_1 L = ${s.R} + j${fmt(res.XL, 3)}\\ \\Omega \\approx ${fmt(res.absZ, 4)}\\angle(${fmt(res.phiZ, 3)}^\\circ)\\ \\Omega$$
             $$\\dot{I}_1 = \\frac{\\dot{U}_1}{Z} = \\frac{${s.U1rms}\\angle(${s.phi}^\\circ)}{${fmt(res.absZ, 4)}\\angle(${fmt(res.phiZ, 3)}^\\circ)} \\approx ${fmt(res.I1rms, 4)}\\angle(${fmt(res.phiI, 3)}^\\circ)\\text{ A}$$
             $$\\Rightarrow i_1(t) = \\sqrt{2}\\,I_1\\cos(\\omega_1 t + \\varphi_i) = ${fmt(res.I1m, 4)}\\cos\\!\\left(${s.w}t ${res.phiI >= 0 ? '+' : '-'} ${fmt(Math.abs(res.phiI), 3)}^\\circ\\right)\\text{ A}$$`
    },
    {
      title: 'Cộng xếp chồng $i(t)$, tính trị hiệu dụng tổng & công suất tác dụng',
      body: `$$i(t) = I_0 + i_1(t) = ${fmt(res.I0, 4)} + ${fmt(res.I1m, 4)}\\cos\\!\\left(${s.w}t ${res.phiI >= 0 ? '+' : '-'} ${fmt(Math.abs(res.phiI), 3)}^\\circ\\right)\\text{ A} \\quad (\\varphi_i \\approx ${mrFmtRad(res.phiI)}\\text{ rad})$$
             <i>Mở rộng hay hỏi thêm:</i> $I_{\\text{rms}} = \\sqrt{I_0^2 + I_1^2} \\approx ${fmt(res.Irms, 4)}\\text{ A}$, &nbsp; $P = R\\cdot I_{\\text{rms}}^2 \\approx ${fmt(res.P, 4)}\\text{ W}$.`
    }
  ];

  box.innerHTML = `
    <div class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
      <div class="flex flex-wrap items-center gap-2">
        <button class="pill-btn px-3 py-1.5 rounded-lg text-xs font-semibold border border-[var(--border)] bg-[var(--content)] cursor-pointer" data-active="${s.preset === 'de04'}" onclick="loadMr3Preset('de04')">Đề 04 gốc (Câu 4 · Hình 3)</button>
        <button class="pill-btn px-3 py-1.5 rounded-lg text-xs font-semibold border border-[var(--border)] bg-[var(--content)] cursor-pointer" data-active="${s.preset === 'random'}" onclick="loadMr3Preset('random')">🎲 Sinh bài mới</button>
      </div>
      <div class="text-xs mono text-[var(--primary)]">I₀ = ${fmt(res.I0, 2)} A · I₁ₘ = ${fmt(res.I1m, 3)} A · P = ${fmt(res.P, 2)} W</div>
    </div>

    <div class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-3 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 text-xs">
      <label>R (Ω)<input type="number" step="1" min="0.1" value="${s.R}" onchange="updateMr3Param('R', this.value)"/></label>
      <label>L (mH)<input type="number" step="0.1" min="0" value="${s.LmH}" onchange="updateMr3Param('LmH', this.value)"/></label>
      <label>U₀ DC (V)<input type="number" step="1" value="${s.U0}" onchange="updateMr3Param('U0', this.value)"/></label>
      <label>U₁ hiệu dụng (V)<input type="number" step="1" value="${s.U1rms}" onchange="updateMr3Param('U1rms', this.value)"/></label>
      <label>ω (rad/s)<input type="number" step="1000" min="1" value="${s.w}" onchange="updateMr3Param('w', this.value)"/></label>
      <label>φᵤ (độ)<input type="number" step="5" value="${s.phi}" onchange="updateMr3Param('phi', this.value)"/></label>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-5 gap-4">
      <div class="lg:col-span-2 bg-[var(--card)] border border-[var(--border)] rounded-xl p-4 space-y-2">
        <h3 class="text-sm font-bold">Mạch xác lập điều hòa RL (nguồn DC + AC)</h3>
        ${svgMr3()}
        <div class="text-xs bg-[var(--content)] border border-[var(--border)] rounded-lg p-3">
          <strong>Đề bài (Mạch xác lập điều hòa):</strong> Cho $R = ${s.R}\\ \\Omega$, $L = ${s.LmH}\\text{ mH}$, nguồn $u(t) = ${s.U0} + ${s.U1rms}\\sqrt{2}\\cos(${s.w}t ${mrFmtSignedDeg(s.phi)})\\text{ V}$. Tính dòng điện $i(t)$ chạy qua mạch (mở rộng $I_{\\text{rms}}$ và $P$).
        </div>
      </div>
      <div class="lg:col-span-3 bg-[var(--card)] border border-[var(--border)] rounded-xl p-4 space-y-2">
        <div class="flex items-center justify-between">
          <h3 class="text-sm font-bold">Dạng sóng 2 chu kỳ: $i(t) = I_0 + i_1(t)$</h3>
          <span class="text-xs text-[var(--muted-foreground)]">Đậm: $i(t)$ · Đứt: $I_0$ · Mảnh: $i_1(t)$</span>
        </div>
        <canvas id="mr3-chart" class="w-full rounded-lg bg-[var(--content)] border border-[var(--border)]" height="225"></canvas>
      </div>
    </div>

    <div class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-4 space-y-3">
      <div class="text-xs font-bold">Tự kiểm tra nhanh kết quả (sai số ±2%)</div>
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
        ${mrCheckBox([
          { id: 'mr3-chk-i0', label: 'Thành phần DC I₀ (A):', placeholder: 'VD: 1' },
          { id: 'mr3-chk-i1m', label: 'Biên độ AC I₁ₘ (A):', placeholder: 'VD: 1.387' },
          { id: 'mr3-chk-irms', label: 'Trị hiệu dụng tổng I_rms (A):', placeholder: 'VD: 1.401' }
        ])}
      </div>
      <div class="flex flex-wrap items-center gap-3">
        <button onclick="checkMr3()" class="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-[var(--primary)] text-[var(--primary-foreground)] cursor-pointer">Kiểm tra</button>
        <div id="mr3-chk-fb" class="text-xs"></div>
      </div>
    </div>

    ${mrStepWrap('mr3', steps)}
  `;
  drawMr3Chart();
}

function checkMr3() {
  const res = solveMr3(mrState.mr3);
  const u1 = parseFloat(document.getElementById('mr3-chk-i0')?.value);
  const u2 = parseFloat(document.getElementById('mr3-chk-i1m')?.value);
  const u3 = parseFloat(document.getElementById('mr3-chk-irms')?.value);
  const near = (u, t) => !isNaN(u) && Math.abs(u - t) / Math.max(Math.abs(t), 0.01) <= 0.02;
  const msgs = [];
  if (!isNaN(u1)) msgs.push(near(u1, res.I0) ? '✅ I₀ đúng' : '❌ I₀ sai');
  if (!isNaN(u2)) msgs.push(near(u2, res.I1m) ? '✅ I₁ₘ đúng' : '❌ I₁ₘ sai');
  if (!isNaN(u3)) msgs.push(near(u3, res.Irms) ? '✅ I_rms đúng' : '❌ I_rms sai');
  const fb = document.getElementById('mr3-chk-fb');
  if (fb) fb.textContent = msgs.length ? msgs.join(' · ') : 'Hãy nhập ít nhất 1 giá trị để kiểm tra.';
}

function drawMr3Chart() {
  const canvas = document.getElementById('mr3-chart');
  if (!canvas) return;
  const s = mrState.mr3;
  const res = solveMr3(s);
  const dpr = window.devicePixelRatio || 1;
  const w = canvas.clientWidth || 380;
  const h = 225;
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  const tc = getThemeColors();
  ctx.clearRect(0, 0, w, h);

  const pad = { l: 42, r: 16, t: 20, b: 28 };
  const pw = w - pad.l - pad.r;
  const ph = h - pad.t - pad.b;
  const yMax = Math.max(Math.abs(res.I0) + res.I1m, 1) * 1.15;
  const yMin = -Math.max(res.I1m, res.I1m - res.I0, 0.5) * 1.15;
  const tx = th => pad.l + (th / (4 * Math.PI)) * pw;
  const ty = y => pad.t + ((yMax - y) / (yMax - yMin)) * ph;

  // Grid & 0 axis
  ctx.strokeStyle = tc.border;
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(pad.l, ty(0)); ctx.lineTo(pad.l + pw, ty(0)); ctx.stroke();
  [0, Math.PI, 2 * Math.PI, 3 * Math.PI, 4 * Math.PI].forEach(th => {
    ctx.beginPath(); ctx.moveTo(tx(th), pad.t); ctx.lineTo(tx(th), pad.t + ph); ctx.stroke();
  });

  // DC line I0
  ctx.strokeStyle = tc.c3;
  ctx.lineWidth = 1.8;
  ctx.setLineDash([5, 4]);
  ctx.beginPath(); ctx.moveTo(pad.l, ty(res.I0)); ctx.lineTo(pad.l + pw, ty(res.I0)); ctx.stroke();
  ctx.setLineDash([]);

  // AC component i1(t)
  const phiRad = res.phiI * Math.PI / 180;
  ctx.strokeStyle = tc.c2;
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  for (let i = 0; i <= 240; i++) {
    const th = (i / 240) * 4 * Math.PI;
    const y = res.I1m * Math.cos(th + phiRad);
    if (i === 0) ctx.moveTo(tx(th), ty(y)); else ctx.lineTo(tx(th), ty(y));
  }
  ctx.stroke();

  // Total i(t)
  ctx.strokeStyle = tc.c1;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  for (let i = 0; i <= 240; i++) {
    const th = (i / 240) * 4 * Math.PI;
    const y = res.I0 + res.I1m * Math.cos(th + phiRad);
    if (i === 0) ctx.moveTo(tx(th), ty(y)); else ctx.lineTo(tx(th), ty(y));
  }
  ctx.stroke();

  ctx.fillStyle = tc.muted;
  ctx.font = '11px ui-monospace, monospace';
  ctx.fillText('0', tx(0) - 3, pad.t + ph + 16);
  ctx.fillText('T', tx(2 * Math.PI) - 4, pad.t + ph + 16);
  ctx.fillText('2T', tx(4 * Math.PI) - 10, pad.t + ph + 16);
  ctx.fillText(fmt(yMax, 1) + 'A', 4, pad.t + 10);
  ctx.fillText('0A', 16, ty(0) + 4);
}

// ==================== MR4: QUÁ ĐỘ RC BƯỚC NHẢY u(t) = E·1(t) (CÂU 5 · HÌNH 4) ====================
function svgMr4() {
  return `
    <svg class="circuit w-full max-w-[400px] mx-auto block" viewBox="0 0 400 185" role="img" aria-label="Sơ đồ mạch quá độ RC với nguồn bước nhảy">
      <circle cx="44" cy="44" r="3.5" class="comp"/>
      <circle cx="44" cy="146" r="3.5" class="comp"/>
      <line x1="26" y1="56" x2="26" y2="132" class="wire"/>
      <polygon points="26,138 21,128 31,128" class="node-dot"/>
      <text x="10" y="99" class="label-accent">u</text>
      <text x="20" y="42" class="label-muted">+</text>
      <text x="20" y="152" class="label-muted">−</text>
      <!-- R1 -->
      <line x1="48" y1="44" x2="108" y2="44" class="wire"/>
      <rect x="108" y="35" width="46" height="18" rx="2" class="comp"/>
      <text x="131" y="27" text-anchor="middle">R₁</text>
      <line x1="154" y1="44" x2="322" y2="44" class="wire"/>
      <circle cx="222" cy="44" r="3.5" class="node-dot"/>
      <!-- C shunt -->
      <line x1="222" y1="44" x2="222" y2="88" class="wire"/>
      <line x1="205" y1="88" x2="239" y2="88" class="wire"/>
      <line x1="205" y1="98" x2="239" y2="98" class="wire"/>
      <text x="196" y="98" text-anchor="end">C</text>
      <text x="246" y="78" class="label-muted">+</text>
      <text x="246" y="114" class="label-muted">−</text>
      <line x1="222" y1="98" x2="222" y2="146" class="wire"/>
      <circle cx="222" cy="146" r="3" class="node-dot"/>
      <!-- R2 shunt -->
      <line x1="322" y1="44" x2="322" y2="73" class="wire"/>
      <rect x="313" y="73" width="18" height="44" rx="2" class="comp"/>
      <text x="339" y="99">R₂</text>
      <line x1="322" y1="117" x2="322" y2="146" class="wire"/>
      <!-- Bottom rail -->
      <line x1="48" y1="146" x2="322" y2="146" class="wire"/>
      <text x="222" y="170" text-anchor="middle" class="label-muted">u(t) = E · 1(t), điều kiện đầu uC(0⁻) = 0</text>
    </svg>
  `;
}

function solveMr4(s) {
  const Req = (s.R1 * s.R2) / (s.R1 + s.R2);
  const tauMs = Req * s.CuF * 1e-3;
  const alpha = 1000 / tauMs;
  const Uinf = s.E * s.R2 / (s.R1 + s.R2);
  return { Req, tauMs, alpha, Uinf };
}

function loadMr4Preset(mode) {
  if (mode === 'de04') {
    mrState.mr4 = { R1: 12, R2: 60, CuF: 20, E: 12, preset: 'de04' };
  } else {
    const R1 = mrPick([10, 12, 15, 20, 30]);
    const R2 = mrPick([20, 30, 40, 60]);
    mrState.mr4 = {
      R1, R2,
      CuF: mrPick([10, 20, 25, 50, 100]),
      E: mrPick([10, 12, 15, 20, 24]),
      preset: 'random'
    };
  }
  mrStepState.mr4 = 0;
  renderMrActive();
}

function updateMr4Param(field, val) {
  const num = parseFloat(val);
  if (isNaN(num) || num <= 0) return;
  mrState.mr4[field] = num;
  mrState.mr4.preset = 'custom';
  renderMrActive();
}

function renderMr4(box) {
  const s = mrState.mr4;
  const res = solveMr4(s);
  const steps = [
    {
      title: 'Điều kiện đầu & chuyển sang miền toán tử Laplace',
      body: `Vì nguồn tác động là hàm bước nhảy $u(t) = ${s.E}\\cdot 1(t)$ (tại $t < 0$ mạch chưa có nguồn) nên $u_C(0^-) = u_C(0^+) = 0\\text{ V}$.<br/>
             Trong miền $s$: $U(s) = \\dfrac{${s.E}}{s}$ và $Z_C(s) = \\dfrac{1}{sC}$.`
    },
    {
      title: 'Tìm ảnh Laplace $U_C(s)$ bằng phân áp (hoặc Thevenin)',
      body: `Nhánh song song $Z_{RC}(s) = R_2 \\parallel \\dfrac{1}{sC} = \\dfrac{R_2}{1 + sR_2C}$. Phân áp:
             $$U_C(s) = U(s)\\cdot\\frac{Z_{RC}(s)}{R_1 + Z_{RC}(s)} = \\frac{${s.E}R_2}{s\\left[(R_1 + R_2) + sR_1R_2C\\right]}$$
             Đặt $R_{\\text{td}} = R_1 \\parallel R_2 = \\dfrac{${s.R1}\\cdot ${s.R2}}{${s.R1}+${s.R2}} = ${fmt(res.Req, 4)}\\ \\Omega$, &nbsp; $\\tau = R_{\\text{td}}C = ${fmt(res.tauMs, 4)}\\text{ ms}$, &nbsp; $\\alpha = \\dfrac{1}{\\tau} = ${fmt(res.alpha, 2)}\\text{ s}^{-1}$ và $U_\\infty = ${s.E}\\cdot\\dfrac{${s.R2}}{${s.R1}+${s.R2}} = ${fmt(res.Uinf, 4)}\\text{ V}$.
             $$U_C(s) = \\frac{${fmt(res.Uinf, 4)}\\cdot ${fmt(res.alpha, 2)}}{s(s + ${fmt(res.alpha, 2)})} = \\frac{${fmt(res.Uinf, 4)}}{s} - \\frac{${fmt(res.Uinf, 4)}}{s + ${fmt(res.alpha, 2)}}$$`
    },
    {
      title: 'Biến đổi Laplace ngược tìm điện áp quá độ $u_C(t)$',
      body: `$$u_C(t) = ${fmt(res.Uinf, 4)}\\left(1 - e^{-${fmt(res.alpha, 2)}t}\\right)\\cdot 1(t)\\ \\text{V}$$`
    },
    {
      title: 'Kiểm chứng nhanh theo giá trị biên & định lý Thevenin',
      body: `• Tại $t = 0^+$: $u_C(0^+) = ${fmt(res.Uinf, 4)}(1 - 1) = 0\\text{ V}$ (khớp điều kiện đầu).<br/>
             • Tại $t \\to \\infty$: $u_C(\\infty) = ${fmt(res.Uinf, 4)}\\text{ V}$ (tụ hở mạch, cầu chia áp $R_1, R_2$).<br/>
             • Tại $t = \\tau = ${fmt(res.tauMs, 4)}\\text{ ms}$: $u_C(\\tau) \\approx 0.6321\\cdot U_\\infty = ${fmt(res.Uinf * (1 - Math.exp(-1)), 3)}\\text{ V}$.`
    }
  ];

  box.innerHTML = `
    <div class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
      <div class="flex flex-wrap items-center gap-2">
        <button class="pill-btn px-3 py-1.5 rounded-lg text-xs font-semibold border border-[var(--border)] bg-[var(--content)] cursor-pointer" data-active="${s.preset === 'de04'}" onclick="loadMr4Preset('de04')">Đề 04 gốc (Câu 5 · Hình 4)</button>
        <button class="pill-btn px-3 py-1.5 rounded-lg text-xs font-semibold border border-[var(--border)] bg-[var(--content)] cursor-pointer" data-active="${s.preset === 'random'}" onclick="loadMr4Preset('random')">🎲 Sinh bài mới</button>
      </div>
      <div class="flex flex-wrap items-center gap-2 text-xs">
        <label>R₁ (Ω): <input type="number" step="1" min="0.1" value="${s.R1}" onchange="updateMr4Param('R1', this.value)" class="!w-16 text-xs"/></label>
        <label>R₂ (Ω): <input type="number" step="1" min="0.1" value="${s.R2}" onchange="updateMr4Param('R2', this.value)" class="!w-16 text-xs"/></label>
        <label>C (µF): <input type="number" step="5" min="0.1" value="${s.CuF}" onchange="updateMr4Param('CuF', this.value)" class="!w-16 text-xs"/></label>
        <label>E (V): <input type="number" step="1" min="0.1" value="${s.E}" onchange="updateMr4Param('E', this.value)" class="!w-16 text-xs"/></label>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-5 gap-4">
      <div class="lg:col-span-2 bg-[var(--card)] border border-[var(--border)] rounded-xl p-4 space-y-2">
        <h3 class="text-sm font-bold">Mạch quá độ RC chịu hàm bước nhảy</h3>
        ${svgMr4()}
        <div class="text-xs bg-[var(--content)] border border-[var(--border)] rounded-lg p-3">
          <strong>Đề bài:</strong> Cho $C = ${s.CuF}\\ \\mu\\text{F}$, $R_1 = ${s.R1}\\ \\Omega$, $R_2 = ${s.R2}\\ \\Omega$, điện áp tác động $u(t) = ${s.E}\\cdot 1(t)\\text{ V}$. Xác định dạng điện áp quá độ trên tụ điện $C$.
        </div>
      </div>
      <div class="lg:col-span-3 bg-[var(--card)] border border-[var(--border)] rounded-xl p-4 space-y-2">
        <div class="flex items-center justify-between">
          <h3 class="text-sm font-bold">Đáp ứng quá độ $u_C(t)$ trên $t \\in [0, 5\\tau]$</h3>
          <span class="text-xs mono text-[var(--primary)]">τ = ${fmt(res.tauMs, 3)} ms · U∞ = ${fmt(res.Uinf, 2)} V</span>
        </div>
        <canvas id="mr4-chart" class="w-full rounded-lg bg-[var(--content)] border border-[var(--border)]" height="225"></canvas>
      </div>
    </div>

    <div class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-4 space-y-3">
      <div class="text-xs font-bold">Tự kiểm tra nhanh kết quả (sai số ±2%)</div>
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
        ${mrCheckBox([
          { id: 'mr4-chk-uinf', label: 'Giá trị xác lập uC(∞) (V):', placeholder: 'VD: 10' },
          { id: 'mr4-chk-tau', label: 'Hằng số thời gian τ (ms):', placeholder: 'VD: 0.2' },
          { id: 'mr4-chk-alpha', label: 'Hệ số mũ α = 1/τ (s⁻¹):', placeholder: 'VD: 5000' }
        ])}
      </div>
      <div class="flex flex-wrap items-center gap-3">
        <button onclick="checkMr4()" class="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-[var(--primary)] text-[var(--primary-foreground)] cursor-pointer">Kiểm tra</button>
        <div id="mr4-chk-fb" class="text-xs"></div>
      </div>
    </div>

    ${mrStepWrap('mr4', steps)}
  `;
  drawMr4Chart();
}

function checkMr4() {
  const res = solveMr4(mrState.mr4);
  const u1 = parseFloat(document.getElementById('mr4-chk-uinf')?.value);
  const u2 = parseFloat(document.getElementById('mr4-chk-tau')?.value);
  const u3 = parseFloat(document.getElementById('mr4-chk-alpha')?.value);
  const near = (u, t) => !isNaN(u) && Math.abs(u - t) / Math.max(Math.abs(t), 0.01) <= 0.02;
  const msgs = [];
  if (!isNaN(u1)) msgs.push(near(u1, res.Uinf) ? '✅ uC(∞) đúng' : '❌ uC(∞) sai');
  if (!isNaN(u2)) msgs.push(near(u2, res.tauMs) ? '✅ τ đúng' : '❌ τ sai');
  if (!isNaN(u3)) msgs.push(near(u3, res.alpha) ? '✅ α đúng' : '❌ α sai');
  const fb = document.getElementById('mr4-chk-fb');
  if (fb) fb.textContent = msgs.length ? msgs.join(' · ') : 'Hãy nhập ít nhất 1 giá trị để kiểm tra.';
}

function drawMr4Chart() {
  const canvas = document.getElementById('mr4-chart');
  if (!canvas) return;
  const res = solveMr4(mrState.mr4);
  const dpr = window.devicePixelRatio || 1;
  const w = canvas.clientWidth || 380;
  const h = 225;
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  const tc = getThemeColors();
  ctx.clearRect(0, 0, w, h);

  const pad = { l: 42, r: 16, t: 22, b: 28 };
  const pw = w - pad.l - pad.r;
  const ph = h - pad.t - pad.b;
  const yMax = res.Uinf * 1.18;
  const tx = k => pad.l + (k / 5) * pw;
  const ty = y => pad.t + ph - (y / yMax) * ph;

  // Grid
  ctx.strokeStyle = tc.border;
  ctx.lineWidth = 1;
  for (let k = 0; k <= 5; k++) {
    ctx.beginPath(); ctx.moveTo(tx(k), pad.t); ctx.lineTo(tx(k), pad.t + ph); ctx.stroke();
  }
  ctx.beginPath(); ctx.moveTo(pad.l, ty(0)); ctx.lineTo(pad.l + pw, ty(0)); ctx.stroke();

  // Asymptote Uinf
  ctx.setLineDash([5, 4]);
  ctx.strokeStyle = tc.c2;
  ctx.beginPath(); ctx.moveTo(pad.l, ty(res.Uinf)); ctx.lineTo(pad.l + pw, ty(res.Uinf)); ctx.stroke();
  ctx.setLineDash([]);

  // Curve
  ctx.strokeStyle = tc.c1;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  for (let i = 0; i <= 200; i++) {
    const k = (i / 200) * 5;
    const u = res.Uinf * (1 - Math.exp(-k));
    if (i === 0) ctx.moveTo(tx(k), ty(u)); else ctx.lineTo(tx(k), ty(u));
  }
  ctx.stroke();

  // Point t = tau
  const uTau = res.Uinf * (1 - Math.exp(-1));
  ctx.setLineDash([3, 3]);
  ctx.strokeStyle = tc.c3;
  ctx.beginPath();
  ctx.moveTo(tx(1), ty(0)); ctx.lineTo(tx(1), ty(uTau)); ctx.lineTo(pad.l, ty(uTau));
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = tc.c3;
  ctx.beginPath(); ctx.arc(tx(1), ty(uTau), 4.5, 0, Math.PI * 2); ctx.fill();
  ctx.font = '11px ui-monospace, monospace';
  ctx.fillText(`63.2% (${fmt(uTau, 2)}V)`, tx(1) + 6, ty(uTau) + 14);

  // Axis labels
  ctx.fillStyle = tc.muted;
  for (let k = 0; k <= 5; k++) ctx.fillText(k === 0 ? '0' : `${k}τ`, tx(k) - 6, pad.t + ph + 16);
  ctx.fillStyle = tc.c2;
  ctx.fillText(`U∞=${fmt(res.Uinf, 1)}V`, pad.l + 4, ty(res.Uinf) - 5);
}
