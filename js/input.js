"use strict";

function bindInput() {
  window.addEventListener("keydown", (event) => {
    if (message) {
      event.preventDefault();
      if (!keyRestartPending) {
        clearTimeout(nextRoundTimeout);
        keyRestartPending = true;
        nextRoundTimeout = window.setTimeout(() => {
          nextRoundTimeout = undefined;
          keyRestartPending = false;
          resetRound();
        }, 500);
      }
      return;
    }
    if ((event.key === "Escape" || event.key.toLowerCase() === "p") && !event.repeat) {
      event.preventDefault();
      togglePause();
      return;
    }
    if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", " "].includes(event.key)) event.preventDefault();
    const key = event.key.toLowerCase();
    keys.add(key);
    if (key === "arrowleft" || key === "a") hero.lastMoveDirection = -1;
    if (key === "arrowright" || key === "d") hero.lastMoveDirection = 1;
    if (!event.repeat) {
      if (isBackwardDirectionKey(hero, key)) {
        hero.parryTime = defenseWindowDuration;
        hero.parryKey = key;
      }
      if (key === "arrowdown" || key === "s") {
        hero.dodgeTime = defenseWindowDuration;
        hero.dodgeKey = key;
      }
      if (key === "arrowleft" || key === "a") registerDirectionTap("left");
      if (key === "arrowright" || key === "d") registerDirectionTap("right");
      if (key === "arrowup" || key === "w" || key === "arrowdown" || key === "s") {
        applyDashModifier(hero);
      }
    }
    if (event.code === "Space" && !event.repeat) startAttack(hero);
  });
  window.addEventListener("keyup", (event) => keys.delete(event.key.toLowerCase()));
  difficultySelect.addEventListener("change", () => {
    difficulty = difficultySelect.value;
    updateDamageInfo();
  });
  pauseButton.addEventListener("click", togglePause);
  document.querySelector("#restart").addEventListener("click", () => {
    clearTimeout(nextRoundTimeout);
    nextRoundTimeout = undefined;
    keyRestartPending = false;
    round = 1;
    paused = false;
    pauseButton.textContent = "Pause";
    pauseButton.setAttribute("aria-pressed", "false");
    resetRound();
  });
}

function togglePause() {
  if (message) return;
  paused = !paused;
  keys.clear();
  lastDirectionTap.left = 0;
  lastDirectionTap.right = 0;
  pauseButton.textContent = paused ? "Reprendre" : "Pause";
  pauseButton.setAttribute("aria-pressed", String(paused));
}

function isBackwardDirectionKey(f, key) {
  return f.facing > 0
    ? key === "arrowleft" || key === "a"
    : key === "arrowright" || key === "d";
}

function registerDirectionTap(direction) {
  const now = performance.now();
  const previous = lastDirectionTap[direction];
  lastDirectionTap[direction] = now;
  if (previous && now - previous <= doubleTapWindow) {
    lastDirectionTap[direction] = 0;
    startDash(hero, direction === "left" ? -1 : 1);
  }
}
