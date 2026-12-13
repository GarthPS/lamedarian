"use strict";

const canvas = document.querySelector("#game");
const ctx = canvas.getContext("2d");
const roundLabel = document.querySelector("#round");
const engineStatus = document.querySelector("#engine-status");
const difficultySelect = document.querySelector("#difficulty");
const damageInfo = document.querySelector("#damage-info");
const pauseButton = document.querySelector("#pause");
const gameContent = document.querySelector("main");
const startOverlay = document.querySelector("#start-overlay");
const startButton = document.querySelector("#start-game");
const touchDeviceQuery = window.matchMedia("(pointer: coarse)");
const mobileLandscapeQuery = window.matchMedia("(max-width: 760px) and (orientation: landscape) and (pointer: coarse)");
let gameStarted = false;
let fullscreenNeedsGesture = false;

function frame(time) {
  const dt = Math.min((time - lastTime) / 1000 || 0, 0.033);
  lastTime = time;
  if (message && !paused) {
    if (hero.defeated) updateDefeatAnimation(hero, dt);
    if (rival.defeated) updateDefeatAnimation(rival, dt);
  } else if (!paused) {
    updateFighter(hero, dt);
    updateFighter(rival, dt);
    hero.facing = hero.x < rival.x ? 1 : -1;
    resolveAttack(hero, rival);
    resolveAttack(rival, hero);
  }
  draw();
    requestAnimationFrame(frame);
}

function requestGameFullscreen(landscapeOnly = true) {
  if (
    !gameStarted ||
    !touchDeviceQuery.matches ||
    (landscapeOnly && !mobileLandscapeQuery.matches) ||
    document.fullscreenElement
  ) return;
  const requestFullscreen = document.documentElement.requestFullscreen;
  if (typeof requestFullscreen !== "function") {
    fullscreenNeedsGesture = false;
    engineStatus.textContent = "Plein écran non pris en charge";
    return;
  }

  try {
    requestFullscreen.call(document.documentElement).then(() => {
      fullscreenNeedsGesture = false;
      engineStatus.textContent = "Moteur JavaScript actif";
    }).catch((error) => {
      fullscreenNeedsGesture = true;
      engineStatus.textContent = "Touchez une commande pour réactiver le plein écran";
      console.warn("Le mode plein écran n'a pas pu être activé.", error);
    });
  } catch (error) {
    fullscreenNeedsGesture = true;
    engineStatus.textContent = "Touchez une commande pour réactiver le plein écran";
    console.warn("Le mode plein écran n'a pas pu être activé.", error);
  }
}

function startGame() {
  if (gameStarted) return;
  gameStarted = true;
  engineStatus.textContent = "Moteur JavaScript actif";
  startOverlay.hidden = true;
  gameContent.inert = false;
  difficulty = difficultySelect.value;
  resetRound();
  updateDamageInfo();
  bindInput();
  requestGameFullscreen(false);
  requestAnimationFrame(frame);
}

mobileLandscapeQuery.addEventListener("change", (event) => {
  if (event.matches) requestGameFullscreen();
});

startButton.addEventListener("click", startGame);
