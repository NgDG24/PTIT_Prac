/* ==================== PRAC_LKDT APP CONTROLLER ==================== */

const STORAGE_KEY = "prac_lkdt_v1";

const defaultState = {
  theme: "light",
  exStatus: {},
  exNotes: {},
  exRubric: {},
  theoryStatus: {},
  quizSelected: {},
  roadmapChecked: {},
  examNotes: {},
  examRubric: {},
  examScores: {},
  a4Checked: {}
};

let state = loadState();
let currentView = "dashboard";
let searchQuery = "";
let activeExamId = "exam1";
let examSubmitted = {};
let examSecondsLeft = 90 * 60;
let examTimerRunning = false;
let examTimerInterval = null;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(defaultState);
    return { ...structuredClone(defaultState), ...JSON.parse(raw) };
  } catch {
    return structuredClone(defaultState);
  }
}

function saveState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
  updateTopStats();
}

function applyTheme() {
  document.documentElement.setAttribute("data-theme", state.theme);
  const btn = document.getElementById("themeToggle");
  if (btn) btn.textContent = state.theme === "dark" ? "☀️ Giao diện sáng" : "🌙 Giao diện tối";
}

function renderMath(el) {
  if (window.renderMathInElement && el) {
    try {
      window.renderMathInElement(el, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false }
        ],
        throwOnError: false,
        ignoredTags: ["script", "noscript", "style", "textarea", "pre", "code", "svg"]
      });
    } catch {}
  }
}

function getAllExercises() {
  return Object.values(LKDT_DANG_META).flatMap(m => m.exercises.map(e => ({ ...e, dangKey: m.key, dangBadge: m.badge })));
}

function getStats() {
  const allEx = getAllExercises();
  const exDone = allEx.filter(e => state.exStatus[e.id] === "done").length;
  const thDone = LKDT_THEORY.filter(t => state.theoryStatus[t.id] === "done").length;
  const allRm = LKDT_ROADMAP.flatMap(d => d.tasks);
  const rmDone = allRm.filter(t => state.roadmapChecked[t.id]).length;
  const allA4 = [
    ...LKDT_CHEATSHEET.side1.col1, ...LKDT_CHEATSHEET.side1.col2,
    ...LKDT_CHEATSHEET.side2.col1, ...LKDT_CHEATSHEET.side2.col2
  ];
  const a4Done = allA4.filter(b => state.a4Checked[b.id]).length;
  const examsDone = Object.keys(state.examScores).length;
  return {
    exDone, exTotal: allEx.length,
    thDone, thTotal: LKDT_THEORY.length,
    rmDone, rmTotal: allRm.length,
    a4Done, a4Total: allA4.length,
    examsDone, examsTotal: LKDT_EXAMS.length
  };
}

function updateTopStats() {
  const s = getStats();
  const eEl = document.getElementById("topDangProgress");
  const tEl = document.getElementById("topTheoryProgress");
  const rEl = document.getElementById("topRoadmapProgress");
  if (eEl) eEl.textContent = `Bài tập 6 dạng: ${s.exDone}/${s.exTotal}`;
  if (tEl) tEl.textContent = `Lý thuyết: ${s.thDone}/${s.thTotal}`;
  if (rEl) rEl.textContent = `Roadmap: ${s.rmDone}/${s.rmTotal}`;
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
    case "dashboard": renderDashboard(root); break;
    case "gv": if (typeof renderGvReviewView === "function") renderGvReviewView(root); break;
    case "roadmap": renderRoadmap(root); break;
    case "bridge": if (typeof renderBridgeView === "function") renderBridgeView(root); break;
    case "d1": case "d2": case "d3": case "d4": case "d5": case "d6":
      renderDangView(root, currentView); break;
    case "theory": renderTheoryView(root); break;
    case "exam": renderExamView(root); break;
    case "cheatsheet": renderCheatsheetView(root); break;
  }
  renderMath(root);
}

