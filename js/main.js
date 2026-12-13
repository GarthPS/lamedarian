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
let gameStarted = false;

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

function startGame() {
  if (gameStarted) return;
  gameStarted = true;
  engineStatus.textContent = "Moteur JavaScript actif";
  if (window.matchMedia("(pointer: coarse)").matches) {
    if (typeof document.documentElement.requestFullscreen !== "function") {
      engineStatus.textContent = "Plein écran non pris en charge";
    } else {
      try {
        document.documentElement.requestFullscreen().catch((error) => {
          engineStatus.textContent = "Plein écran indisponible";
          console.warn("Le mode plein écran n'a pas pu être activé.", error);
        });
      } catch (error) {
        engineStatus.textContent = "Plein écran indisponible";
        console.warn("Le mode plein écran n'a pas pu être activé.", error);
      }
    }
  }
  startOverlay.hidden = true;
  gameContent.inert = false;
  difficulty = difficultySelect.value;
  resetRound();
  updateDamageInfo();
  bindInput();
  requestAnimationFrame(frame);
}

startButton.addEventListener("click", startGame);
