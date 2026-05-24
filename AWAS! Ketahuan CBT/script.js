// ============================
// DATA & STATE
// ============================
let currentRole = 'peserta';
let currentQuestion = 0;
let answers = {};
let timerInterval = null;
let totalSeconds = 90 * 60;
let totalTime = 90 * 60;
let warningCount = 0;
let riskScore = 0;
let adminClockInterval = null;
let alertCount = 0;

const questions = [
  { id: 1, text: "Hasil dari 2³ × 4² adalah...", options: ["A. 128", "B. 256", "C. 512", "D. 64"] },
  { id: 2, text: "Jika x + 5 = 12, maka nilai x adalah...", options: ["A. 5", "B. 6", "C. 7", "D. 8"] },
  { id: 3, text: "Luas segitiga dengan alas 10 cm dan tinggi 8 cm adalah...", options: ["A. 40 cm²", "B. 80 cm²", "C. 20 cm²", "D. 60 cm²"] },
  { id: 4, text: "Bilangan prima antara 10 dan 20 adalah...", options: ["A. 11, 13, 17, 19", "B. 11, 13, 15, 19", "C. 13, 17, 19, 21", "D. 11, 15, 17, 19"] },
  { id: 5, text: "Nilai dari sin 30° adalah...", options: ["A. √3/2", "B. 1/2", "C. 1", "D. 0"] },
  { id: 6, text: "FPB dari 24 dan 36 adalah...", options: ["A. 6", "B. 8", "C. 12", "D. 18"] },
  { id: 7, text: "Jika diketahui P(A) = 0,6 dan P(B) = 0,4, P(A∩B) = 0,2, maka P(A∪B) = ...", options: ["A. 0,6", "B. 0,7", "C. 0,8", "D. 1,0"] },
  { id: 8, text: "Turunan pertama dari f(x) = 3x² + 2x - 5 adalah...", options: ["A. 6x + 2", "B. 3x + 2", "C. 6x - 5", "D. 3x² + 2"] },
  { id: 9, text: "Hasil dari ∫(2x + 3)dx adalah...", options: ["A. x² + 3x + C", "B. 2x² + 3x + C", "C. x + 3 + C", "D. 2 + C"] },
  { id: 10, text: "Jika A = {1,2,3} dan B = {2,3,4}, maka A ∩ B adalah...", options: ["A. {1,2,3,4}", "B. {2,3}", "C. {1,4}", "D. {}"] },
  { id: 11, text: "Dalam barisan aritmetika 3, 7, 11, 15, ..., suku ke-10 adalah...", options: ["A. 39", "B. 41", "C. 43", "D. 45"] },
  { id: 12, text: "Logaritma dari log₂64 adalah...", options: ["A. 4", "B. 5", "C. 6", "D. 8"] },
  { id: 13, text: "Persamaan kuadrat x² - 5x + 6 = 0 memiliki akar-akar...", options: ["A. x=2 dan x=3", "B. x=1 dan x=6", "C. x=-2 dan x=-3", "D. x=2 dan x=-3"] },
  { id: 14, text: "Vektor a = (3,4). Panjang vektor |a| adalah...", options: ["A. 5", "B. 7", "C. 12", "D. 25"] },
  { id: 15, text: "Matriks A = [[1,2],[3,4]], determinan A adalah...", options: ["A. -2", "B. 2", "C. -4", "D. 4"] },
  { id: 16, text: "Jika tan θ = 1, maka sudut θ (dalam kuadran I) adalah...", options: ["A. 30°", "B. 45°", "C. 60°", "D. 90°"] },
  { id: 17, text: "Nilai limit lim(x→2) (x²-4)/(x-2) adalah...", options: ["A. 0", "B. 2", "C. 4", "D. Tidak ada"] },
  { id: 18, text: "Persamaan lingkaran dengan pusat (0,0) dan jari-jari 5 adalah...", options: ["A. x+y=5", "B. x²+y²=5", "C. x²+y²=25", "D. x²+y²=10"] },
  { id: 19, text: "Median dari data: 4, 7, 2, 9, 5, 1, 8 adalah...", options: ["A. 4", "B. 5", "C. 6", "D. 7"] },
  { id: 20, text: "Nilai dari cos 60° + sin 90° adalah...", options: ["A. 1", "B. 1,5", "C. 0,5", "D. 2"] }
];

