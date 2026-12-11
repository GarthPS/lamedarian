"use strict";

const keys = new Set();
const lastDirectionTap = { left: 0, right: 0 };
let difficulty;
let round = 1;
let message = "";
let paused = false;
let messageUntil = 0;
let nextRoundTimeout;
let keyRestartPending = false;
let lastTime = 0;
let hero;
let rival;

function fighter(x, color, accent, facing, player) {
  return {
    x, y: floor, vx: 0, vy: 0, color, accent, facing, player,
    legPhase: 0,
    impactAngle: 0, impactAngularVelocity: 0,
    fallTime: 0, fallDirection: 1, defeated: false,
    lastMoveDirection: facing,
    health: 100, grounded: true, crouching: false, crouchPose: 0,
    dodging: false, dodgeTime: 0, dodgeKey: "",
    attack: 0, cooldown: 0, hitThisAttack: false, stun: 0,
    parrying: false, parryTime: 0, parryKey: "", parryFlash: 0,
    dashTime: 0, dashCooldown: 0, dashComboTime: 0, dashDirection: facing, dashBackward: false,
    rolling: false, rollDuration: 0
  };
}
function resetRound() {
  keys.clear();
  lastDirectionTap.left = 0;
  lastDirectionTap.right = 0;
  hero = fighter(300, "#2c6e73", "#9ed0c3", 1, true);
  rival = fighter(660, "#9b493c", "#e7ae76", -1, false);
  message = "";
  roundLabel.textContent = `Manche ${round}`;
}
function updateDamageInfo() {
  damageInfo.textContent = `Dégâts par coup — vous : ${playerDamage} PV · adversaire : ${aiDifficulty[difficulty].damage} PV`;
}