/* ==================== DASHBOARD ==================== */
function renderDashboard(root) {
  const s = getStats();
  const exPct = Math.round((s.exDone / s.exTotal) * 100);
  const thPct = Math.round((s.thDone / s.thTotal) * 100);
  const rmPct = Math.round((s.rmDone / s.rmTotal) * 100);
  const a4Pct = Math.round((s.a4Done / s.a4Total) * 100);

  const reviewEx = getAllExercises().filter(e => state.exStatus[e.id] === "review");
  const reviewTh = LKDT_THEORY.filter(t => state.theoryStatus[t.id] === "review");

  root.innerHTML = `
    <div class="page-header">
      <div>
        <h2>Tổng quan ôn thi Linh kiện &amp; Mạch điện tử (ELE13105)</h2>
        <p>7 chương chuẩn PTIT · Bám sát Đề KT1 &amp; KT2 (D25CQVT02N) · Có sinh bài ngẫu nhiên &amp; Tờ A4 2 mặt</p>
      </div>
      <div class="action-row" style="margin-bottom:0">
        <button class="btn btn-primary" onclick="setView('d1')">🎯 Bắt đầu ôn 6 Dạng</button>
        <button class="btn" onclick="setView('roadmap')">🗺️ Roadmap 7 ngày</button>
        <button class="btn" onclick="setView('exam')">⏱️ Thi thử 90p</button>
      </div>
    </div>

    <div class="grid-4">
      <div class="card stat-card">
        <div class="stat-label">Bài mẫu 6 Dạng</div>
        <div class="stat-value">${s.exDone} / ${s.exTotal}</div>
        <div class="progress-bar"><div class="progress-fill" style="width:${exPct}%"></div></div>
      </div>
      <div class="card stat-card">
        <div class="stat-label">Lý thuyết 7 Chương</div>
        <div class="stat-value">${s.thDone} / ${s.thTotal}</div>
        <div class="progress-bar"><div class="progress-fill" style="width:${thPct}%"></div></div>
      </div>
      <div class="card stat-card">
        <div class="stat-label">Roadmap 7 ngày</div>
        <div class="stat-value">${s.rmDone} / ${s.rmTotal}</div>
        <div class="progress-bar"><div class="progress-fill" style="width:${rmPct}%"></div></div>
      </div>
      <div class="card stat-card">
        <div class="stat-label">Thi thử &amp; Tờ A4</div>
        <div class="stat-value">${s.examsDone}/${s.examsTotal} đề · ${s.a4Done}/${s.a4Total} A4</div>
        <div class="progress-bar"><div class="progress-fill" style="width:${a4Pct}%"></div></div>
      </div>
    </div>

    <div class="grid-3" style="margin-bottom:16px">
      ${Object.values(LKDT_DANG_META).map(m => `
        <div class="hub-card">
          <div>
            <span class="badge badge-teal">${m.badge}</span>
            <h3 style="margin:7px 0 4px;font-size:15px">${m.title}</h3>
            <p style="font-size:12.5px;color:var(--text-muted);margin:0">${m.subtitle}</p>
          </div>
          <button class="btn btn-primary btn-sm" onclick="setView('${m.key}')">Luyện ${m.key.toUpperCase()} (2 mẫu + Sinh bài) →</button>
        </div>
      `).join("")}
    </div>

    <div class="grid-2">
      <div class="card">
        <h3 style="margin-top:0">📌 Mục đánh dấu "Cần xem lại"</h3>
        ${reviewEx.length === 0 && reviewTh.length === 0
          ? `<p style="color:var(--text-muted);font-size:13.5px">Chưa có mục nào đánh dấu "Cần xem lại". Khi học, bấm <b>Cần xem lại</b> ở các bài khó để gom về đây ôn trước ngày thi.</p>`
          : `<ul style="padding-left:18px;font-size:13.5px">
              ${reviewEx.map(e => `<li><span class="badge badge-amber">${e.dangBadge}</span> <a href="#" onclick="setView('${e.dangKey}');return false;">${e.title}</a></li>`).join("")}
              ${reviewTh.map(t => `<li><span class="badge badge-amber">Ch.${t.num}</span> <a href="#" onclick="setView('theory');return false;">${t.title}</a></li>`).join("")}
            </ul>`
        }
      </div>
      <div class="card">
        <h3 style="margin-top:0">🏆 Lịch sử điểm Thi thử tự chấm</h3>
        ${Object.keys(state.examScores).length === 0
          ? `<p style="color:var(--text-muted);font-size:13.5px">Chưa có bài thi thử nào được chấm. Hãy bấm <b>Thi thử tự luận (90p)</b> sau khi ôn xong 6 dạng.</p>`
          : `<ul style="padding-left:18px;font-size:13.5px">${LKDT_EXAMS.map(e => state.examScores[e.id] !== undefined ? `<li>${e.title}: <b>${state.examScores[e.id].toFixed(2)} / 10 điểm</b></li>` : "").join("")}</ul>`
        }
      </div>
    </div>
  `;
}