const participants = [
  { name: "Andi Setiawan", id: "SIS001", progress: 75, risk: "low", activity: "Mengerjakan soal" },
  { name: "Bella Maharani", id: "SIS002", progress: 60, risk: "medium", activity: "Pindah tab (2x)" },
  { name: "Candra Pratama", id: "SIS003", progress: 90, risk: "low", activity: "Aktif" },
  { name: "Dewi Anggraini", id: "SIS004", progress: 40, risk: "high", activity: "Copy-paste, idle" },
  { name: "Eko Prasetyo", id: "SIS005", progress: 55, risk: "medium", activity: "Minimize (1x)" },
  { name: "Fatimah Zahrah", id: "SIS006", progress: 85, risk: "low", activity: "Aktif" },
  { name: "Gilang Ramadhan", id: "SIS007", progress: 70, risk: "low", activity: "Mengerjakan soal" },
  { name: "Hana Pertiwi", id: "SIS008", progress: 50, risk: "medium", activity: "Idle (30 det)" }
];

const alertMessages = [
  { type: "danger", name: "Dewi Anggraini", msg: "Terdeteksi aktivitas copy-paste berulang (5x) dan idle >60 detik", time: "10:32" },
  { type: "warn", name: "Bella Maharani", msg: "Berpindah tab browser sebanyak 2 kali dalam 10 menit", time: "10:28" },
  { type: "warn", name: "Eko Prasetyo", msg: "Aplikasi diminimalkan selama ujian berlangsung", time: "10:25" },
  { type: "info", name: "Sistem", msg: "Ujian dimulai. 32 peserta berhasil login dan terautentikasi", time: "09:00" }
];

const logs = [
  { time: "10:32", user: "Dewi Anggraini", action: "Copy-paste terdeteksi — skor risiko naik ke 87%", type: "danger" },
  { time: "10:31", user: "Sistem", action: "Auto-save jawaban semua peserta berhasil", type: "info" },
  { time: "10:28", user: "Bella Maharani", action: "Pindah tab ke aplikasi lain (2x deteksi)", type: "warn" },
  { time: "10:25", user: "Eko Prasetyo", action: "Window browser diminimize selama 15 detik", type: "warn" },
  { time: "10:20", user: "Sistem", action: "Checkpoint monitoring — semua peserta aktif", type: "info" },
  { time: "10:15", user: "Candra Pratama", action: "Soal 18 dijawab, navigasi ke soal 19", type: "info" },
  { time: "09:05", user: "Sistem", action: "Ujian dimulai — timer 90 menit aktif", type: "info" },
];

// ============================
// HELPER
// ============================
function showPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

