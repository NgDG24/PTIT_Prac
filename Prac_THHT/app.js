const STORAGE_KEY = "tel1368_study_state_v1";

const defaultState = {
  theme: "light",
  theoryStatus: {},
  practiceStatus: {},
  practiceNotes: {},
  practiceRubric: {},
  decuongStatus: {},
  decuongNotes: {},
  decuongRubric: {},
  roadmapChecked: {},
  exampleStatus: {},
  exampleNotes: {},
  examNotes: {},
  examRubric: {},
  examScores: {},
  a4Checked: {}
};

let state = loadState();
let currentView = "dashboard";
let activePracticeGroup = "Tất cả";
let activeDecuongGroup = "Tất cả";
let activeExampleChapter = "Tất cả";
let activeExamId = MOCK_EXAMS[0].id;
let examSubmitted = {};
let examTimerInterval = null;
let examSecondsLeft = 90 * 60;
let examTimerRunning = false;
let searchQuery = "";

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? { ...defaultState, ...JSON.parse(raw) } : { ...defaultState };
  } catch {
    return { ...defaultState };
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  updateTopStats();
}

function applyTheme() {
  document.documentElement.setAttribute("data-theme", state.theme);
  const btn = document.getElementById("themeToggle");
  if (btn) {
    btn.textContent = state.theme === "dark" ? "☀️ Giao diện sáng" : "🌙 Giao diện tối";
  }
}

function renderMath(container = document.body) {
  if (typeof renderMathInElement === "function") {
    renderMathInElement(container, {
      delimiters: [
        { left: "$$", right: "$$", display: true },
        { left: "$", right: "$", display: false }
      ],
      throwOnError: false
    });
  }
}

function getStats() {
  const theoryDone = THEORY_DATA.filter(t => state.theoryStatus[t.id] === "done").length;
  const practiceDone = PRACTICE_DATA.filter(p => state.practiceStatus[p.id] === "done").length;
  const decuongDone = DECUONG_EXERCISES.filter(d => state.decuongStatus[d.id] === "done").length;
  const allRoadmapTasks = ROADMAP_DATA.flatMap(d => d.tasks);
  const roadmapDone = allRoadmapTasks.filter(t => state.roadmapChecked[t.id]).length;
  const allA4Blocks = [
    ...CHEATSHEET_DATA.side1.col1,
    ...CHEATSHEET_DATA.side1.col2,
    ...CHEATSHEET_DATA.side2.col1,
    ...CHEATSHEET_DATA.side2.col2
  ];
  const a4Done = allA4Blocks.filter(b => state.a4Checked[b.id]).length;
  const examsCompleted = Object.keys(state.examScores).length;
  return {
    theoryDone,
    theoryTotal: THEORY_DATA.length,
    practiceDone,
    practiceTotal: PRACTICE_DATA.length,
    decuongDone,
    decuongTotal: DECUONG_EXERCISES.length,
    roadmapDone,
    roadmapTotal: allRoadmapTasks.length,
    a4Done,
    a4Total: allA4Blocks.length,
    examsCompleted,
    examsTotal: MOCK_EXAMS.length
  };
}

function updateTopStats() {
  const s = getStats();
  const dEl = document.getElementById("topDecuongProgress");
  const tEl = document.getElementById("topTheoryProgress");
  const pEl = document.getElementById("topPracticeProgress");
  if (dEl) dEl.textContent = `Đề cương PDF: ${s.decuongDone}/${s.decuongTotal}`;
  if (tEl) tEl.textContent = `Lý thuyết: ${s.theoryDone}/${s.theoryTotal}`;
  if (pEl) pEl.textContent = `Bài tập: ${s.practiceDone}/${s.practiceTotal}`;
}

function setView(viewName) {
  currentView = viewName;
  document.querySelectorAll(".nav-item").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.view === viewName);
  });
  document.getElementById("sidebar")?.classList.remove("open");
  renderCurrentView();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderCurrentView() {
  const root = document.getElementById("appView");
  if (!root) return;

  if (searchQuery.trim() && currentView === "dashboard") {
    renderSearchResults(root);
    renderMath(root);
    return;
  }

  switch (currentView) {
    case "dashboard":
      renderDashboard(root);
      break;
    case "roadmap":
      renderRoadmap(root);
      break;
    case "pdf_theory":
      renderPdfTheory(root);
      break;
    case "pdf_d1":
    case "pdf_d2":
    case "pdf_d3":
    case "pdf_d4":
      renderPdfDang(root, currentView);
      break;
    case "decuong":
      renderDecuong(root);
      break;
    case "theory":
      renderTheory(root);
      break;
    case "practice":
      renderPractice(root);
      break;
    case "examples":
      renderExamples(root);
      break;
    case "exam":
      renderExam(root);
      break;
    case "cheatsheet":
      renderCheatsheet(root);
      break;
  }
  renderMath(root);
}

