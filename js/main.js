"use strict";

const canvas = document.querySelector("#game");
const ctx = canvas.getContext("2d");
const roundLabel = document.querySelector("#round");
const engineStatus = document.querySelector("#engine-status");
const difficultySelect = document.querySelector("#difficulty");
const damageInfo = document.querySelector("#damage-info");
const pauseButton = document.querySelector("#pause");

function frame(time) {
  const dt = Math.min((time - lastTime) / 1000 || 0, 0.033);
  lastTime = time;
  if (!message && !paused) {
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
  difficulty = difficultySelect.value;
  resetRound();
  updateDamageInfo();
  bindInput();
  loadWasm().then(({ integrate_position, can_hit }) => {
    wasm = { integrate_position, can_hit };
    engineStatus.textContent = "Moteur WebAssembly actif";
    requestAnimationFrame(frame);
  }, (error) => {
    engineStatus.textContent = "Erreur de chargement WebAssembly";
    console.error("Impossible de charger le moteur WebAssembly.", error);
  });
}

startGame();