function showToast(msg) {
  const t = document.getElementById('warnToast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3500);
}

function setRole(role, btn) {
  currentRole = role;
  document.querySelectorAll('.role-tab').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('inputUser').value = role === 'peserta' ? 'peserta01' : 'admin01';
}

// ============================
// LOGIN
// ============================
function doLogin() {
  const user = document.getElementById('inputUser').value.trim();
  if (!user) return;

  if (currentRole === 'admin') {
    showPage('page-admin');
    initAdmin();
  } else {
    document.getElementById('userName').textContent = user;
    showPage('page-exam');
    initExam();
  }
}

function doLogout() {
  clearInterval(timerInterval);
  clearInterval(adminClockInterval);
  warningCount = 0;
  riskScore = 0;
  answers = {};
  currentQuestion = 0;
  showPage('page-login');
}

// ============================
// EXAM INIT
// ============================
function initExam() {
  renderQuestionGrid();
  renderQuestion();
  startTimer();
  setupAntiCheat();
}

function renderQuestionGrid() {
  const grid = document.getElementById('questionGrid');
  grid.innerHTML = '';
  for (let i = 0; i < 20; i++) {
    const btn = document.createElement('button');
    btn.className = 'q-btn' + (i === currentQuestion ? ' current' : '') + (answers[i] !== undefined ? ' answered' : '');
    btn.textContent = i + 1;
    btn.onclick = () => goToQuestion(i);
    grid.appendChild(btn);
  }
}

function renderQuestion() {
  const q = questions[currentQuestion];
  document.getElementById('qText').textContent = q.text;
  document.getElementById('qNumDisplay').textContent = String(currentQuestion + 1).padStart(2, '0');
  document.getElementById('qCurrentLabel').textContent = currentQuestion + 1;

  const optsList = document.getElementById('optionsList');
  optsList.innerHTML = '';
  q.options.forEach((opt, i) => {
    const div = document.createElement('div');
    div.className = 'option-item' + (answers[currentQuestion] === i ? ' selected' : '');
    div.innerHTML = `<div class="option-key">${String.fromCharCode(65 + i)}</div><div class="option-text">${opt.substring(3)}</div>`;
    div.onclick = () => selectAnswer(i);
    optsList.appendChild(div);
  });

  // Animate card
  const card = document.getElementById('questionCard');
  card.style.animation = 'none';
  card.offsetHeight;
  card.style.animation = 'fadeIn 0.3s ease';
}

function selectAnswer(idx) {
  answers[currentQuestion] = idx;
  renderQuestion();
  renderQuestionGrid();
}

function goToQuestion(idx) {
  currentQuestion = idx;
  renderQuestion();
  renderQuestionGrid();
}

function prevQuestion() {
  if (currentQuestion > 0) goToQuestion(currentQuestion - 1);
}

function nextQuestion() {
  if (currentQuestion < 19) goToQuestion(currentQuestion + 1);
}

// ============================
// TIMER
// ============================
function startTimer() {
  timerInterval = setInterval(() => {
    totalSeconds--;
    const m = Math.floor(totalSeconds / 60);
    const s = totalSeconds % 60;
    const display = document.getElementById('timerDisplay');
    display.textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;

    const progress = (totalSeconds / totalTime) * 100;
    document.getElementById('timerBlock').style.setProperty('--timer-progress', progress + '%');

    display.className = 'timer-display';
    if (totalSeconds <= 300) display.classList.add('danger');
    else if (totalSeconds <= 600) display.classList.add('warning');

    if (totalSeconds <= 0) {
      clearInterval(timerInterval);
      submitExam();
    }
  }, 1000);
}

// ============================
// ANTI-CHEAT
// ============================
function setupAntiCheat() {
  // Tab visibility
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && document.getElementById('page-exam').classList.contains('active')) {
      triggerWarning('Kamu berpindah tab! Aktivitas ini tercatat.');
    }
  });

  // Copy
  document.addEventListener('copy', () => {
    if (document.getElementById('page-exam').classList.contains('active')) {
      triggerWarning('Aktivitas copy terdeteksi!');
    }
  });

  // Paste
  document.addEventListener('paste', () => {
    if (document.getElementById('page-exam').classList.contains('active')) {
      triggerWarning('Aktivitas paste terdeteksi!');
    }
  });

  // Right click
  document.addEventListener('contextmenu', e => {
    if (document.getElementById('page-exam').classList.contains('active')) {
      e.preventDefault();
      triggerWarning('Klik kanan tidak diizinkan!');
    }
  });

  // Idle detection
  let idleTimer;
  const resetIdle = () => {
    clearTimeout(idleTimer);
    idleTimer = setTimeout(() => {
      if (document.getElementById('page-exam').classList.contains('active')) {
        triggerWarning('Kamu tidak aktif terlalu lama!');
      }
    }, 30000);
  };
  document.addEventListener('mousemove', resetIdle);
  document.addEventListener('keydown', resetIdle);
  resetIdle();
}

function triggerWarning(msg) {
  warningCount++;
  riskScore = Math.min(100, riskScore + 15);
  showToast('⚠️ ' + msg);
  updateRiskIndicator();
}

function updateRiskIndicator() {
  const fill = document.getElementById('scoreFill');
  const val = document.getElementById('riskVal');
  fill.style.width = riskScore + '%';
  fill.style.background = riskScore > 60 ? 'var(--danger)' : riskScore > 30 ? 'var(--warn)' : 'var(--safe)';
  val.textContent = riskScore + '%';
  val.style.color = riskScore > 60 ? 'var(--danger)' : riskScore > 30 ? 'var(--warn)' : 'var(--safe)';
}

// ============================
// SUBMIT
// ============================
function openModal() {
  document.getElementById('answeredCount').textContent = Object.keys(answers).length;
  document.getElementById('submitModal').classList.add('show');
}

function closeModal() {
  document.getElementById('submitModal').classList.remove('show');
}

