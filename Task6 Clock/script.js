// Select elements
const clockTime = document.getElementById("clock-time");
const startClockBtn = document.getElementById("start-clock");
const stopClockBtn = document.getElementById("stop-clock");
const toggleFormatBtn = document.getElementById("toggle-format");

const minutesInput = document.getElementById("minutes");
const secondsInput = document.getElementById("seconds");
const timerDisplay = document.getElementById("timer-display");
const startTimerBtn = document.getElementById("start-timer");
const stopTimerBtn = document.getElementById("stop-timer");
const resetTimerBtn = document.getElementById("reset-timer");
const beep = document.getElementById("beep");

// CLOCK
let clockInterval = null;
let is24Hour = true;

function updateClock() {
  const now = new Date();
  let hours = now.getHours();
  let ampm = "";
  if (!is24Hour) {
    ampm = hours >= 12 ? " PM" : " AM";
    hours = hours % 12 || 12;
  }
  const minutes = String(now.getMinutes()).padStart(2, "0");
  const seconds = String(now.getSeconds()).padStart(2, "0");
  clockTime.textContent = `${String(hours).padStart(2, "0")}:${minutes}:${seconds}${ampm}`;
}

startClockBtn.addEventListener("click", () => {
  if (!clockInterval) {
    updateClock();
    clockInterval = setInterval(updateClock, 1000);
  }
});

stopClockBtn.addEventListener("click", () => {
  clearInterval(clockInterval);
  clockInterval = null;
});

toggleFormatBtn.addEventListener("click", () => {
  is24Hour = !is24Hour;
  toggleFormatBtn.textContent = is24Hour ? "Switch to 12h" : "Switch to 24h";
  toggleFormatBtn.setAttribute("aria-pressed", !is24Hour);
  updateClock();
});

// TIMER
let timerInterval = null;
let remainingSeconds = 0;

function updateTimerDisplay() {
  const mins = Math.floor(remainingSeconds / 60);
  const secs = remainingSeconds % 60;
  timerDisplay.textContent = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function startTimer() {
  if (timerInterval) return; // prevent double start
  // Get values only when starting fresh
  if (remainingSeconds === 0) {
    const inputMinutes = parseInt(minutesInput.value, 10) || 0;
    const inputSeconds = parseInt(secondsInput.value, 10) || 0;
    remainingSeconds = inputMinutes * 60 + inputSeconds;
  }

  if (remainingSeconds <= 0) return;

  updateTimerDisplay();
  timerInterval = setInterval(() => {
    remainingSeconds--;
    updateTimerDisplay();
    if (remainingSeconds <= 0) {
      clearInterval(timerInterval);
      timerInterval = null;
      beep.play();
    }
  }, 1000);
}

function stopTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
}

function resetTimer() {
  stopTimer();
  const inputMinutes = parseInt(minutesInput.value, 10) || 0;
  const inputSeconds = parseInt(secondsInput.value, 10) || 0;
  remainingSeconds = inputMinutes * 60 + inputSeconds;
  updateTimerDisplay();
}

// Button events
startTimerBtn.addEventListener("click", startTimer);
stopTimerBtn.addEventListener("click", stopTimer);
resetTimerBtn.addEventListener("click", resetTimer);

// Initialize display
updateTimerDisplay();
updateClock();