/* ==================== ROADMAP ==================== */
function renderRoadmap(root) {
  const s = getStats();
  const pct = Math.round((s.rmDone / s.rmTotal) * 100);
  root.innerHTML = `
    <div class="page-header">
      <div>
        <h2>Roadmap ôn thi 7 ngày — Linh kiện &amp; Mạch điện tử</h2>
        <p>Lộ trình quét trọn 7 chương &amp; 6 dạng bài tập chuẩn KT1/KT2 của lớp D25CQVT02N.</p>
      </div>
      <span class="badge badge-teal" style="font-size:13px;padding:7px 12px">Hoàn thành: ${s.rmDone}/${s.rmTotal} (${pct}%)</span>
    </div>
    <div class="card" style="padding:13px 18px">
      <div class="progress-bar" style="height:10px"><div class="progress-fill" style="width:${pct}%"></div></div>
    </div>
    ${LKDT_ROADMAP.map(d => {
      const done = d.tasks.filter(t => state.roadmapChecked[t.id]).length;
      return `
        <div class="roadmap-day">
          <div class="roadmap-day-head">
            <div>
              <div class="item-meta">
                <span class="badge badge-teal">${d.day}</span>
                <span class="badge badge-amber">${d.phase}</span>
                <span class="badge ${done === d.tasks.length ? "badge-green" : "badge-gray"}">${done}/${d.tasks.length} xong</span>
              </div>
              <h3 class="item-title">${d.target}</h3>
            </div>
            <button class="btn btn-primary btn-sm" onclick="setView('${d.actionType}')">${d.actionLabel} →</button>
          </div>
          <div class="roadmap-tasks">
            ${d.tasks.map(t => {
              const checked = !!state.roadmapChecked[t.id];
              return `
                <label class="roadmap-task ${checked ? "done" : ""}">
                  <input type="checkbox" ${checked ? "checked" : ""} onchange="toggleRoadmap('${t.id}', this.checked)" />
                  <span>${t.text}</span>
                </label>
              `;
            }).join("")}
          </div>
        </div>
      `;
    }).join("")}
  `;
}

function toggleRoadmap(id, checked) {
  state.roadmapChecked[id] = checked;
  saveState();
  renderCurrentView();
}

