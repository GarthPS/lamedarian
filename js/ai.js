"use strict";

function updateAiFighter(f, dt) {
    const settings = aiDifficulty[difficulty];
    const distance = hero.x - f.x;
    f.facing = distance < 0 ? -1 : 1;
    if (Math.abs(distance) > settings.distance) f.vx = Math.sign(distance) * settings.speed;
    else f.vx = 0;
    if (f.vx !== 0) f.lastMoveDirection = Math.sign(f.vx);
    if (Math.abs(distance) < 128 && f.cooldown <= 0 && Math.random() < dt * settings.attackRate) startAttack(f);
    if (Math.abs(distance) < 128 && f.attack <= 0 && f.dashCooldown <= 0 && Math.random() < dt * 0.35) startRoll(f);
    if (Math.abs(distance) < 135 && hero.y < floor - 20 && f.grounded && Math.random() < dt * settings.jumpRate) {
      f.vy = -440;
      f.grounded = false;
    }
}
