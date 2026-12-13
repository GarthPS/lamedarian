"use strict";

const keyboardKeys = new Set();
const touchPointers = new Map();
const touchKeyCounts = new Map();
const touchControls = document.querySelector("#touch-controls");

function bindInput() {
  window.addEventListener("keydown", (event) => {
    if (message) {
      event.preventDefault();
      resetRound();
      return;
    }
    if ((event.key === "Escape" || event.key.toLowerCase() === "p") && !event.repeat) {
      event.preventDefault();
      togglePause();
      return;
    }
    if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", " "].includes(event.key)) event.preventDefault();
    const key = event.key.toLowerCase();
    keyboardKeys.add(key);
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
  window.addEventListener("keyup", (event) => releaseKeyboardKey(event.key.toLowerCase()));
  touchControls.addEventListener("pointerdown", handleTouchPointerDown);
  touchControls.addEventListener("pointerup", releaseTouchPointer);
  touchControls.addEventListener("pointercancel", releaseTouchPointer);
  touchControls.addEventListener("lostpointercapture", releaseTouchPointer);
  window.addEventListener("blur", releaseAllTouchControls);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) releaseAllTouchControls();
  });
  difficultySelect.addEventListener("change", () => {
    difficulty = difficultySelect.value;
    updateDamageInfo();
  });
  pauseButton.addEventListener("click", togglePause);
  document.querySelector("#restart").addEventListener("click", () => {
    round = 1;
    paused = false;
    pauseButton.textContent = "Pause";
    pauseButton.setAttribute("aria-pressed", "false");
    resetRound();
  });
}

function handleTouchPointerDown(event) {
  const button = event.target.closest("[data-touch-action]");
  if (!button || touchPointers.has(event.pointerId)) return;
  event.preventDefault();
  if (message) {
    resetRound();
    return;
  }
  if (paused) return;
  if (fullscreenNeedsGesture) requestGameFullscreen();

  const action = button.dataset.touchAction;
  let key = "";
  if (action === "left" || action === "right") {
    key = action === "left" ? "arrowleft" : "arrowright";
    hero.lastMoveDirection = action === "left" ? -1 : 1;
    registerDirectionTap(action);
  } else if (action === "jump") {
    key = "arrowup";
  } else if (action === "crouch") {
    key = "arrowdown";
    hero.dodgeTime = defenseWindowDuration;
    hero.dodgeKey = key;
  } else if (action === "parry") {
    key = hero.facing > 0 ? "arrowleft" : "arrowright";
    hero.parryTime = defenseWindowDuration;
    hero.parryKey = key;
  } else if (action === "attack") {
    startAttack(hero);
  } else if (action === "dash") {
    startDash(hero, hero.lastMoveDirection || hero.facing);
  }

  touchPointers.set(event.pointerId, key);
  if (key) {
    pressTouchKey(key);
    if (action === "jump" || action === "crouch") applyDashModifier(hero);
  }
  button.setPointerCapture(event.pointerId);
  button.classList.add("is-pressed");
}

function releaseTouchPointer(event) {
  if (!touchPointers.has(event.pointerId)) return;
  const key = touchPointers.get(event.pointerId);
  touchPointers.delete(event.pointerId);
  if (key) releaseTouchKey(key);
  const button = event.target.closest("[data-touch-action]");
  if (button) button.classList.remove("is-pressed");
}

function pressTouchKey(key) {
  touchKeyCounts.set(key, (touchKeyCounts.get(key) || 0) + 1);
  keys.add(key);
}

function releaseTouchKey(key) {
  const count = (touchKeyCounts.get(key) || 1) - 1;
  if (count > 0) touchKeyCounts.set(key, count);
  else {
    touchKeyCounts.delete(key);
    if (!keyboardKeys.has(key)) keys.delete(key);
  }
}

function releaseKeyboardKey(key) {
  keyboardKeys.delete(key);
  if (!touchKeyCounts.has(key)) keys.delete(key);
}

function releaseAllTouchControls() {
  for (const key of touchPointers.values()) {
    if (key) releaseTouchKey(key);
  }
  touchPointers.clear();
  touchKeyCounts.clear();
  for (const button of touchControls.querySelectorAll(".is-pressed")) {
    button.classList.remove("is-pressed");
  }
}

function togglePause() {
  if (message) return;
  paused = !paused;
  releaseAllTouchControls();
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