/* ==================== DASHBOARD ==================== */
function renderDashboard(root) {
  const s = getStats();
  const dPct = Math.round((s.decuongDone / s.decuongTotal) * 100);
  const rPct = Math.round((s.roadmapDone / s.roadmapTotal) * 100);
  const tPct = Math.round((s.theoryDone / s.theoryTotal) * 100);
  const pPct = Math.round((s.practiceDone / s.practiceTotal) * 100);
  const aPct = Math.round((s.a4Done / s.a4Total) * 100);
  const ePct = Math.round((s.examsCompleted / s.examsTotal) * 100);

  const reviewTheory = THEORY_DATA.filter(t => state.theoryStatus[t.id] === "review");
  const reviewPractice = PRACTICE_DATA.filter(p => state.practiceStatus[p.id] === "review");
  const reviewDecuong = DECUONG_EXERCISES.filter(d => state.decuongStatus[d.id] === "review");

  root.innerHTML = `
    <div class="page-header">
      <div>
        <h2>Tổng quan ôn thi cuối kỳ TEL1368</h2>
        <p>Hình thức: Tự luận, đề đóng (Chương 1–6) • Được mang 01 tờ A4 viết tay 2 mặt</p>
      </div>
      <div class="action-row" style="margin-bottom:0">
        <button class="btn btn-primary" onclick="setView('pdf_d1')">🎯 Ôn từng dạng PDF</button>
        <button class="btn" onclick="setView('roadmap')">🗺️ Roadmap 7 ngày</button>
        <button class="btn" onclick="openExamById('exam3')">⏱️ Đề thi thử Đề cương</button>
      </div>
    </div>

    <div class="pdf-hub-grid">
      <div class="pdf-hub-card">
        <div>
          <span class="badge badge-blue">Phần 1 · Lý thuyết PDF</span>
          <h3 style="margin:6px 0 4px;font-size:15px">4 mục Lý thuyết &amp; 8 câu Drill</h3>
          <p style="font-size:12.5px;color:var(--text-muted);margin:0">6 loại tín hiệu, 4 tính chất hệ thống, CTFT/DTFT/LT/ZT + ROC, LTI &amp; tích chập.</p>
        </div>
        <button class="btn btn-primary btn-sm" onclick="setView('pdf_theory')">Ôn Phần 1 →</button>
      </div>
      <div class="pdf-hub-card">
        <div>
          <span class="badge badge-purple">Dạng 1 · Phần 2 PDF</span>
          <h3 style="margin:6px 0 4px;font-size:15px">CTFT &amp; Hệ LTI liên tục</h3>
          <p style="font-size:12.5px;color:var(--text-muted);margin:0">Tra bảng $X(\\omega),H(\\omega) \\to |Y(\\omega)|,\\arg Y(\\omega) \\to y(t)$ + tự sinh bài mới.</p>
        </div>
        <button class="btn btn-primary btn-sm" onclick="setView('pdf_d1')">Luyện Dạng 1 →</button>
      </div>
      <div class="pdf-hub-card">
        <div>
          <span class="badge badge-purple">Dạng 2 · Phần 2 PDF</span>
          <h3 style="margin:6px 0 4px;font-size:15px">Tích chập &amp; DTFT rời rạc</h3>
          <p style="font-size:12.5px;color:var(--text-muted);margin:0">Tổng xung $\\delta[n-k] \\to y[n]$, nhân $X(e^{j\\omega})H(e^{j\\omega})$ &amp; IDTFT kiểm chứng.</p>
        </div>
        <button class="btn btn-primary btn-sm" onclick="setView('pdf_d2')">Luyện Dạng 2 →</button>
      </div>
      <div class="pdf-hub-card">
        <div>
          <span class="badge badge-purple">Dạng 3 · Phần 2 PDF</span>
          <h3 style="margin:6px 0 4px;font-size:15px">Sơ đồ khối Z, ROC &amp; BIBO</h3>
          <p style="font-size:12.5px;color:var(--text-muted);margin:0">Đọc sơ đồ hồi tiếp $\\to H(z)$, cực–zero, ROC, BIBO, $h[n]$ &amp; PT sai phân.</p>
        </div>
        <button class="btn btn-primary btn-sm" onclick="setView('pdf_d3')">Luyện Dạng 3 →</button>
      </div>
      <div class="pdf-hub-card">
        <div>
          <span class="badge badge-purple">Dạng 4 · Phần 2 PDF</span>
          <h3 style="margin:6px 0 4px;font-size:15px">Sơ đồ tích phân &amp; Laplace</h3>
          <p style="font-size:12.5px;color:var(--text-muted);margin:0">Bộ $\\int dt$ &amp; hồi tiếp $\\to$ PT vi phân, LT điều kiện nghỉ $=0$, $x(t)=u(t) \\to y(t)$.</p>
        </div>
        <button class="btn btn-primary btn-sm" onclick="setView('pdf_d4')">Luyện Dạng 4 →</button>
      </div>
    </div>

    <div class="grid-4">
      <div class="card stat-card">
        <div class="stat-label">Bài tập Đề cương PDF</div>
        <div class="stat-value">${s.decuongDone} / ${s.decuongTotal}</div>
        <div class="progress-bar"><div class="progress-fill" style="width:${dPct}%"></div></div>
      </div>
      <div class="card stat-card">
        <div class="stat-label">Roadmap 7 ngày</div>
        <div class="stat-value">${s.roadmapDone} / ${s.roadmapTotal}</div>
        <div class="progress-bar"><div class="progress-fill" style="width:${rPct}%"></div></div>
      </div>
      <div class="card stat-card">
        <div class="stat-label">Lý thuyết &amp; 7 dạng</div>
        <div class="stat-value">${s.theoryDone + s.practiceDone} / ${s.theoryTotal + s.practiceTotal}</div>
        <div class="progress-bar"><div class="progress-fill" style="width:${Math.round(((s.theoryDone+s.practiceDone)/(s.theoryTotal+s.practiceTotal))*100)}%"></div></div>
      </div>
      <div class="card stat-card">
        <div class="stat-label">Thi thử &amp; Tờ A4</div>
        <div class="stat-value">${s.examsCompleted}/${s.examsTotal} đề · ${s.a4Done}/${s.a4Total} A4</div>
        <div class="progress-bar"><div class="progress-fill" style="width:${Math.round((ePct + aPct)/2)}%"></div></div>
      </div>
    </div>

    <div class="grid-2">
      <div class="card">
        <h3 style="margin-top:0">🎯 Lộ trình ôn thi chuẩn Đề cương PDF</h3>
        <ol style="padding-left:20px; margin-bottom:12px">
          <li style="margin-bottom:8px"><b>Ngày 1 – Quét Phần 1 Lý thuyết:</b> 6 loại tín hiệu (nhân quả/phi nhân quả, tương tự/số), 4 tính chất hệ thống, LTI &amp; 4 phép biến đổi + ROC.</li>
          <li style="margin-bottom:8px"><b>Ngày 2–3 – Miền tần số (BT1 &amp; BT2):</b> CTFT liên tục (xét dấu &amp; điểm 0 của phổ pha), tích chập tổng xung &amp; khai triển DTFT ngược.</li>
          <li style="margin-bottom:8px"><b>Ngày 4–5 – Sơ đồ khối (BT3 &amp; BT4):</b> Đọc sơ đồ khối tìm $H(z)$ (cực–zero, ROC, BIBO, $h[n]$, PTSP) và sơ đồ bộ tích phân tìm $Y(s) \to y(t)$.</li>
          <li><b>Ngày 6–7 – Tờ A4 &amp; Thi thử 90 phút:</b> Chép Tờ A4 2 mặt và làm <b>Đề thi thử số 3</b> chuẩn đề cương PDF.</li>
        </ol>
        <button class="btn btn-primary btn-sm" onclick="setView('roadmap')">Mở Roadmap tương tác 7 ngày →</button>
      </div>

      <div class="card">
        <h3 style="margin-top:0">⚠️ Mục đánh dấu "Cần xem lại" &amp; Điểm thi thử</h3>
        ${reviewTheory.length === 0 && reviewPractice.length === 0 && reviewDecuong.length === 0
          ? `<p style="color:var(--text-muted)">Chưa có mục nào đánh dấu "Cần xem lại". Khi học, bạn có thể bấm nút <b>Cần xem lại</b> ở các câu khó để gom về đây ôn trước ngày thi.</p>`
          : `<ul>
              ${reviewDecuong.map(d => `<li><span class="badge badge-amber">${d.group}</span> <a href="#" onclick="openDecuongGroup('${d.group}');return false;">${d.title}</a></li>`).join("")}
              ${reviewTheory.map(t => `<li><span class="badge badge-amber">Lý thuyết</span> <a href="#" onclick="setView('theory');return false;">Câu ${t.num}: ${t.title}</a></li>`).join("")}
              ${reviewPractice.map(p => `<li><span class="badge badge-amber">${p.group}</span> <a href="#" onclick="setView('practice');return false;">${p.title}</a></li>`).join("")}
            </ul>`
        }
        <hr style="border:none;border-top:1px solid var(--border);margin:14px 0" />
        <strong>Lịch sử điểm thi thử tự chấm:</strong>
        ${Object.keys(state.examScores).length === 0
          ? `<p style="color:var(--text-muted);margin:6px 0 0">Chưa có bài thi thử nào được chấm.</p>`
          : `<ul style="margin:6px 0 0">${MOCK_EXAMS.map(e => state.examScores[e.id] !== undefined ? `<li>${e.title}: <b>${state.examScores[e.id].toFixed(2)} / 10 điểm</b></li>` : "").join("")}</ul>`
        }
      </div>
    </div>
  `;
}