/* ==================== 6 DẠNG BÀI TẬP ==================== */
function renderDangView(root, key) {
  const meta = LKDT_DANG_META[key];
  if (!meta) return;
  const sub = genState.subTab[key] || "m1";
  const nextMap = { d1: ["d2", "Dạng 2 · JFET"], d2: ["d3", "Dạng 3 · Op-Amp"], d3: ["d4", "Dạng 4 · KĐCS"], d4: ["d5", "Dạng 5 · Cầu Wien"], d5: ["d6", "Dạng 6 · Zener"], d6: ["exam", "Thi thử 90p"] };
  const [nextView, nextLabel] = nextMap[key];

  let bodyHtml = "";
  if (sub === "gen") {
    const g = getOrCreateGen(key);
    const stepKey = key + "_gen";
    const shown = genState.stepCount[stepKey] || 0;
    const total = g.steps.length;
    bodyHtml = `
      <div class="card">
        <div class="item-header">
          <div>
            <div class="item-meta"><span class="badge badge-amber">🎲 Bài tự sinh ngẫu nhiên</span><span class="badge badge-teal">${meta.badge}</span></div>
            <h3 class="item-title">${g.title}</h3>
          </div>
          <button class="btn btn-primary btn-sm" onclick="regenerateLkdtDang('${key}')">🎲 Đổi số sinh bài khác</button>
        </div>
        <div class="prompt-box">${g.promptHtml}</div>
        <div class="self-check-box">
          <div style="font-weight:700;font-size:13.5px;margin-bottom:8px">🧪 Tự kiểm tra đáp số của bạn (sai số cho phép ±2,5%)</div>
          <div class="grid-3" style="gap:10px">
            ${g.checkFields.map(f => `
              <div>
                <label style="display:block;font-size:12.5px;color:var(--text-muted);margin-bottom:4px">${f.label}</label>
                <input id="check-${key}-${f.id}" type="text" class="check-input" placeholder="Nhập số..." />
              </div>
            `).join("")}
          </div>
          <div class="action-row" style="margin-bottom:0">
            <button class="btn btn-primary btn-sm" onclick="verifyLkdtGen('${key}')">✔️ Kiểm tra đáp số</button>
            <button class="btn btn-sm" onclick="toggleEl('gen-hint-${key}', this, '💡 Xem gợi ý', '🙈 Ẩn gợi ý')">💡 Xem gợi ý</button>
            <button class="btn btn-sm" onclick="revealNextStep('${stepKey}', ${total})" ${shown >= total ? "disabled" : ""}>👣 Mở bước tiếp (${shown}/${total})</button>
            <button class="btn btn-sm" onclick="revealAllSteps('${stepKey}', ${total})">${shown >= total ? "🙈 Ẩn lời giải" : "✅ Hiện cả " + total + " bước"}</button>
          </div>
          <div id="check-result-${key}">${genState.checkMsg[key] || ""}</div>
        </div>
        <div id="gen-hint-${key}" class="callout callout-hint hidden">
          <div class="callout-title">💡 Gợi ý hướng giải</div>
          <div>${g.hintHtml}</div>
        </div>
        ${shown > 0 ? `<div class="steps-wrap">${g.steps.slice(0, shown).map(st => `<div class="step-card"><div class="step-card-title">${st.title}</div><div>${st.html}</div></div>`).join("")}</div>` : ""}
      </div>
    `;
  } else {
    const p = sub === "m2" ? meta.exercises[1] : meta.exercises[0];
    const st = state.exStatus[p.id] || "todo";
    const note = state.exNotes[p.id] || "";
    const checks = state.exRubric[p.id] || [];
    const maxPts = p.rubric.reduce((a, r) => a + r.pts, 0);
    const earned = p.rubric.reduce((a, r, i) => a + (checks[i] ? r.pts : 0), 0);

    bodyHtml = `
      <div class="card">
        <div class="item-header">
          <div>
            <div class="item-meta"><span class="badge badge-teal">${meta.badge}</span><span class="badge badge-amber">${p.tag}</span></div>
            <h3 class="item-title">${p.title}</h3>
          </div>
          <div class="status-group">
            <button class="status-btn ${st === "todo" ? "active-todo" : ""}" onclick="setExStatus('${p.id}','todo')">Chưa làm</button>
            <button class="status-btn ${st === "review" ? "active-review" : ""}" onclick="setExStatus('${p.id}','review')">Cần xem lại</button>
            <button class="status-btn ${st === "done" ? "active-done" : ""}" onclick="setExStatus('${p.id}','done')">Đã xong</button>
          </div>
        </div>
        <div class="prompt-box">${p.promptHtml}</div>
        <textarea class="scratchpad" placeholder="Ghi nháp các bước làm hoặc kết quả tính toán của bạn (tự động lưu)..." oninput="saveExNote('${p.id}', this.value)">${escapeHtml(note)}</textarea>
        <div class="action-row">
          <button class="btn btn-sm" onclick="toggleEl('hint-${p.id}', this, '💡 Xem gợi ý', '🙈 Ẩn gợi ý')">💡 Xem gợi ý</button>
          <button class="btn btn-primary btn-sm" onclick="toggleEl('sol-${p.id}', this, '✅ Xem lời giải &amp; Tự chấm', '🙈 Ẩn lời giải')">✅ Xem lời giải &amp; Tự chấm</button>
        </div>
        <div id="hint-${p.id}" class="callout callout-hint hidden">
          <div class="callout-title">💡 Gợi ý hướng giải</div>
          <div>${p.hintHtml}</div>
        </div>
        <div id="sol-${p.id}" class="hidden">
          <div class="callout callout-solution">
            <div class="callout-title">✅ Lời giải chi tiết chuẩn tự luận</div>
            ${p.solutionHtml}
          </div>
          <div class="callout callout-remark">
            <div class="callout-title">⭐ Lưu ý ăn điểm</div>
            ${p.remarkHtml}
          </div>
          <div class="rubric-box">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
              <strong>✔️ Thang điểm tự chấm:</strong>
              <span class="badge badge-green" id="score-${p.id}">${earned.toFixed(2)} / ${maxPts.toFixed(2)} đ</span>
            </div>
            ${p.rubric.map((r, i) => `
              <label class="rubric-item">
                <input type="checkbox" ${checks[i] ? "checked" : ""} onchange="toggleExRubric('${p.id}', ${i}, this.checked)" />
                <span>${r.text}</span>
                <span class="rubric-pts">+${r.pts.toFixed(2)}đ</span>
              </label>
            `).join("")}
          </div>
        </div>
      </div>
    `;
  }

  root.innerHTML = `
    <div class="page-header">
      <div>
        <div class="item-meta" style="margin-bottom:4px"><span class="badge badge-teal">${meta.badge}</span><span class="badge badge-gray">ELE13105 · PTIT</span></div>
        <h2>${meta.title}</h2>
        <p>${meta.subtitle}</p>
      </div>
      <div class="action-row" style="margin-bottom:0">
        <button class="btn btn-sm" onclick="toggleEl('method-${key}', this, '📖 Hiện quy trình 4 bước', '🙈 Thu gọn quy trình')">🙈 Thu gọn quy trình</button>
        <button class="btn btn-primary btn-sm" onclick="setView('${nextView}')">Tiếp: ${nextLabel} →</button>
      </div>
    </div>

    <div id="method-${key}" class="card">
      <div class="grid-2">
        <div>
          <h3 style="margin-top:0;font-size:15px">🧭 Quy trình giải 4 bước chuẩn phòng thi</h3>
          <div class="steps-wrap">
            ${meta.methodSteps.map(s => `<div class="step-card"><div class="step-card-title">${s.title}</div><div>${s.body}</div></div>`).join("")}
          </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:10px">
          <div class="callout callout-solution" style="margin-top:0">
            <div class="callout-title">📐 Công thức cốt lõi</div>
            ${meta.formulas}
          </div>
          <div class="callout callout-hint" style="margin-top:0">
            <div class="callout-title">🚨 Lỗi sai kinh điển cần tránh</div>
            <div>${meta.pitfall}</div>
          </div>
        </div>
      </div>
    </div>

    <div class="filter-bar">
      <button class="filter-chip ${sub === "m1" ? "active" : ""}" onclick="setDangSubTab('${key}', 'm1')">📝 Bài mẫu 1 (${meta.exercises[0].tag})</button>
      <button class="filter-chip ${sub === "m2" ? "active" : ""}" onclick="setDangSubTab('${key}', 'm2')">🔥 Bài mẫu 2 (${meta.exercises[1].tag})</button>
      <button class="filter-chip ${sub === "gen" ? "active" : ""}" onclick="setDangSubTab('${key}', 'gen')">🎲 Sinh bài mới &amp; Tự chấm số</button>
    </div>

    ${bodyHtml}
  `;
}

