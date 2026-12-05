const STORAGE_KEY = "tel1368_study_state_v1";

const defaultState = {
  theme: "light",
  theoryStatus: {},
  practiceStatus: {},
  practiceNotes: {},
  practiceRubric: {},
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
    a4Done,
    a4Total: allA4Blocks.length,
    examsCompleted,
    examsTotal: MOCK_EXAMS.length
  };
}

function updateTopStats() {
  const s = getStats();
  const tEl = document.getElementById("topTheoryProgress");
  const pEl = document.getElementById("topPracticeProgress");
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
  const tPct = Math.round((s.theoryDone / s.theoryTotal) * 100);
  const pPct = Math.round((s.practiceDone / s.practiceTotal) * 100);
  const aPct = Math.round((s.a4Done / s.a4Total) * 100);
  const ePct = Math.round((s.examsCompleted / s.examsTotal) * 100);

  const reviewTheory = THEORY_DATA.filter(t => state.theoryStatus[t.id] === "review");
  const reviewPractice = PRACTICE_DATA.filter(p => state.practiceStatus[p.id] === "review");

  root.innerHTML = `
    <div class="page-header">
      <div>
        <h2>Tổng quan ôn thi cuối kỳ TEL1368</h2>
        <p>Hình thức: Tự luận, đề đóng (Chương 1–6) • Được mang 01 tờ A4 viết tay 2 mặt</p>
      </div>
      <div class="action-row" style="margin-bottom:0">
        <button class="btn btn-primary" onclick="setView('practice')">✍️ Luyện bài tập ngay</button>
        <button class="btn" onclick="setView('exam')">⏱️ Làm đề thi thử</button>
      </div>
    </div>

    <div class="grid-4">
      <div class="card stat-card">
        <div class="stat-label">Lý thuyết tự luận</div>
        <div class="stat-value">${s.theoryDone} / ${s.theoryTotal}</div>
        <div class="progress-bar"><div class="progress-fill" style="width:${tPct}%"></div></div>
      </div>
      <div class="card stat-card">
        <div class="stat-label">Bài tập 7 dạng</div>
        <div class="stat-value">${s.practiceDone} / ${s.practiceTotal}</div>
        <div class="progress-bar"><div class="progress-fill" style="width:${pPct}%"></div></div>
      </div>
      <div class="card stat-card">
        <div class="stat-label">Đề thi thử (90p)</div>
        <div class="stat-value">${s.examsCompleted} / ${s.examsTotal}</div>
        <div class="progress-bar"><div class="progress-fill" style="width:${ePct}%"></div></div>
      </div>
      <div class="card stat-card">
        <div class="stat-label">Chép tờ A4 (2 mặt)</div>
        <div class="stat-value">${s.a4Done} / ${s.a4Total}</div>
        <div class="progress-bar"><div class="progress-fill" style="width:${aPct}%"></div></div>
      </div>
    </div>

    <div class="grid-2">
      <div class="card">
        <h3 style="margin-top:0">🎯 Lộ trình ôn thi tự luận ăn trọn điểm</h3>
        <ol style="padding-left:20px; margin-bottom:0">
          <li style="margin-bottom:8px"><b>Bước 1 – Chuẩn bị tờ A4 viết tay:</b> Vào mục <b>Tờ A4 viết tay</b>, chép sẵn 9 khung công thức vào 2 mặt giấy A4 và tick vào checklist.</li>
          <li style="margin-bottom:8px"><b>Bước 2 – Quét nhanh 8 câu Lý thuyết:</b> Dùng chế độ <i>Ẩn đáp án</i>, tự nhẩm/viết ý chính rồi mở đối chiếu.</li>
          <li style="margin-bottom:8px"><b>Bước 3 – Luyện 7 dạng Bài tập:</b> Tự giải ra giấy (hoặc gõ nháp), mở lời giải và <b>đặc biệt học kỹ hộp "Nhận xét & Giải thích"</b> (chiếm điểm quan trọng mỗi câu).</li>
          <li><b>Bước 4 – Thi thử bấm giờ 90 phút:</b> Làm trọn vẹn 2 đề thi thử rồi tự chấm bằng thang điểm chi tiết.</li>
        </ol>
      </div>

      <div class="card">
        <h3 style="margin-top:0">⚠️ Mục đánh dấu "Cần xem lại" & Điểm thi thử</h3>
        ${reviewTheory.length === 0 && reviewPractice.length === 0
          ? `<p style="color:var(--text-muted)">Chưa có mục nào đánh dấu "Cần xem lại". Khi học, bạn có thể bấm nút <b>Cần xem lại</b> ở các câu khó để gom về đây ôn trước ngày thi.</p>`
          : `<ul>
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
  const prMatches = PRACTICE_DATA.filter(p => (p.title + p.promptHtml + p.solutionHtml + p.remarkHtml).toLowerCase().includes(q));

  root.innerHTML = `
    <div class="page-header">
      <div>
        <h2>Kết quả tìm kiếm cho "${escapeHtml(searchQuery)}"</h2>
        <p>Tìm thấy ${thMatches.length} câu lý thuyết và ${prMatches.length} bài tập tự luận.</p>
      </div>
      <button class="btn btn-sm" onclick="clearSearch()">✕ Xóa tìm kiếm</button>
    </div>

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

    ${thMatches.length === 0 && prMatches.length === 0 ? `<div class="card">Không tìm thấy nội dung phù hợp. Thử tìm: <i>ROC, tích chập, Shannon, Laplace, FIR, IIR, Radar</i>.</div>` : ""}
  `;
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