function submitExam() {
  closeModal();
  clearInterval(timerInterval);
  const answered = Object.keys(answers).length;
  document.getElementById('resAnswered').textContent = answered;
  document.getElementById('resUnanswered').textContent = 20 - answered;
  document.getElementById('resWarnings').textContent = warningCount;
  document.getElementById('resultSubtitle').textContent =
    riskScore > 60 ? '⚠️ Aktivitas mencurigakan terdeteksi selama ujian.' :
    riskScore > 30 ? 'Beberapa aktivitas tak biasa tercatat.' :
    'Jawaban kamu berhasil dikumpulkan. Selamat!';
  showPage('page-result');
}

// ============================
// ADMIN DASHBOARD
// ============================
// ============================================================
// FUNGSI: Navigasi Tab Sidebar Admin
// Deskripsi: Mengatur perpindahan antar tab pada sidebar admin
//            dan menampilkan konten panel yang sesuai
// ============================================================
function switchAdminTab(btn, tabName) {
  // Nonaktifkan semua tombol navigasi sidebar
  document.querySelectorAll('.admin-nav-btn').forEach(b => b.classList.remove('active'));
  // Aktifkan tombol yang diklik
  btn.classList.add('active');

  // Sembunyikan semua panel konten
  document.querySelectorAll('.admin-tab-content').forEach(p => p.style.display = 'none');

  // Tampilkan panel sesuai tab yang dipilih
  const target = document.getElementById('tab-' + tabName);
  if (target) target.style.display = 'block';
}