function setExStatus(id, st) { state.exStatus[id] = st; saveState(); renderCurrentView(); }
function saveExNote(id, val) { state.exNotes[id] = val; saveState(); }
function toggleExRubric(id, idx, checked) {
  if (!state.exRubric[id]) state.exRubric[id] = [];
  state.exRubric[id][idx] = checked;
  saveState();
  const p = getAllExercises().find(x => x.id === id);
  if (p) {
    const maxPts = p.rubric.reduce((a, r) => a + r.pts, 0);
    const earned = p.rubric.reduce((a, r, i) => a + (state.exRubric[id][i] ? r.pts : 0), 0);
    const el = document.getElementById(`score-${id}`);
    if (el) el.textContent = `${earned.toFixed(2)} / ${maxPts.toFixed(2)} đ`;
  }
}

/* ==================== LÝ THUYẾT 7 CHƯƠNG & MINI-QUIZ ==================== */
function renderTheoryView(root) {
  const answered = Object.keys(state.quizSelected).length;
  const correct = LKDT_QUIZ.filter(q => state.quizSelected[q.id] === q.ans).length;

  root.innerHTML = `
    <div class="page-header">
      <div>
        <h2>Lý thuyết trọng tâm 7 Chương (ELE13105) &amp; 12 câu Quiz</h2>
        <p>Tóm tắt đầy đủ từ Slide Chương 1–7 của học phần Linh kiện và Mạch điện tử.</p>
      </div>
      <button class="btn btn-primary btn-sm" onclick="setView('cheatsheet')">📄 Xem Tờ A4 tổng hợp →</button>
    </div>

    ${LKDT_THEORY.map(t => {
      const st = state.theoryStatus[t.id] || "todo";
      return `
        <div class="card">
          <div class="item-header">
            <div>
              <div class="item-meta"><span class="badge badge-teal">Chương ${t.num}</span><span class="badge badge-gray">${t.tag}</span></div>
              <h3 class="item-title">${t.title}</h3>
            </div>
            <div class="status-group">
              <button class="status-btn ${st === "todo" ? "active-todo" : ""}" onclick="setTheoryStatus('${t.id}','todo')">Chưa học</button>
              <button class="status-btn ${st === "review" ? "active-review" : ""}" onclick="setTheoryStatus('${t.id}','review')">Cần xem lại</button>
              <button class="status-btn ${st === "done" ? "active-done" : ""}" onclick="setTheoryStatus('${t.id}','done')">Đã thuộc</button>
            </div>
          </div>
          <div style="font-size:13.8px">${t.summaryHtml}</div>
        </div>
      `;
    }).join("")}

    <div class="card">
      <div class="item-header">
        <div>
          <span class="badge badge-amber">Mini-Quiz · Chốt lý thuyết 7 chương</span>
          <h3 class="item-title" style="margin-top:4px">12 câu hỏi trắc nghiệm kiểm tra nhanh</h3>
        </div>
        <div class="action-row" style="margin-bottom:0">
          <span class="badge ${correct === LKDT_QUIZ.length ? "badge-green" : "badge-teal"}">Đúng: ${correct}/${LKDT_QUIZ.length} (đã làm ${answered})</span>
          <button class="btn btn-sm" onclick="resetQuiz()">↺ Làm lại</button>
        </div>
      </div>
      <div class="grid-2" style="margin-top:12px">
        ${LKDT_QUIZ.map((q, qi) => {
          const picked = state.quizSelected[q.id];
          const hasPicked = picked !== undefined;
          return `
            <div class="drill-card">
              <div class="item-meta"><span class="badge badge-gray">Câu ${qi + 1}</span><span class="badge badge-teal">${q.ch}</span></div>
              <div style="font-weight:600;margin-bottom:8px;font-size:13.5px">${q.q}</div>
              <div class="quiz-options">
                ${q.opts.map((opt, oi) => {
                  let cls = "";
                  if (hasPicked) {
                    if (oi === q.ans) cls = "correct";
                    else if (oi === picked) cls = "wrong";
                  }
                  return `<button class="quiz-option ${cls}" onclick="pickQuiz('${q.id}', ${oi})"><b>${String.fromCharCode(65 + oi)}.</b> ${opt}</button>`;
                }).join("")}
              </div>
              ${hasPicked ? `<div class="callout ${picked === q.ans ? "callout-solution" : "callout-hint"}" style="margin-top:8px;padding:9px 11px;font-size:12.8px">${picked === q.ans ? "✅ <b>Chính xác!</b> " : "❌ <b>Chưa đúng.</b> "}${q.exp}</div>` : ""}
            </div>
          `;
        }).join("")}
      </div>
    </div>
  `;
}