/* ==================== ROADMAP ==================== */
function renderRoadmap(root) {
  const s = getStats();
  const rPct = Math.round((s.roadmapDone / s.roadmapTotal) * 100);

  root.innerHTML = `
    <div class="page-header">
      <div>
        <h2>Roadmap ôn thi 7 ngày (Chuẩn Đề cương PDF)</h2>
        <p>Lộ trình 4 giai đoạn bám sát 4 phần Lý thuyết và 4 dạng Bài tập trong <code>De_cuong_on_tap_Tin_hieu_va_he_thong.pdf</code>.</p>
      </div>
      <div class="action-row" style="margin-bottom:0">
        <span class="badge badge-blue" style="font-size:13px;padding:7px 12px">Hoàn thành: ${s.roadmapDone} / ${s.roadmapTotal} (${rPct}%)</span>
      </div>
    </div>

    <div class="card" style="padding:14px 20px">
      <div class="progress-bar" style="margin-top:0;height:10px"><div class="progress-fill" style="width:${rPct}%"></div></div>
    </div>

    ${ROADMAP_DATA.map(d => {
      const doneInDay = d.tasks.filter(t => state.roadmapChecked[t.id]).length;
      return `
        <div class="roadmap-day">
          <div class="roadmap-day-head">
            <div>
              <div class="item-meta">
                <span class="badge badge-blue">${d.day}</span>
                <span class="badge badge-purple">${d.phase}</span>
                <span class="badge ${doneInDay === d.tasks.length ? "badge-green" : "badge-gray"}">${doneInDay}/${d.tasks.length} xong</span>
              </div>
              <h3 class="item-title">${d.target}</h3>
            </div>
            <button class="btn btn-primary btn-sm" onclick="runRoadmapAction('${d.actionType}')">${d.actionLabel} →</button>
          </div>
          <div class="roadmap-tasks">
            ${d.tasks.map(t => {
              const checked = !!state.roadmapChecked[t.id];
              return `
                <label class="roadmap-task ${checked ? "done" : ""}">
                  <input type="checkbox" ${checked ? "checked" : ""} onchange="toggleRoadmapTask('${t.id}', this.checked)" />
                  <span>${t.text}</span>
                </label>
              `;
            }).join("")}
          </div>
        </div>
      `;
    }).join("")}

    <div class="grid-2">
      <div class="card">
        <h3 style="margin-top:0">⏱️ Phân bổ 90 phút trong phòng thi</h3>
        <table class="a4-table">
          <thead><tr><th>Mục bài</th><th>Thời gian</th><th>Lưu ý trình bày</th></tr></thead>
          <tbody>
            <tr><td>Đọc đề &amp; gạch từ khóa</td><td>3 phút</td><td>Khoanh rõ: liên tục/rời rạc, điều kiện đầu $=0$, dấu hồi tiếp $+$/$-$.</td></tr>
            <tr><td>Lý thuyết (Phần 1)</td><td>15 phút</td><td>Trình bày đủ khái niệm, công thức kiểm tra và ít nhất 1 ví dụ minh họa.</td></tr>
            <tr><td>BT1 (CTFT liên tục)</td><td>17 phút</td><td>Chú ý đổi dấu mẫu số và điểm bằng $0$ của phổ pha $\\arg Y(\\omega)$.</td></tr>
            <tr><td>BT2 (Tích chập &amp; DTFT)</td><td>15 phút</td><td>Kiểm tra chéo tổng mẫu $\\sum y[n] = (\\sum x[n])(\\sum h[n])$.</td></tr>
            <tr><td>BT3 (Sơ đồ khối Z &amp; ROC)</td><td>16 phút</td><td>Nêu rõ ROC, so sánh với $|z|=1$ trước khi kết luận ổn định BIBO.</td></tr>
            <tr><td>BT4 (Tích phân &amp; Laplace)</td><td>16 phút</td><td>Ghi rõ bước đặt điều kiện đầu bằng $0$ và kiểm tra $y(0^+), y(\\infty)$.</td></tr>
            <tr><td>Rà soát 5 chốt chặn</td><td>8 phút</td><td>Kiểm tra lại $u(t)/u[n]$, cực âm dương ở bộ cộng, đơn vị rad/s.</td></tr>
          </tbody>
        </table>
      </div>

      <div class="card">
        <h3 style="margin-top:0">🚨 5 lỗi mất điểm kinh điển theo Đề cương PDF</h3>
        <ul style="padding-left:18px;margin-bottom:0">
          <li style="margin-bottom:8px"><b>1. Sai phổ pha $\\arg Y(\\omega)$ khi $Y(\\omega)$ đổi dấu:</b> Không được viết mù quáng $-\\arctan(\\text{Im}/\\text{Re})$ khi phần thực âm hoặc khi hàm $\\text{Sa}$ đổi dấu (nhảy pha $\\pm\\pi$).</li>
          <li style="margin-bottom:8px"><b>2. Quên dấu hệ số hồi tiếp trên sơ đồ khối:</b> Luôn nhìn kỹ ký hiệu <b>$+$</b> hay <b>$-$</b> ở từng đầu vào của bộ cộng.</li>
          <li style="margin-bottom:8px"><b>3. Kết luận ổn định BIBO không kèm ROC:</b> Phải nêu rõ ROC (nhân quả $|z|>r_{\\max}$) rồi chỉ ra ROC có chứa $|z|=1$ hay không.</li>
          <li style="margin-bottom:8px"><b>4. Thiếu $u(t)$ hoặc $u[n]$ khi biến đổi ngược:</b> Kết quả $y(t), h[n]$ nhân quả bắt buộc nhân kèm $u(t)$ hoặc $u[n]$.</li>
          <li><b>5. Đọc nhầm thứ tự đạo hàm trên bộ tích phân:</b> Đầu ra bộ tích phân cuối là $y(t)$, trước nó là $y'(t)$, đầu ra bộ cộng là $y''(t)$.</li>
        </ul>
      </div>
    </div>
  `;
}