// ============================================================
// FUNGSI: Render Tab Peserta
// Deskripsi: Menampilkan daftar lengkap peserta ujian beserta
//            status, skor risiko, dan detail aktivitas
// ============================================================
function renderTabPeserta() {
  const container = document.getElementById('tab-peserta');
  if (!container) return;

  container.innerHTML = `
    <div class="admin-topbar">
      <div class="admin-title">
        <h2>Data Peserta</h2>
        <p>Daftar lengkap peserta ujian dan status monitoring</p>
      </div>
    </div>
    <div class="panel">
      <div class="panel-header">
        <div class="panel-title">👥 Semua Peserta <span class="panel-badge">${participants.length} Peserta</span></div>
      </div>
      <div class="panel-body" style="padding:0">
        <table class="participants-table">
          <thead>
            <tr>
              <th>Peserta</th>
              <th>Progress</th>
              <th>Risiko</th>
              <th>Aktivitas</th>
              <th>Skor Risiko</th>
            </tr>
          </thead>
          <tbody>
            ${participants.map(p => {
              const riskPct = p.risk === 'high' ? 87 : p.risk === 'medium' ? 45 : 12;
              return `
                <tr>
                  <td>
                    <div class="participant-name">${p.name}</div>
                    <div class="participant-id">${p.id}</div>
                  </td>
                  <td>
                    <div style="display:flex;align-items:center;gap:8px;">
                      <div class="progress-mini">
                        <div class="progress-mini-fill" style="width:${p.progress}%"></div>
                      </div>
                      <span style="font-size:11px;font-family:'JetBrains Mono',monospace;color:var(--text-muted)">${p.progress}%</span>
                    </div>
                  </td>
                  <td>
                    <span class="risk-badge ${p.risk}">
                      ${p.risk === 'low' ? '🟢 Rendah' : p.risk === 'medium' ? '🟡 Sedang' : '🔴 Tinggi'}
                    </span>
                  </td>
                  <td style="font-size:12px;color:var(--text-muted)">${p.activity}</td>
                  <td>
                    <div style="display:flex;align-items:center;gap:8px;">
                      <div class="score-bar" style="width:80px">
                        <div class="score-fill" style="width:${riskPct}%;background:${p.risk === 'high' ? 'var(--danger)' : p.risk === 'medium' ? 'var(--warn)' : 'var(--safe)'}"></div>
                      </div>
                      <span style="font-size:11px;font-family:'JetBrains Mono',monospace;color:var(--text-muted)">${riskPct}%</span>
                    </div>
                  </td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

// ============================================================
// FUNGSI: Render Tab Log Aktivitas
// Deskripsi: Menampilkan riwayat lengkap log aktivitas sistem
//            dan seluruh peserta selama ujian berlangsung
// ============================================================
function renderTabLog() {
  const container = document.getElementById('tab-log');
  if (!container) return;

  container.innerHTML = `
    <div class="admin-topbar">
      <div class="admin-title">
        <h2>Log Aktivitas</h2>
        <p>Riwayat lengkap aktivitas sistem dan peserta</p>
      </div>
    </div>
    <div class="panel">
      <div class="panel-header">
        <div class="panel-title">📋 Semua Log <span class="panel-badge">${logs.length} Entri</span></div>
      </div>
      <div class="panel-body" style="padding:0">
        <table class="log-table">
          <thead>
            <tr style="border-bottom:1px solid var(--border)">
              <th style="padding:10px 14px;font-family:'JetBrains Mono',monospace;font-size:10px;color:var(--text-muted);text-transform:uppercase;letter-spacing:.08em">Waktu</th>
              <th style="padding:10px 14px;font-family:'JetBrains Mono',monospace;font-size:10px;color:var(--text-muted);text-transform:uppercase;letter-spacing:.08em">Pengguna</th>
              <th style="padding:10px 14px;font-family:'JetBrains Mono',monospace;font-size:10px;color:var(--text-muted);text-transform:uppercase;letter-spacing:.08em">Aktivitas</th>
              <th style="padding:10px 14px;font-family:'JetBrains Mono',monospace;font-size:10px;color:var(--text-muted);text-transform:uppercase;letter-spacing:.08em">Status</th>
            </tr>
          </thead>
          <tbody>
            ${logs.map(l => `
              <tr>
                <td class="log-time">${l.time}</td>
                <td class="log-user">${l.user}</td>
                <td class="log-action">${l.action}</td>
                <td class="log-type">
                  <span class="risk-badge ${l.type === 'danger' ? 'high' : l.type === 'warn' ? 'medium' : 'low'}">
                    ${l.type === 'danger' ? '🔴 Bahaya' : l.type === 'warn' ? '🟡 Waspada' : '🟢 Normal'}
                  </span>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

// ============================================================
// FUNGSI: Render Tab Laporan
// Deskripsi: Menampilkan ringkasan laporan akhir ujian meliputi
//            statistik keseluruhan dan rekapitulasi kecurangan
// ============================================================
function renderTabLaporan() {
  const container = document.getElementById('tab-laporan');
  if (!container) return;

  const highRisk = participants.filter(p => p.risk === 'high').length;
  const medRisk  = participants.filter(p => p.risk === 'medium').length;
  const lowRisk  = participants.filter(p => p.risk === 'low').length;
  const avgProgress = Math.round(participants.reduce((a, p) => a + p.progress, 0) / participants.length);

  container.innerHTML = `
    <div class="admin-topbar">
      <div class="admin-title">
        <h2>Laporan Ujian</h2>
        <p>Ringkasan dan rekapitulasi hasil monitoring ujian</p>
      </div>
    </div>

    <!-- Ringkasan Statistik -->
    <div class="stats-grid" style="margin-bottom:20px">
      <div class="stat-card">
        <span class="stat-icon">📊</span>
        <div class="stat-value" style="color:var(--text)">${avgProgress}%</div>
        <div class="stat-label">Rata-rata Progress</div>
        <div class="accent-line" style="background:var(--accent)"></div>
      </div>
      <div class="stat-card">
        <span class="stat-icon">🔴</span>
        <div class="stat-value" style="color:var(--danger)">${highRisk}</div>
        <div class="stat-label">Risiko Tinggi</div>
        <div class="accent-line" style="background:var(--danger)"></div>
      </div>
      <div class="stat-card">
        <span class="stat-icon">🟡</span>
        <div class="stat-value" style="color:var(--warn)">${medRisk}</div>
        <div class="stat-label">Risiko Sedang</div>
        <div class="accent-line" style="background:var(--warn)"></div>
      </div>
      <div class="stat-card">
        <span class="stat-icon">🟢</span>
        <div class="stat-value" style="color:var(--safe)">${lowRisk}</div>
        <div class="stat-label">Risiko Rendah</div>
        <div class="accent-line" style="background:var(--safe)"></div>
      </div>
    </div>

    <!-- Rekapitulasi Kecurangan -->
    <div class="panel">
      <div class="panel-header">
        <div class="panel-title">📄 Rekapitulasi Kecurangan <span class="panel-badge">${alertMessages.length} Alert</span></div>
      </div>
      <div class="panel-body">
        <div class="alert-feed" style="max-height:none">
          ${alertMessages.map(a => `
            <div class="alert-item ${a.type}">
              <div class="alert-top">
                <span class="alert-name">${a.name}</span>
                <span class="alert-time">${a.time}</span>
              </div>
              <div class="alert-msg">${a.msg}</div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}
function initAdmin() {
  renderParticipants();
  renderAlerts();
  renderLogs();

  renderTabPeserta();
  renderTabLog();
  renderTabLaporan();

  startAdminClock();
  simulateLiveAlerts();
}

function startAdminClock() {
  const update = () => {
    document.getElementById('adminClock').textContent = new Date().toLocaleTimeString('id-ID');
  };
  update();
  adminClockInterval = setInterval(update, 1000);
}

function renderParticipants() {
  const tbody = document.getElementById('participantsTbody');
  tbody.innerHTML = participants.map(p => `
    <tr>
      <td>
        <div class="participant-name">${p.name}</div>
        <div class="participant-id">${p.id}</div>
      </td>
      <td>
        <div style="display:flex;align-items:center;gap:8px;">
          <div class="progress-mini"><div class="progress-mini-fill" style="width:${p.progress}%"></div></div>
          <span style="font-size:11px;font-family:'JetBrains Mono',monospace;color:var(--text-muted)">${p.progress}%</span>
        </div>
      </td>
      <td><span class="risk-badge ${p.risk}">${p.risk === 'low' ? '🟢 Rendah' : p.risk === 'medium' ? '🟡 Sedang' : '🔴 Tinggi'}</span></td>
      <td style="font-size:12px;color:var(--text-muted)">${p.activity}</td>
    </tr>
  `).join('');
}

function renderAlerts() {
  const feed = document.getElementById('alertFeed');
  feed.innerHTML = alertMessages.map(a => `
    <div class="alert-item ${a.type}">
      <div class="alert-top">
        <span class="alert-name">${a.name}</span>
        <span class="alert-time">${a.time}</span>
      </div>
      <div class="alert-msg">${a.msg}</div>
    </div>
  `).join('');
  document.getElementById('alertBadge').textContent = alertMessages.length;
}

function renderLogs() {
  const tbody = document.getElementById('logTbody');
  tbody.innerHTML = logs.map(l => `
    <tr>
      <td class="log-time">${l.time}</td>
      <td class="log-user">${l.user}</td>
      <td class="log-action">${l.action}</td>
      <td class="log-type"><span class="risk-badge ${l.type === 'danger' ? 'high' : l.type === 'warn' ? 'medium' : 'low'}">${l.type === 'danger' ? '🔴' : l.type === 'warn' ? '🟡' : '🟢'}</span></td>
    </tr>
  `).join('');
}

function simulateLiveAlerts() {
  const newAlerts = [
    { type: "warn", name: "Hana Pertiwi", msg: "Terdeteksi idle selama 45 detik", time: "" },
    { type: "danger", name: "Bella Maharani", msg: "Aktivitas pindah tab terdeteksi kembali (ke-3)", time: "" },
    { type: "info", name: "Sistem", msg: "Auto-save jawaban berhasil untuk semua peserta", time: "" }
  ];

  let i = 0;
  const interval = setInterval(() => {
    if (!document.getElementById('page-admin').classList.contains('active')) {
      clearInterval(interval);
      return;
    }
    if (i >= newAlerts.length) { clearInterval(interval); return; }

    const a = newAlerts[i];
    a.time = new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
    alertMessages.unshift(a);
    alertCount++;

    const badge = document.getElementById('alertBadge');
    badge.textContent = alertMessages.length;

    const feed = document.getElementById('alertFeed');
    const div = document.createElement('div');
    div.className = `alert-item ${a.type}`;
    div.innerHTML = `
      <div class="alert-top">
        <span class="alert-name">${a.name}</span>
        <span class="alert-time">${a.time}</span>
      </div>
      <div class="alert-msg">${a.msg}</div>
    `;
    feed.prepend(div);

    if (a.type === 'danger') {
      const hrc = document.getElementById('highRiskCount');
      hrc.textContent = parseInt(hrc.textContent) + 1;
    }
    const ac = document.getElementById('alertCount');
    ac.textContent = parseInt(ac.textContent) + 1;

    i++;
  }, 8000);
}

// Enter key login
document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && document.getElementById('page-login').classList.contains('active')) {
    doLogin();
  }
});
