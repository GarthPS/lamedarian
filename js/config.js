"use strict";

const aiDifficulty = {
  training: { speed: 72, attackRate: 0.25, jumpRate: 0.1, distance: 100, damage: 10 },
  easy: { speed: 95, attackRate: 0.65, jumpRate: 0.3, distance: 92, damage: 14 },
  normal: { speed: 118, attackRate: 1.15, jumpRate: 0.7, distance: 82, damage: 18 },
  hard: { speed: 145, attackRate: 1.8, jumpRate: 1.1, distance: 78, damage: 21 },
  "very-hard": { speed: 170, attackRate: 2.4, jumpRate: 1.5, distance: 74, damage: 24 },
  expert: { speed: 195, attackRate: 3, jumpRate: 1.8, distance: 70, damage: 27 },
  master: { speed: 220, attackRate: 3.8, jumpRate: 2.3, distance: 66, damage: 30 },
  legendary: { speed: 250, attackRate: 5, jumpRate: 3, distance: 62, damage: 34 }
};
const playerDamage = 18;
const doubleTapWindow = 280;
const floor = 430;
const arena = { left: 80, right: 880 };
const rollDuration = 0.52;
const rollSpeed = 250;
const rollSpeedFinalMultiplier = 1.4;
const defenseWindowDuration = 0.22;
const impactRagdollStiffness = 55;
const impactRagdollDamping = 9;
const impactRagdollImpulse = 6;
const defeatFallDuration = 0.8;
const attackDuration = 0.42;
const attackCooldown = 0.78;
const swingWindupAngle = -2.2;
