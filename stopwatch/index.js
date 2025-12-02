// ===== GLOBAL STATE =====
let startTime = 0;
let elapsedTime = 0;
let timerInterval = null;
let isRunning = false;
let lapCount = 0;

// circular progress
let progressCircle;
let circleCircumference;

// localStorage key
const HISTORY_KEY = "stopwatchHistory";
const THEME_KEY = "stopwatchTheme";

document.addEventListener("DOMContentLoaded", () => {
  const display = document.getElementById("display");
  const lapsList = document.getElementById("lapsList");
  const historyList = document.getElementById("historyList");

  const startBtn = document.getElementById("startBtn");
  const pauseBtn = document.getElementById("pauseBtn");
  const resumeBtn = document.getElementById("resumeBtn");
  const resetBtn = document.getElementById("resetBtn");
  const lapBtn = document.getElementById("lapBtn");
  const clearHistoryBtn = document.getElementById("clearHistoryBtn");
  const themeToggle = document.getElementById("themeToggle");

  // ===== PROGRESS CIRCLE SETUP =====
  progressCircle = document.querySelector(".progress-ring__circle");
  const radius = progressCircle.r.baseVal.value;
  circleCircumference = 2 * Math.PI * radius;
  progressCircle.style.strokeDasharray = `${circleCircumference} ${circleCircumference}`;
  progressCircle.style.strokeDashoffset = circleCircumference;

  // ===== THEME SETUP =====
  const savedTheme = localStorage.getItem(THEME_KEY);
  if (savedTheme === "light") {
    document.body.classList.add("light-theme");
    themeToggle.textContent = "☀ Light";
  } else {
    themeToggle.textContent = "🌙 Dark";
  }

  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-theme");
    const light = document.body.classList.contains("light-theme");
    themeToggle.textContent = light ? "☀ Light" : "🌙 Dark";
    localStorage.setItem(THEME_KEY, light ? "light" : "dark");
    playClickSound();
  });

  // ===== BUTTON EVENTS =====
  startBtn.addEventListener("click", () => {
    if (isRunning) return;
    if (elapsedTime === 0) {
      lapsList.innerHTML = "";
      lapCount = 0;
    }
    startTimer(display);
    playStartSound();
  });

  pauseBtn.addEventListener("click", () => {
    if (!isRunning) return;
    pauseTimer();
    playPauseSound();
  });

  resumeBtn.addEventListener("click", () => {
    if (isRunning) return;
    if (elapsedTime <= 0) return;
    startTimer(display);
    playStartSound();
  });

  resetBtn.addEventListener("click", () => {
    if (elapsedTime > 0) {
      try {
        saveHistoryRun(elapsedTime);
      } catch (e) {
        console.warn("History save failed:", e);
      }
      renderHistory(historyList);
    }
    resetTimer(display);
    lapsList.innerHTML = "";
    lapCount = 0;
    playResetSound();
  });

  lapBtn.addEventListener("click", () => {
    if (!isRunning) return;
    lapCount++;
    const li = document.createElement("li");
    li.innerHTML = `
      <span>Lap ${lapCount}</span>
      <span>${formatTime(elapsedTime)}</span>
    `;
    lapsList.prepend(li);
    playClickSound();
  });

  clearHistoryBtn.addEventListener("click", () => {
    localStorage.removeItem(HISTORY_KEY);
    historyList.innerHTML = "";
    playClickSound();
  });

  // initial history
  renderHistory(historyList);
});

// ===== TIMER FUNCTIONS =====
function startTimer(displayEl) {
  isRunning = true;
  startTime = Date.now() - elapsedTime; // continue from previous elapsed

  timerInterval = setInterval(() => {
    elapsedTime = Date.now() - startTime;
    displayEl.textContent = formatTime(elapsedTime);
    updateProgressCircle(elapsedTime);
  }, 100);
}

function pauseTimer() {
  isRunning = false;
  clearInterval(timerInterval);
}

function resetTimer(displayEl) {
  pauseTimer();
  elapsedTime = 0;
  startTime = 0;
  displayEl.textContent = "00:00:00";
  updateProgressCircle(0);
}

function formatTime(ms) {
  const totalSeconds = Math.floor(ms / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return (
    String(hours).padStart(2, "0") + ":" +
    String(minutes).padStart(2, "0") + ":" +
    String(seconds).padStart(2, "0")
  );
}

// ===== CIRCULAR PROGRESS =====
function updateProgressCircle(ms) {
  if (!progressCircle || !circleCircumference) return;
  const totalSeconds = Math.floor(ms / 1000);
  const secondInMinute = totalSeconds % 60;
  const percent = secondInMinute / 60;
  const offset = circleCircumference - percent * circleCircumference;
  progressCircle.style.strokeDashoffset = offset;
}

// ===== HISTORY =====
function saveHistoryRun(ms) {
  const history = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
  history.unshift({
    durationMs: ms,
    durationText: formatTime(ms),
    at: new Date().toLocaleString()
  });
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history.slice(0, 20)));
}

function renderHistory(historyListEl) {
  const history = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
  historyListEl.innerHTML = "";
  history.forEach(item => {
    const li = document.createElement("li");
    li.innerHTML = `
      <span>${item.durationText}</span>
      <span style="opacity:0.7; font-size:12px;">${item.at}</span>
    `;
    historyListEl.appendChild(li);
  });
}

// ===== SOUND ENGINE =====
function playBeep({
  frequency = 600,
  duration = 120,
  type = "sine",
  volume = 0.08
} = {}) {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    const audioCtx = new AudioContext();
    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();

    oscillator.type = type;
    oscillator.frequency.value = frequency;
    gainNode.gain.value = volume;

    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    oscillator.start();

    setTimeout(() => {
      oscillator.stop();
      audioCtx.close();
    }, duration);
  } catch (e) {
    // ignore if audio not supported
  }
}

function playStartSound() {
  playBeep({ frequency: 700, duration: 140, type: "square" });
}

function playPauseSound() {
  playBeep({ frequency: 480, duration: 120, type: "triangle" });
}

function playResetSound() {
  playBeep({ frequency: 360, duration: 160, type: "sine" });
}

function playClickSound() {
  playBeep({ frequency: 550, duration: 90, type: "square", volume: 0.06 });
}
