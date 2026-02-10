function twoDigit(number) {
  return String(number).padStart(2, "0");
}


// Clock 
const clockElement = document.getElementById("clock");
const dateElement = document.getElementById("date");

function updateClock() {
  const now = new Date();
  const hours = twoDigit(now.getHours());
  const minutes = twoDigit(now.getMinutes());
  const seconds = twoDigit(now.getSeconds());

  const timeString = `${hours}:${minutes}:${seconds}`;
  clockElement.textContent = timeString;

  const options = { weekday: "long", year: "numeric", month: "long", day: "numeric" };
  dateElement.textContent = now.toLocaleDateString(undefined, options);
}

updateClock();
setInterval(updateClock, 1000);

// Countdown Timer
const minutesInput = document.getElementById("minutes-input");
const secondsInput = document.getElementById("seconds-input");
const timerDisplay = document.getElementById("timer-display");
const statusText = document.getElementById("timer-status");

const startBtn = document.getElementById("start-btn");
const pauseBtn = document.getElementById("pause-btn");
const resetBtn = document.getElementById("reset-btn");

const alarmSound = document.getElementById("alarm-sound");

let totalSeconds = 0;
let remainingSeconds = 0;
let timerInterval = null;
let isRunning = false;

function formatTime(totalSecs) {
  const mins = Math.floor(totalSecs / 60);
  const secs = totalSecs % 60;
  return `${twoDigit(mins)}:${twoDigit(secs)}`;
}

function updateTimerDisplay() {
  timerDisplay.textContent = formatTime(remainingSeconds);
}

function getTimeFromInputs(showAlerts = true) {
  const mins = parseInt(minutesInput.value, 10) || 0;
  const secs = parseInt(secondsInput.value, 10) || 0;

  if (secs > 59) {
    if (showAlerts) alert("Seconds cannot be more than 59.");
    return null;
  }

  const total = mins * 60 + secs;
  if (total === 0 && showAlerts) {
    alert("Please set a time greater than 0.");
    return null;
  }

  return total;
}

function setInitialTimeFromInputs() {
  const total = getTimeFromInputs(true);
  if (!total) return false;
  totalSeconds = total;
  remainingSeconds = totalSeconds;
  updateTimerDisplay();
  return true;
}

function startTimer() {
  if (isRunning) return;
  if (remainingSeconds === 0) {
    if (!setInitialTimeFromInputs()) return;
  }

  isRunning = true;
  statusText.textContent = "Timer is running...";
  startBtn.disabled = true;
  pauseBtn.disabled = false;
  resetBtn.disabled = false;
  minutesInput.disabled = true;
  secondsInput.disabled = true;

  if (alarmSound) {
    alarmSound.pause();
    alarmSound.currentTime = 0;
  }

  timerInterval = setInterval(() => {
    remainingSeconds--;
    updateTimerDisplay();

    if (remainingSeconds <= 0) {
      clearInterval(timerInterval);
      isRunning = false;
      remainingSeconds = 0;
      updateTimerDisplay();

      statusText.textContent = "Time is up!";
      startBtn.disabled = false;
      pauseBtn.disabled = true;
      resetBtn.disabled = false;
      minutesInput.disabled = false;
      secondsInput.disabled = false;

      timerDisplay.style.color = "#f97316";
      setTimeout(() => (timerDisplay.style.color = ""), 1000);

      if (alarmSound) {
        alarmSound.currentTime = 0;
        alarmSound.play().catch(() => {});
      }
    }
  }, 1000);
}

function pauseTimer() {
  if (!isRunning) return;
  clearInterval(timerInterval);
  isRunning = false;
  statusText.textContent = "Timer paused.";
  startBtn.disabled = false;
  pauseBtn.disabled = true;
}

function resetTimer() {
  clearInterval(timerInterval);
  isRunning = false;
  remainingSeconds = 0;
  updateTimerDisplay();
  statusText.textContent = "Timer reset.";

  startBtn.disabled = false;
  pauseBtn.disabled = true;
  resetBtn.disabled = true;
  minutesInput.disabled = false;
  secondsInput.disabled = false;

  if (alarmSound) {
    alarmSound.pause();
    alarmSound.currentTime = 0;
  }
}

//Event Listeners
startBtn.addEventListener("click", startTimer);
pauseBtn.addEventListener("click", pauseTimer);
resetBtn.addEventListener("click", resetTimer);

// Initialize Timer 
(function initTimer() {
  remainingSeconds = getTimeFromInputs(false) || 0;
  updateTimerDisplay();
})();