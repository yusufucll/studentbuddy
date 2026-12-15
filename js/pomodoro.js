/**
 * Pomodoro Timer Module (User Story 4)
 * Simple 25 min focus / 5 min break timer with audio notification.
 */

document.addEventListener("DOMContentLoaded", () => {
  const display = document.getElementById("pomodoro-display");
  const statusText = document.getElementById("pomodoro-status");
  const modeButtons = document.querySelectorAll("[data-pomo-mode]");
  const btnStart = document.getElementById("btn-pomo-start");
  const btnPause = document.getElementById("btn-pomo-pause");
  const btnReset = document.getElementById("btn-pomo-reset");

  let currentMode = "focus";
  let secondsLeft = 25 * 60;
  let timerId = null;

  // Formats seconds as MM:SS
  function formatTime(totalSeconds) {
    const mins = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
    const secs = String(totalSeconds % 60).padStart(2, "0");
    return `${mins}:${secs}`;
  }

  // Updates timer display
  function updateDisplay() {
    display.textContent = formatTime(secondsLeft);
  }

  // Plays a short chime when a session ends
  function playChime() {
    try {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(587.33, audioCtx.currentTime);
      gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.8);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.8);
    } catch (error) {
      // Ignore audio errors if blocked by browser
    }
  }

  // Stops the running interval
  function stopTimer() {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
    btnStart.style.display = "inline-flex";
    btnPause.style.display = "none";
  }

  // Starts the countdown
  function startTimer() {
    if (timerId) return;
    if (secondsLeft <= 0) {
      secondsLeft = currentMode === "focus" ? 25 * 60 : 5 * 60;
      updateDisplay();
    }

    btnStart.style.display = "none";
    btnPause.style.display = "inline-flex";
    statusText.textContent = currentMode === "focus" ? "Bezig met focussen..." : "Even pauze nemen...";

    timerId = setInterval(() => {
      secondsLeft--;
      updateDisplay();

      if (secondsLeft <= 0) {
        stopTimer();
        playChime();
        statusText.textContent =
          currentMode === "focus"
            ? "Focus klaar! Neem nu 5 minuten pauze."
            : "Pauze voorbij! Klaar voor een nieuwe sessie.";
      }
    }, 1000);
  }

  // Pauses without resetting
  function pauseTimer() {
    stopTimer();
    btnStart.textContent = "Hervat";
    statusText.textContent = "Timer gepauzeerd.";
  }

  // Resets timer to current mode duration
  function resetTimer() {
    stopTimer();
    secondsLeft = currentMode === "focus" ? 25 * 60 : 5 * 60;
    btnStart.textContent = "Start";
    statusText.textContent = "Klaar om te starten.";
    updateDisplay();
  }

  // Handle mode switching (Focus / Break)
  modeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      modeButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentMode = btn.getAttribute("data-pomo-mode");
      resetTimer();
    });
  });

  btnStart.addEventListener("click", startTimer);
  btnPause.addEventListener("click", pauseTimer);
  btnReset.addEventListener("click", resetTimer);

  updateDisplay();
});