function setTheoryStatus(id, st) { state.theoryStatus[id] = st; saveState(); renderCurrentView(); }
function pickQuiz(id, oi) { state.quizSelected[id] = oi; saveState(); renderCurrentView(); }
function resetQuiz() { state.quizSelected = {}; saveState(); renderCurrentView(); }

/* ==================== THI THỬ 90 PHÚT ==================== */
function renderExamView(root) {
  const exam = LKDT_EXAMS.find(e => e.id === activeExamId) || LKDT_EXAMS[0];
  const isSub = !!examSubmitted[exam.id];
  const totalScore = exam.questions.reduce((s, q) => {
    const ch = state.examRubric[q.id] || [];
    return s + q.rubric.reduce((s2, r, i) => s2 + (ch[i] ? r.pts : 0), 0);
  }, 0);

  root.innerHTML = `
    <div class="page-header">
      <div>
        <h2>Thi thử tự luận (90 phút · Thang 10 điểm)</h2>
        <p>Chuẩn bị giấy trắng + máy tính Casio, bấm <b>Bắt đầu</b>, làm xong bấm <b>Nộp bài &amp; Chấm điểm</b>.</p>
      </div>
      <div class="filter-bar" style="margin-bottom:0">
        ${LKDT_EXAMS.map(e => `<button class="filter-chip ${e.id === exam.id ? "active" : ""}" onclick="selectExam('${e.id}')">${e.title.split("–")[0].trim()}</button>`).join("")}
      </div>
    </div>

    <div class="exam-toolbar">
      <div>
        <div style="font-weight:700;font-size:15px">${exam.title}</div>
        <div style="font-size:12.5px;color:var(--text-muted)">${exam.subtitle}</div>
      </div>
      <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
        <div class="timer-display ${examSecondsLeft < 600 ? "urgent" : ""}" id="examTimerDisplay">${formatTime(examSecondsLeft)}</div>
        <button class="btn btn-sm" onclick="toggleExamTimer()">${examTimerRunning ? "⏸️ Tạm dừng" : "▶️ Bắt đầu"}</button>
        <button class="btn btn-sm" onclick="resetExamTimer(${exam.durationMinutes})">↺ 90:00</button>
        <button class="btn btn-primary btn-sm" onclick="submitExam('${exam.id}')">${isSub ? "📝 Đang xem đáp án" : "📤 Nộp bài & Chấm điểm"}</button>
      </div>
    </div>

    ${isSub ? `
      <div class="score-summary">
        <div>
          <strong style="font-size:15.5px">🎉 Đã mở Hướng dẫn chấm chi tiết!</strong>
          <div style="font-size:13px;color:var(--text-muted)">Tick vào từng ý bạn đã làm đúng bên dưới để hệ thống tự cộng điểm.</div>
        </div>
        <div style="font-size:23px;font-weight:700;color:var(--success)" id="examTotalScore">${totalScore.toFixed(2)} / 10.00 đ</div>
      </div>
    ` : ""}

    ${exam.questions.map(q => {
      const note = state.examNotes[q.id] || "";
      const ch = state.examRubric[q.id] || [];
      return `
        <div class="card">
          <h3 class="item-title" style="margin-bottom:10px">${q.title}</h3>
          <div class="prompt-box">${q.promptHtml}</div>
          <textarea class="scratchpad" placeholder="Ghi tóm tắt đáp số của bạn..." oninput="saveExamNote('${q.id}', this.value)">${escapeHtml(note)}</textarea>
          ${isSub ? `
            <div class="callout callout-solution">
              <div class="callout-title">✅ Đáp án chuẩn</div>
              ${q.solutionHtml}
            </div>
            <div class="rubric-box">
              <strong>✔️ Biểu điểm tự chấm (${q.pts.toFixed(1)}đ):</strong>
              ${q.rubric.map((r, i) => `
                <label class="rubric-item">
                  <input type="checkbox" ${ch[i] ? "checked" : ""} onchange="toggleExamRubric('${exam.id}', '${q.id}', ${i}, this.checked)" />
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
  stopExamTimer();
  examSecondsLeft = 90 * 60;
  renderCurrentView();
}
function formatTime(sec) {
  const m = String(Math.floor(sec / 60)).padStart(2, "0");
  const s = String(sec % 60).padStart(2, "0");
  return `${m}:${s}`;
}
function stopExamTimer() {
  if (examTimerInterval) clearInterval(examTimerInterval);
  examTimerInterval = null;
  examTimerRunning = false;
}
function toggleExamTimer() {
  if (examTimerRunning) { stopExamTimer(); renderCurrentView(); return; }
  examTimerRunning = true;
  examTimerInterval = setInterval(() => {
    if (examSecondsLeft > 0) {
      examSecondsLeft--;
      const el = document.getElementById("examTimerDisplay");
      if (el) { el.textContent = formatTime(examSecondsLeft); el.classList.toggle("urgent", examSecondsLeft < 600); }
    } else stopExamTimer();
  }, 1000);
  renderCurrentView();
}
function resetExamTimer(mins) { stopExamTimer(); examSecondsLeft = mins * 60; renderCurrentView(); }
function submitExam(id) { stopExamTimer(); examSubmitted[id] = true; recalcExamScore(id); renderCurrentView(); }
function saveExamNote(qId, val) { state.examNotes[qId] = val; saveState(); }
function toggleExamRubric(examId, qId, idx, checked) {
  if (!state.examRubric[qId]) state.examRubric[qId] = [];
  state.examRubric[qId][idx] = checked;
  const total = recalcExamScore(examId);
  const el = document.getElementById("examTotalScore");
  if (el) el.textContent = `${total.toFixed(2)} / 10.00 đ`;
}
function recalcExamScore(examId) {
  const exam = LKDT_EXAMS.find(e => e.id === examId);
  if (!exam) return 0;
  const total = exam.questions.reduce((s, q) => {
    const ch = state.examRubric[q.id] || [];
    return s + q.rubric.reduce((s2, r, i) => s2 + (ch[i] ? r.pts : 0), 0);
  }, 0);
  state.examScores[examId] = total;
  saveState();
  return total;
}

/* ==================== TỜ A4 CÔNG THỨC (2 MẶT) ==================== */
let activeCheatsheetMode = "cs2"; // 'cs1' (Tổng hợp 7 chương) | 'cs2' (Thứ tự giải Đề GV D25VT02)

function setCheatsheetMode(mode) {
  activeCheatsheetMode = mode;
  const root = document.getElementById("appView");
  if (root) {
    renderCheatsheetView(root);
    renderMath(root);
  }
}

function renderCheatsheetView(root) {
  const sheetData = (activeCheatsheetMode === "cs4" && typeof LKDT_CHEATSHEET_4 !== "undefined")
    ? LKDT_CHEATSHEET_4
    : (activeCheatsheetMode === "cs3" && typeof LKDT_CHEATSHEET_3 !== "undefined")
      ? LKDT_CHEATSHEET_3
      : (activeCheatsheetMode === "cs2" && typeof LKDT_CHEATSHEET_2 !== "undefined")
        ? LKDT_CHEATSHEET_2
        : LKDT_CHEATSHEET;
  const modeClass = activeCheatsheetMode === "cs4"
    ? "cs4-mode"
    : activeCheatsheetMode === "cs3"
      ? "cs3-mode"
      : activeCheatsheetMode === "cs2"
        ? "cs2-mode"
        : "";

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

  const sidesList = Array.isArray(sheetData.sides)
    ? sheetData.sides
    : [
        { ...sheetData.side1, badge: "Mặt 1 / 2", badgeClass: "badge-teal" },
        { ...sheetData.side2, badge: "Mặt 2 / 2", badgeClass: "badge-amber" }
      ];

  root.innerHTML = `
    <div class="page-header no-print">
      <div>
        <h2>Tờ A4 Công thức &amp; Quy trình giải</h2>
        <p>Chọn <strong>Cheatsheet 1</strong> (tổng hợp 7 chương · 2 mặt), <strong>Cheatsheet 2</strong> (tổng quát kèm sơ đồ · 2 mặt), <strong>Cheatsheet 3</strong> (giải trọn đáp án 16 bài + ảnh gốc · 4 trang), hoặc <strong>Cheatsheet 4</strong> (thứ tự bước giải + công thức riêng từng bài cho 16 bài Đề GV · 2 mặt A4).</p>
      </div>
      <button class="btn btn-primary" onclick="window.print()">🖨️ In bản đang xem (${sidesList.length} trang A4)</button>
    </div>

    <div class="filter-bar no-print" style="margin-bottom:14px">
      <button class="filter-chip ${activeCheatsheetMode === "cs1" ? "active" : ""}" onclick="setCheatsheetMode('cs1')">📄 Cheatsheet 1 · Tổng hợp 7 Chương (2 mặt)</button>
      <button class="filter-chip ${activeCheatsheetMode === "cs2" ? "active" : ""}" onclick="setCheatsheetMode('cs2')">⚡ Cheatsheet 2 · Tổng quát &amp; 12 SVG (2 mặt)</button>
      <button class="filter-chip ${activeCheatsheetMode === "cs3" ? "active" : ""}" onclick="setCheatsheetMode('cs3')">📝 Cheatsheet 3 · Giải trọn 16 bài Đề GV (4 trang)</button>
      <button class="filter-chip ${activeCheatsheetMode === "cs4" ? "active" : ""}" onclick="setCheatsheetMode('cs4')">🧭 Cheatsheet 4 · Thứ tự giải + Công thức 16 bài (2 mặt)</button>
    </div>

    ${sidesList.map((side, idx) => `
      <div class="a4-sheet ${modeClass}">
        <div class="a4-sheet-header">
          <strong>${side.title}</strong>
          <span class="badge ${side.badgeClass || (idx % 2 === 0 ? "badge-teal" : "badge-amber")}">${side.badge || `Trang ${idx + 1} / ${sidesList.length}`}</span>
        </div>
        <div class="a4-columns">
          <div>${side.col1.map(renderBlock).join("")}</div>
          <div>${side.col2.map(renderBlock).join("")}</div>
        </div>
      </div>
    `).join("")}
  `;
}

function toggleA4(id, checked) { state.a4Checked[id] = checked; saveState(); }

/* ==================== TÌM KIẾM TOÀN CỤC ==================== */
function renderSearchResults(root) {
  const q = searchQuery.trim().toLowerCase();
  const exMatches = getAllExercises().filter(e => (e.title + e.promptHtml + e.solutionHtml + e.tag).toLowerCase().includes(q));
  const thMatches = LKDT_THEORY.filter(t => (t.title + t.tag + t.summaryHtml).toLowerCase().includes(q));

  root.innerHTML = `
    <div class="page-header">
      <div>
        <h2>Kết quả tìm kiếm cho "${escapeHtml(searchQuery)}"</h2>
        <p>Tìm thấy ${exMatches.length} bài tập và ${thMatches.length} chương lý thuyết.</p>
      </div>
      <button class="btn btn-sm" onclick="clearSearch()">✕ Xóa tìm kiếm</button>
    </div>
    ${exMatches.map(e => `
      <div class="card">
        <div class="item-meta"><span class="badge badge-teal">${e.dangBadge}</span><span class="badge badge-amber">${e.tag}</span></div>
        <h3 class="item-title" style="margin-bottom:8px">${e.title}</h3>
        <button class="btn btn-primary btn-sm" onclick="clearSearch(false); setView('${e.dangKey}')">Mở bài này →</button>
      </div>
    `).join("")}
    ${thMatches.map(t => `
      <div class="card">
        <div class="item-meta"><span class="badge badge-teal">Chương ${t.num}</span></div>
        <h3 class="item-title" style="margin-bottom:8px">${t.title}</h3>
        <div style="font-size:13.5px">${t.summaryHtml}</div>
      </div>
    `).join("")}
    ${exMatches.length === 0 && thMatches.length === 0 ? `<div class="card">Không tìm thấy nội dung phù hợp. Thử tìm: <i>BJT, JFET, Op-Amp, Wien, Zener, Barkhausen, ADC</i>.</div>` : ""}
  `;
}

function clearSearch(rerender = true) {
  searchQuery = "";
  const inp = document.getElementById("globalSearch");
  if (inp) inp.value = "";
  if (rerender) renderCurrentView();
}

function toggleEl(elId, btn, showLabel, hideLabel) {
  const el = document.getElementById(elId);
  if (!el) return;
  const nowHidden = el.classList.toggle("hidden");
  if (btn) btn.textContent = nowHidden ? showLabel : hideLabel;
  if (!nowHidden) renderMath(el);
}

function escapeHtml(str) {
  return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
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
    if (confirm("Bạn có chắc muốn xóa toàn bộ tiến độ ôn tập, nháp và điểm thi thử Prac_LKDT?")) {
      state = { ...structuredClone(defaultState), theme: state.theme };
      examSubmitted = {};
      saveState();
      renderCurrentView();
    }
  });

  document.getElementById("globalSearch")?.addEventListener("input", e => {
    searchQuery = e.target.value;
    if (searchQuery.trim() && currentView !== "dashboard") currentView = "dashboard";
    renderCurrentView();
  });

  renderCurrentView();
});