function toggleRoadmapTask(id, checked) {
  state.roadmapChecked[id] = checked;
  saveState();
  renderCurrentView();
}

function runRoadmapAction(type) {
  if (type === "theory") setView("pdf_theory");
  else if (type === "cheatsheet") setView("cheatsheet");
  else if (type === "exam3") openExamById("exam3");
  else if (type === "dc_bt1") setView("pdf_d1");
  else if (type === "dc_bt2") setView("pdf_d2");
  else if (type === "dc_bt3") setView("pdf_d3");
  else if (type === "dc_bt4") setView("pdf_d4");
}

function openExamById(id) {
  activeExamId = id;
  const exam = MOCK_EXAMS.find(e => e.id === id);
  stopExamTimer();
  examSecondsLeft = (exam ? exam.durationMinutes : 90) * 60;
  setView("exam");
}

/* ==================== BÀI TẬP ĐỀ CƯƠNG PDF ==================== */
function renderDecuong(root) {
  const groups = ["Tất cả", "BT1 · CTFT", "BT2 · DTFT", "BT3 · Sơ đồ Z", "BT4 · Laplace"];
  const q = searchQuery.trim().toLowerCase();
  const items = DECUONG_EXERCISES.filter(p => {
    const matchGroup = activeDecuongGroup === "Tất cả" || p.group === activeDecuongGroup;
    const matchQ = !q || (p.title + p.promptHtml + p.solutionHtml + p.remarkHtml + p.chapter + p.source).toLowerCase().includes(q);
    return matchGroup && matchQueryMatch(matchQ);
  });

  root.innerHTML = `
    <div class="page-header">
      <div>
        <h2>Bài tập Đề cương PDF (4 dạng chuẩn · 8 bài tự luận)</h2>
        <p>Bám sát từng gạch đầu dòng trong <code>De_cuong_on_tap_Tin_hieu_va_he_thong.pdf</code>, có sơ đồ khối SVG &amp; thang tự chấm.</p>
      </div>
      <div class="action-row" style="margin-bottom:0">
        <button class="btn btn-sm" onclick="toggleEl('dc-theory-box', this, '📘 Xem đối chiếu Lý thuyết PDF', '🙈 Ẩn đối chiếu Lý thuyết PDF')">📘 Xem đối chiếu Lý thuyết PDF</button>
        <button class="btn btn-primary btn-sm" onclick="openExamById('exam3')">⏱️ Làm Đề thi thử số 3</button>
      </div>
    </div>

    <div id="dc-theory-box" class="card hidden">
      <h3 style="margin-top:0">📘 Tóm tắt nhanh 4 mục Lý thuyết trong Đề cương PDF</h3>
      <div class="grid-2">
        ${DECUONG_THEORY_SUMMARY.map(item => `
          <div class="callout callout-solution" style="margin-top:0">
            <div class="callout-title">${item.title}</div>
            <div>${item.html}</div>
          </div>
        `).join("")}
      </div>
    </div>

    <div class="filter-bar">
      ${groups.map(g => `
        <button class="filter-chip ${activeDecuongGroup === g ? "active" : ""}" onclick="setDecuongGroup('${g}')">${g}</button>
      `).join("")}
    </div>

    ${items.length === 0 ? `<div class="card">Không tìm thấy bài tập nào khớp bộ lọc.</div>` : ""}

    ${items.map((p, idx) => {
      const st = state.decuongStatus[p.id] || "todo";
      const note = state.decuongNotes[p.id] || "";
      const checks = state.decuongRubric[p.id] || [];
      const maxPts = p.rubric.reduce((a, r) => a + r.pts, 0);
      const earnedPts = p.rubric.reduce((a, r, i) => a + (checks[i] ? r.pts : 0), 0);

      return `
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
            <button class="btn btn-sm" onclick="toggleEl('dc-hint-${p.id}', this, '💡 Xem gợi ý', '🙈 Ẩn gợi ý')">💡 Xem gợi ý</button>
            <button class="btn btn-primary btn-sm" onclick="toggleEl('dc-sol-${p.id}', this, '✅ Xem lời giải &amp; Tự chấm', '🙈 Ẩn lời giải')">✅ Xem lời giải &amp; Tự chấm</button>
          </div>

          <div id="dc-hint-${p.id}" class="callout callout-hint hidden">
            <div class="callout-title">💡 Gợi ý hướng giải</div>
            <div>${p.hintHtml}</div>
          </div>

          <div id="dc-sol-${p.id}" class="hidden">
            <div class="callout callout-solution">
              <div class="callout-title">📝 Lời giải chi tiết</div>
              ${p.solutionHtml}
            </div>

            <div class="callout callout-remark">
              <div class="callout-title">⭐ Nhận xét &amp; Kiểm chứng kết quả</div>
              <div>${p.remarkHtml}</div>
            </div>

            <div class="rubric-box">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
                <strong>✔️ Tự chấm điểm theo Rubric</strong>
                <span class="badge badge-green" id="dc-score-${p.id}">${earnedPts.toFixed(2)} / ${maxPts.toFixed(2)} đ</span>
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
    }).join("")}
  `;
}

function matchQueryMatch(b) { return b; }

function setDecuongGroup(g) {
  activeDecuongGroup = g;
  renderCurrentView();
}

function openDecuongGroup(g) {
  activeDecuongGroup = g;
  setView("decuong");
}

function setDecuongStatus(id, status) {
  state.decuongStatus[id] = status;
  saveState();
  renderCurrentView();
}

function saveDecuongNote(id, val) {
  state.decuongNotes[id] = val;
  saveState();
}

function toggleDecuongRubric(id, idx, checked) {
  if (!state.decuongRubric[id]) state.decuongRubric[id] = [];
  state.decuongRubric[id][idx] = checked;
  saveState();
  const p = DECUONG_EXERCISES.find(x => x.id === id);
  if (p) {
    const maxPts = p.rubric.reduce((a, r) => a + r.pts, 0);
    const earnedPts = p.rubric.reduce((a, r, i) => a + (state.decuongRubric[id][i] ? r.pts : 0), 0);
    const el = document.getElementById(`dc-score-${id}`);
    if (el) el.textContent = `${earnedPts.toFixed(2)} / ${maxPts.toFixed(2)} đ`;
    const pdEl = document.getElementById(`pd-score-${id}`);
    if (pdEl) pdEl.textContent = `${earnedPts.toFixed(2)} / ${maxPts.toFixed(2)} đ`;
  }
}

/* ==================== THEORY ==================== */
function renderTheory(root) {
  const q = searchQuery.trim().toLowerCase();
  const items = THEORY_DATA.filter(t =>
    !q || (t.title + t.prompt + t.answerHtml + t.chapter).toLowerCase().includes(q)
  );

  root.innerHTML = `
    <div class="page-header">
      <div>
        <h2>Lý thuyết tự luận (8 câu chuẩn đề cương)</h2>
        <p>Tự nhẩm hoặc viết dàn ý ra nháp trước khi bấm <b>Hiện đáp án chuẩn</b> để nhớ lâu hơn.</p>
      </div>
      <div class="action-row" style="margin-bottom:0">
        <button class="btn btn-sm" onclick="toggleAllTheory(true)">👁️ Hiện tất cả</button>
        <button class="btn btn-sm" onclick="toggleAllTheory(false)">🙈 Ẩn tất cả</button>
      </div>
    </div>

    ${items.length === 0 ? `<div class="card">Không tìm thấy câu lý thuyết nào khớp từ khóa "${escapeHtml(searchQuery)}".</div>` : ""}

    ${items.map(t => {
      const st = state.theoryStatus[t.id] || "todo";
      return `
        <div class="card">
          <div class="item-header">
            <div>
              <div class="item-meta">
                <span class="badge badge-blue">Câu ${t.num}</span>
                <span class="badge badge-gray">${t.chapter}</span>
              </div>
              <h3 class="item-title">${t.title}</h3>
            </div>
            <div class="status-group">
              <button class="status-btn ${st === "todo" ? "active-todo" : ""}" onclick="setTheoryStatus('${t.id}','todo')">Chưa ôn</button>
              <button class="status-btn ${st === "review" ? "active-review" : ""}" onclick="setTheoryStatus('${t.id}','review')">Cần xem lại</button>
              <button class="status-btn ${st === "done" ? "active-done" : ""}" onclick="setTheoryStatus('${t.id}','done')">Đã thuộc</button>
            </div>
          </div>

          <div class="prompt-box"><b>Yêu cầu tự luận:</b> ${t.prompt}</div>

          <div class="action-row">
            <button class="btn btn-primary btn-sm" onclick="toggleEl('th-ans-${t.id}', this, '👁️ Hiện đáp án chuẩn', '🙈 Ẩn đáp án')">👁️ Hiện đáp án chuẩn</button>
          </div>

          <div id="th-ans-${t.id}" class="hidden">
            <div class="callout callout-solution">
              <div class="callout-title">✅ Dàn ý & Công thức chuẩn cần trình bày</div>
              ${t.answerHtml}
            </div>
            <div class="callout callout-hint">
              <div class="callout-title">💡 Lưu ý tránh mất điểm</div>
              <div>${t.pitfalls}</div>
            </div>
          </div>
        </div>
      `;
    }).join("")}
  `;
}

function setTheoryStatus(id, status) {
  state.theoryStatus[id] = status;
  saveState();
  renderCurrentView();
}

function toggleAllTheory(show) {
  THEORY_DATA.forEach(t => {
    const el = document.getElementById(`th-ans-${t.id}`);
    if (el) el.classList.toggle("hidden", !show);
  });
  if (show) renderMath(document.getElementById("appView"));
}

/* ==================== PRACTICE ==================== */
function renderPractice(root) {
  const groups = ["Tất cả", "Dạng 1", "Dạng 2", "Dạng 3", "Dạng 4", "Dạng 5", "Dạng 6", "Dạng 7"];
  const q = searchQuery.trim().toLowerCase();
  const items = PRACTICE_DATA.filter(p => {
    const matchGroup = activePracticeGroup === "Tất cả" || p.group === activePracticeGroup;
    const matchQuery = !q || (p.title + p.promptHtml + p.solutionHtml + p.remarkHtml + p.chapter + p.source).toLowerCase().includes(q);
    return matchGroup && matchQuery;
  });

  root.innerHTML = `
    <div class="page-header">
      <div>
        <h2>Luyện bài tập tự luận theo 7 dạng đề cương</h2>
        <p>Gồm cả bài tập tự học 1–2, bài tập cuối slide và dạng trọng tâm. Mỗi bài có gợi ý, lời giải, nhận xét ăn điểm và thang tự chấm.</p>
      </div>
    </div>

    <div class="filter-bar">
      ${groups.map(g => `
        <button class="filter-chip ${activePracticeGroup === g ? "active" : ""}" onclick="setPracticeGroup('${g}')">${g}</button>
      `).join("")}
    </div>

    ${items.length === 0 ? `<div class="card">Không tìm thấy bài tập nào khớp bộ lọc.</div>` : ""}

    ${items.map((p, idx) => {
      const st = state.practiceStatus[p.id] || "todo";
      const note = state.practiceNotes[p.id] || "";
      const checks = state.practiceRubric[p.id] || [];
      const maxPts = p.rubric.reduce((a, r) => a + r.pts, 0);
      const earnedPts = p.rubric.reduce((a, r, i) => a + (checks[i] ? r.pts : 0), 0);

      return `
        <div class="card">
          <div class="item-header">
            <div>
              <div class="item-meta">
                <span class="badge badge-blue">${p.group}</span>
                <span class="badge badge-purple">${p.chapter}</span>
                <span class="badge badge-gray">${p.source}</span>
              </div>
              <h3 class="item-title">Bài ${idx + 1}: ${p.title}</h3>
            </div>
            <div class="status-group">
              <button class="status-btn ${st === "todo" ? "active-todo" : ""}" onclick="setPracticeStatus('${p.id}','todo')">Chưa làm</button>
              <button class="status-btn ${st === "review" ? "active-review" : ""}" onclick="setPracticeStatus('${p.id}','review')">Cần xem lại</button>
              <button class="status-btn ${st === "done" ? "active-done" : ""}" onclick="setPracticeStatus('${p.id}','done')">Đã xong</button>
            </div>
          </div>

          <div class="prompt-box">${p.promptHtml}</div>

          <textarea class="scratchpad" placeholder="Ghi nháp các bước làm hoặc kết quả của bạn tại đây (tự động lưu)..." oninput="savePracticeNote('${p.id}', this.value)">${escapeHtml(note)}</textarea>

          <div class="action-row">
            <button class="btn btn-sm" onclick="toggleEl('pr-hint-${p.id}', this, '💡 Xem gợi ý', '🙈 Ẩn gợi ý')">💡 Xem gợi ý</button>
            <button class="btn btn-primary btn-sm" onclick="toggleEl('pr-sol-${p.id}', this, '✅ Xem lời giải & Tự chấm', '🙈 Ẩn lời giải')">✅ Xem lời giải & Tự chấm</button>
          </div>

          <div id="pr-hint-${p.id}" class="callout callout-hint hidden">
            <div class="callout-title">💡 Gợi ý hướng giải</div>
            <div>${p.hintHtml}</div>
          </div>

          <div id="pr-sol-${p.id}" class="hidden">
            <div class="callout callout-solution">
              <div class="callout-title">📝 Lời giải chi tiết</div>
              ${p.solutionHtml}
            </div>

            <div class="callout callout-remark">
              <div class="callout-title">⭐ Nhận xét & Giải thích kết quả (Bắt buộc ghi để ăn trọn điểm)</div>
              <div>${p.remarkHtml}</div>
            </div>

            <div class="rubric-box">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
                <strong>✔️ Tự chấm điểm theo Rubric</strong>
                <span class="badge badge-green" id="pr-score-${p.id}">${earnedPts.toFixed(2)} / ${maxPts.toFixed(2)} đ</span>
              </div>
              ${p.rubric.map((r, i) => `
                <label class="rubric-item">
                  <input type="checkbox" ${checks[i] ? "checked" : ""} onchange="togglePracticeRubric('${p.id}', ${i}, this.checked)" />
                  <span>${r.text}</span>
                  <span class="rubric-pts">+${r.pts.toFixed(2)}đ</span>
                </label>
              `).join("")}
            </div>
          </div>
        </div>
      `;
    }).join("")}
  `;
}

function setPracticeGroup(g) {
  activePracticeGroup = g;
  renderCurrentView();
}

function setPracticeStatus(id, status) {
  state.practiceStatus[id] = status;
  saveState();
  renderCurrentView();
}

function savePracticeNote(id, val) {
  state.practiceNotes[id] = val;
  saveState();
}

function togglePracticeRubric(id, idx, checked) {
  if (!state.practiceRubric[id]) state.practiceRubric[id] = [];
  state.practiceRubric[id][idx] = checked;
  saveState();
  const p = PRACTICE_DATA.find(x => x.id === id);
  if (p) {
    const maxPts = p.rubric.reduce((a, r) => a + r.pts, 0);
    const earnedPts = p.rubric.reduce((a, r, i) => a + (state.practiceRubric[id][i] ? r.pts : 0), 0);
    const el = document.getElementById(`pr-score-${id}`);
    if (el) el.textContent = `${earnedPts.toFixed(2)} / ${maxPts.toFixed(2)} đ`;
  }
}

/* ==================== TEXTBOOK EXAMPLES ==================== */
function renderExamples(root) {
  const chapters = ["Tất cả", "Chương 1", "Chương 2", "Chương 3", "Chương 4", "Chương 6"];
  const q = searchQuery.trim().toLowerCase();
  const items = TEXTBOOK_EXAMPLES.filter(ex => {
    const matchChap = activeExampleChapter === "Tất cả" || ex.chapter === activeExampleChapter;
    const matchQ = !q || (ex.title + ex.tag + ex.promptHtml + ex.solutionHtml + ex.remarkHtml).toLowerCase().includes(q);
    return matchChap && matchQ;
  });

  const doneCount = TEXTBOOK_EXAMPLES.filter(e => state.exampleStatus[e.id] === "done").length;

  root.innerHTML = `
    <div class="page-header">
      <div>
        <h2>Ví dụ Giáo trình PTIT – Đúng số hiệu đề cương (${doneCount}/${TEXTBOOK_EXAMPLES.length})</h2>
        <p>Tổng hợp đầy đủ VD 1–5 (Ch.1), VD 6–9 (Ch.2), VD 10–16 (Ch.3), VD 17–21 (Ch.4) và VD 1–10 (Ch.6) kèm nhận xét & cảnh báo lỗi in sách.</p>
      </div>
      <div class="action-row" style="margin-bottom:0">
        <button class="btn btn-sm" onclick="toggleAllExamples(true)">👁️ Hiện tất cả lời giải</button>
        <button class="btn btn-sm" onclick="toggleAllExamples(false)">🙈 Ẩn tất cả</button>
      </div>
    </div>

    <div class="filter-bar">
      ${chapters.map(c => `
        <button class="filter-chip ${activeExampleChapter === c ? "active" : ""}" onclick="setExampleChapter('${c}')">${c}</button>
      `).join("")}
    </div>

    ${items.length === 0 ? `<div class="card">Không tìm thấy ví dụ nào khớp bộ lọc.</div>` : ""}

    ${items.map(ex => {
      const st = state.exampleStatus[ex.id] || "todo";
      const note = state.exampleNotes[ex.id] || "";
      return `
        <div class="card">
          <div class="item-header">
            <div>
              <div class="item-meta">
                <span class="badge badge-blue">${ex.tag}</span>
                <span class="badge badge-purple">${ex.chapter}</span>
              </div>
              <h3 class="item-title">${ex.title}</h3>
            </div>
            <div class="status-group">
              <button class="status-btn ${st === "todo" ? "active-todo" : ""}" onclick="setExampleStatus('${ex.id}','todo')">Chưa làm</button>
              <button class="status-btn ${st === "review" ? "active-review" : ""}" onclick="setExampleStatus('${ex.id}','review')">Xem lại</button>
              <button class="status-btn ${st === "done" ? "active-done" : ""}" onclick="setExampleStatus('${ex.id}','done')">Đã hiểu</button>
            </div>
          </div>

          <div class="prompt-box">${ex.promptHtml}</div>
          <textarea class="scratchpad" style="min-height:76px" placeholder="Tự giải nhanh hoặc ghi chú của bạn..." oninput="saveExampleNote('${ex.id}', this.value)">${escapeHtml(note)}</textarea>

          <div class="action-row">
            <button class="btn btn-primary btn-sm" onclick="toggleEl('ex-sol-${ex.id}', this, '✅ Xem lời giải & Nhận xét', '🙈 Ẩn lời giải')">✅ Xem lời giải & Nhận xét</button>
          </div>

          <div id="ex-sol-${ex.id}" class="hidden">
            <div class="callout callout-solution">
              <div class="callout-title">📝 Lời giải chuẩn</div>
              ${ex.solutionHtml}
            </div>
            <div class="callout callout-remark">
              <div class="callout-title">⭐ Nhận xét & Lưu ý phòng thi</div>
              <div>${ex.remarkHtml}</div>
            </div>
          </div>
        </div>
      `;
    }).join("")}
  `;
}

function setExampleChapter(c) {
  activeExampleChapter = c;
  renderCurrentView();
}

function setExampleStatus(id, status) {
  state.exampleStatus[id] = status;
  saveState();
  renderCurrentView();
}

function saveExampleNote(id, val) {
  state.exampleNotes[id] = val;
  saveState();
}

function toggleAllExamples(show) {
  TEXTBOOK_EXAMPLES.forEach(ex => {
    const el = document.getElementById(`ex-sol-${ex.id}`);
    if (el) el.classList.toggle("hidden", !show);
  });
  if (show) renderMath(document.getElementById("appView"));
}

/* ==================== MOCK EXAM ==================== */
function renderExam(root) {
  const exam = MOCK_EXAMS.find(e => e.id === activeExamId) || MOCK_EXAMS[0];
  const isSubmitted = !!examSubmitted[exam.id];

  const totalScore = exam.questions.reduce((sum, q) => {
    const checks = state.examRubric[q.id] || [];
    return sum + q.rubric.reduce((s2, r, i) => s2 + (checks[i] ? r.pts : 0), 0);
  }, 0);

  root.innerHTML = `
    <div class="page-header">
      <div>
        <h2>Thi thử tự luận (90 phút)</h2>
        <p>Chuẩn bị giấy trắng + 1 tờ A4 viết tay, bấm <b>Bắt đầu tính giờ</b>, làm xong bấm <b>Nộp bài & Chấm điểm</b>.</p>
      </div>
      <div class="filter-bar" style="margin-bottom:0">
        ${MOCK_EXAMS.map(e => `
          <button class="filter-chip ${e.id === exam.id ? "active" : ""}" onclick="selectExam('${e.id}')">${e.title.split("–")[0].trim()}</button>
        `).join("")}
      </div>
    </div>

    <div class="exam-toolbar">
      <div>
        <div style="font-weight:700;font-size:15px">${exam.title}</div>
        <div style="font-size:12.5px;color:var(--text-muted)">${exam.subtitle}</div>
      </div>
      <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap">
        <div class="timer-display ${examSecondsLeft < 600 ? "urgent" : ""}" id="examTimerDisplay">${formatTime(examSecondsLeft)}</div>
        <button class="btn btn-sm" onclick="toggleExamTimer()">${examTimerRunning ? "⏸️ Tạm dừng" : "▶️ Bắt đầu"}</button>
        <button class="btn btn-sm" onclick="resetExamTimer(${exam.durationMinutes})">↺ 90:00</button>
        <button class="btn btn-primary btn-sm" onclick="submitExam('${exam.id}')">${isSubmitted ? "📝 Đang xem đáp án" : "📤 Nộp bài & Chấm điểm"}</button>
      </div>
    </div>

    ${isSubmitted ? `
      <div class="score-summary">
        <div>
          <strong style="font-size:16px">🎉 Đã mở Hướng dẫn chấm chi tiết!</strong>
          <div style="font-size:13.5px;color:var(--text-muted)">Tick vào từng ý bạn đã làm đúng bên dưới để hệ thống tự cộng điểm và lưu lịch sử.</div>
        </div>
        <div style="font-size:24px;font-weight:700;color:var(--success)" id="examTotalScore">${totalScore.toFixed(2)} / 10.00 đ</div>
      </div>
    ` : ""}

    ${exam.questions.map(q => {
      const note = state.examNotes[q.id] || "";
      const checks = state.examRubric[q.id] || [];
      return `
        <div class="card">
          <h3 class="item-title" style="margin-bottom:10px">${q.title}</h3>
          <div class="prompt-box">${q.promptHtml}</div>
          <textarea class="scratchpad" placeholder="Gõ bài làm tóm tắt hoặc ghi chú kết quả bạn đã làm ra giấy..." oninput="saveExamNote('${q.id}', this.value)">${escapeHtml(note)}</textarea>

          ${isSubmitted ? `
            <div class="callout callout-solution">
              <div class="callout-title">✅ Đáp án & Nhận xét chuẩn</div>
              ${q.solutionHtml}
            </div>
            <div class="rubric-box">
              <strong>✔️ Biểu điểm tự chấm (${q.pts.toFixed(1)}đ):</strong>
              ${q.rubric.map((r, i) => `
                <label class="rubric-item">
                  <input type="checkbox" ${checks[i] ? "checked" : ""} onchange="toggleExamRubric('${exam.id}', '${q.id}', ${i}, this.checked)" />
                  <span>${r.text}</span>
                  <span class="rubric-pts">+${r.pts.toFixed(2)}đ</span>
                </label>
              `).join("")}
            </div>
          ` : ""}
        </div>
      `;
    }).join("")}
  `;
}

function selectExam(id) {
  activeExamId = id;
  const exam = MOCK_EXAMS.find(e => e.id === id);
  stopExamTimer();
  examSecondsLeft = (exam ? exam.durationMinutes : 90) * 60;
  renderCurrentView();
}

function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function toggleExamTimer() {
  if (examTimerRunning) {
    stopExamTimer();
    renderCurrentView();
  } else {
    examTimerRunning = true;
    examTimerInterval = setInterval(() => {
      if (examSecondsLeft > 0) {
        examSecondsLeft--;
        const el = document.getElementById("examTimerDisplay");
        if (el) {
          el.textContent = formatTime(examSecondsLeft);
          el.classList.toggle("urgent", examSecondsLeft < 600);
        }
      } else {
        stopExamTimer();
        alert("⏰ Đã hết 90 phút làm bài! Hãy bấm Nộp bài & Chấm điểm.");
      }
    }, 1000);
    renderCurrentView();
  }
}

function stopExamTimer() {
  examTimerRunning = false;
  if (examTimerInterval) {
    clearInterval(examTimerInterval);
    examTimerInterval = null;
  }
}

function resetExamTimer(mins) {
  stopExamTimer();
  examSecondsLeft = mins * 60;
  renderCurrentView();
}

function submitExam(examId) {
  stopExamTimer();
  examSubmitted[examId] = true;
  recalcExamScore(examId);
  renderCurrentView();
}

function saveExamNote(qId, val) {
  state.examNotes[qId] = val;
  saveState();
}

function toggleExamRubric(examId, qId, idx, checked) {
  if (!state.examRubric[qId]) state.examRubric[qId] = [];
  state.examRubric[qId][idx] = checked;
  const total = recalcExamScore(examId);
  const el = document.getElementById("examTotalScore");
  if (el) el.textContent = `${total.toFixed(2)} / 10.00 đ`;
}

function recalcExamScore(examId) {
  const exam = MOCK_EXAMS.find(e => e.id === examId);
  if (!exam) return 0;
  const total = exam.questions.reduce((sum, q) => {
    const checks = state.examRubric[q.id] || [];
    return sum + q.rubric.reduce((s2, r, i) => s2 + (checks[i] ? r.pts : 0), 0);
  }, 0);
  state.examScores[examId] = total;
  saveState();
  return total;
}

/* ==================== A4 CHEATSHEET ==================== */
function renderCheatsheet(root) {
  const renderBlock = b => `
    <div class="a4-block">
      <div class="a4-block-head">
        <h4>${b.title}</h4>
        <label class="no-print" style="font-size:12px;display:flex;align-items:center;gap:5px;cursor:pointer;color:var(--text-muted)">
          <input type="checkbox" ${state.a4Checked[b.id] ? "checked" : ""} onchange="toggleA4('${b.id}', this.checked)" />
          Đã chép
        </label>
      </div>
      <div>${b.html}</div>
    </div>
  `;

  root.innerHTML = `
    <div class="page-header no-print">
      <div>
        <h2>Mẫu bố cục Tờ A4 viết tay (2 mặt)</h2>
        <p>Lưu ý quy chế: chỉ được mang <b>tờ viết tay</b> (không photocopy). Hãy dùng mẫu 2 cột này để chép lại gọn gàng và tick <b>Đã chép</b>.</p>
      </div>
      <button class="btn btn-primary" onclick="window.print()">🖨️ In bản nháp tham khảo</button>
    </div>

    <div class="a4-sheet">
      <div class="a4-sheet-header">
        <strong>${CHEATSHEET_DATA.side1.title}</strong>
        <span class="badge badge-blue">Mặt 1 / 2</span>
      </div>
      <div class="a4-columns">
        <div>${CHEATSHEET_DATA.side1.col1.map(renderBlock).join("")}</div>
        <div>${CHEATSHEET_DATA.side1.col2.map(renderBlock).join("")}</div>
      </div>
    </div>

    <div class="a4-sheet">
      <div class="a4-sheet-header">
        <strong>${CHEATSHEET_DATA.side2.title}</strong>
        <span class="badge badge-purple">Mặt 2 / 2</span>
      </div>
      <div class="a4-columns">
        <div>${CHEATSHEET_DATA.side2.col1.map(renderBlock).join("")}</div>
        <div>${CHEATSHEET_DATA.side2.col2.map(renderBlock).join("")}</div>
      </div>
    </div>
  `;
}

function toggleA4(id, checked) {
  state.a4Checked[id] = checked;
  saveState();
}

/* ==================== GLOBAL SEARCH ==================== */
function renderSearchResults(root) {
  const q = searchQuery.trim().toLowerCase();
  const thMatches = THEORY_DATA.filter(t => (t.title + t.prompt + t.answerHtml).toLowerCase().includes(q));
  const dcMatches = DECUONG_EXERCISES.filter(p => (p.title + p.promptHtml + p.solutionHtml + p.remarkHtml + p.group).toLowerCase().includes(q));
  const prMatches = PRACTICE_DATA.filter(p => (p.title + p.promptHtml + p.solutionHtml + p.remarkHtml).toLowerCase().includes(q));

  root.innerHTML = `
    <div class="page-header">
      <div>
        <h2>Kết quả tìm kiếm cho "${escapeHtml(searchQuery)}"</h2>
        <p>Tìm thấy ${dcMatches.length} bài đề cương PDF, ${thMatches.length} câu lý thuyết và ${prMatches.length} bài tập 7 dạng.</p>
      </div>
      <button class="btn btn-sm" onclick="clearSearch()">✕ Xóa tìm kiếm</button>
    </div>

    ${dcMatches.map(p => `
      <div class="card">
        <div class="item-meta"><span class="badge badge-blue">Đề cương PDF – ${p.group}</span><span class="badge badge-gray">${p.chapter}</span></div>
        <h3 class="item-title" style="margin-bottom:8px">${p.tag}: ${p.title}</h3>
        <div class="prompt-box">${p.promptHtml}</div>
        <div class="callout callout-remark"><div class="callout-title">⭐ Nhận xét</div>${p.remarkHtml}</div>
        <button class="btn btn-primary btn-sm" style="margin-top:10px" onclick="openDecuongFromSearch('${p.group}')">Mở trong mục Đề cương PDF →</button>
      </div>
    `).join("")}

    ${thMatches.map(t => `
      <div class="card">
        <div class="item-meta"><span class="badge badge-blue">Lý thuyết – Câu ${t.num}</span><span class="badge badge-gray">${t.chapter}</span></div>
        <h3 class="item-title" style="margin-bottom:8px">${t.title}</h3>
        <div class="callout callout-solution">${t.answerHtml}</div>
      </div>
    `).join("")}

    ${prMatches.map(p => `
      <div class="card">
        <div class="item-meta"><span class="badge badge-purple">Bài tập – ${p.group}</span><span class="badge badge-gray">${p.chapter}</span></div>
        <h3 class="item-title" style="margin-bottom:8px">${p.title}</h3>
        <div class="prompt-box">${p.promptHtml}</div>
        <div class="callout callout-remark"><div class="callout-title">⭐ Nhận xét</div>${p.remarkHtml}</div>
        <button class="btn btn-primary btn-sm" style="margin-top:10px" onclick="openPracticeItem('${p.group}')">Mở trong mục Bài tập →</button>
      </div>
    `).join("")}

    ${dcMatches.length === 0 && thMatches.length === 0 && prMatches.length === 0 ? `<div class="card">Không tìm thấy nội dung phù hợp. Thử tìm: <i>ROC, tích chập, Shannon, Laplace, FIR, IIR, Radar</i>.</div>` : ""}
  `;
}

function openDecuongFromSearch(group) {
  activeDecuongGroup = group;
  clearSearch(false);
  setView("decuong");
}

function openPracticeItem(group) {
  activePracticeGroup = group;
  clearSearch(false);
  setView("practice");
}

function clearSearch(rerender = true) {
  searchQuery = "";
  const inp = document.getElementById("globalSearch");
  if (inp) inp.value = "";
  if (rerender) renderCurrentView();
}

/* ==================== HELPERS ==================== */
function toggleEl(elId, btn, showLabel, hideLabel) {
  const el = document.getElementById(elId);
  if (!el) return;
  const nowHidden = el.classList.toggle("hidden");
  if (btn) btn.textContent = nowHidden ? showLabel : hideLabel;
  if (!nowHidden) renderMath(el);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/* ==================== INIT ==================== */
document.addEventListener("DOMContentLoaded", () => {
  applyTheme();
  updateTopStats();

  document.querySelectorAll(".nav-item").forEach(btn => {
    btn.addEventListener("click", () => setView(btn.dataset.view));
  });

  document.getElementById("mobileMenuBtn")?.addEventListener("click", () => {
    document.getElementById("sidebar")?.classList.toggle("open");
  });

  document.getElementById("themeToggle")?.addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    applyTheme();
    saveState();
  });

  document.getElementById("resetProgressBtn")?.addEventListener("click", () => {
    if (confirm("Bạn có chắc muốn xóa toàn bộ tiến độ ôn tập, nháp và điểm thi thử?")) {
      state = { ...defaultState, theme: state.theme };
      examSubmitted = {};
      saveState();
      renderCurrentView();
    }
  });

  document.getElementById("globalSearch")?.addEventListener("input", e => {
    searchQuery = e.target.value;
    renderCurrentView();
  });

  renderCurrentView();
});
