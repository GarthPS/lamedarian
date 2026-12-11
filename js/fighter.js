"use strict";

function applyImpactRagdoll(f, direction, strength) {
  const localDirection = direction * f.facing;
  f.impactAngularVelocity = Math.max(-10, Math.min(10,
    f.impactAngularVelocity - localDirection * impactRagdollImpulse * strength));
}

function canStartDodge(f) {
  return f.dashCooldown <= 0 && !f.stun && !message && !paused;
}

function startDash(f, direction) {
  if (!canStartDodge(f)) return;
  f.dashDirection = direction;
  f.dashBackward = direction !== f.facing;
  f.lastMoveDirection = direction;
  f.vx = direction * 440;
  f.dashCooldown = 0.9;
  f.dashTime = 0.2;
  f.dashComboTime = 0.38;
  f.rolling = false;
  applyDashModifier(f);
}

function startRoll(f) {
  f.dashDirection = f.dashBackward
    ? -f.facing
    : Math.sign(f.vx) || f.lastMoveDirection || f.facing;
  f.dashCooldown = Math.max(f.dashCooldown, 0.9);
  f.dashTime = rollDuration;
  f.rollDuration = rollDuration;
  f.dashComboTime = 0;
  f.rolling = true;
  f.vx = f.dashDirection * rollSpeed;
}

function applyDashModifier(f) {
  if (!f.player || f.dashComboTime <= 0 || f.dashTime <= 0 || f.stun || message || paused) return;
  const up = keys.has("arrowup") || keys.has("w");
  const down = keys.has("arrowdown") || keys.has("s");
  if (down) {
    startRoll(f);
  } else if (up && f.grounded) {
    f.dashTime = 0.22;
    f.dashComboTime = 0;
    f.rolling = false;
    f.vy = -480;
    f.grounded = false;
  }
}

function getRollSpeed(f) {
  const progress = Math.max(0, Math.min(1, 1 - f.dashTime / f.rollDuration));
  const acceleration = Math.max(0, Math.min(1, (progress - 0.5) / 0.5));
  return rollSpeed * (1 + (rollSpeedFinalMultiplier - 1) * acceleration);
}

function moveFighterHorizontally(f, dt) {
  let nextX = f.x + f.vx * dt;
  if (!f.rolling) {
    f.x = integratePosition(f.x, f.vx, dt, arena.left, arena.right);
    return;
  }
  while (nextX < arena.left || nextX > arena.right) {
    if (nextX < arena.left) {
      nextX = arena.left + (arena.left - nextX);
      f.dashDirection = 1;
    } else {
      nextX = arena.right - (nextX - arena.right);
      f.dashDirection = -1;
    }
  }
  f.x = nextX;
  f.vx = f.dashDirection * Math.abs(f.vx);
}

function updateFighter(f, dt) {
  f.cooldown = Math.max(0, f.cooldown - dt);
  f.attack = Math.max(0, f.attack - dt);
  f.stun = Math.max(0, f.stun - dt);
  f.dodgeTime = Math.max(0, f.dodgeTime - dt);
  f.parryTime = Math.max(0, f.parryTime - dt);
  f.parryFlash = Math.max(0, f.parryFlash - dt);
  f.parrying = f.player && f.parryTime > 0 && keys.has(f.parryKey) && !f.stun;
  f.dashCooldown = Math.max(0, f.dashCooldown - dt);
  f.dashTime = Math.max(0, f.dashTime - dt);
  f.dashComboTime = Math.max(0, f.dashComboTime - dt);
  if (f.dashTime === 0) f.rolling = false;
  f.dodging = f.player && (f.rolling || (f.dodgeTime > 0 && keys.has(f.dodgeKey)));
  f.crouching = f.player && (keys.has("arrowdown") || keys.has("s") || f.rolling);
  f.crouchPose += ((f.crouching ? 1 : 0) - f.crouchPose) * Math.min(1, dt * 12);
  if (f.dashTime > 0) f.vx = f.dashDirection * (f.rolling ? getRollSpeed(f) : 440);
  else if (f.stun) f.vx *= 0.88;
  else if (f.player) {
    const left = keys.has("arrowleft") || keys.has("a");
    const right = keys.has("arrowright") || keys.has("d");
    f.vx = (right - left) * 230;
    if ((keys.has("arrowup") || keys.has("w")) && f.grounded && !f.crouching) {
      f.vy = -480;
      f.grounded = false;
    }
  } else {
    updateAiFighter(f, dt);
  }
  moveFighterHorizontally(f, dt);
  if (!f.grounded) {
    f.vy += 1200 * dt;
    f.y += f.vy * dt;
    if (f.y >= floor) {
      f.y = floor;
      f.vy = 0;
      f.grounded = true;
    }
  }
  if (!f.rolling) {
    if (!f.grounded) f.legPhase += dt * 8;
    else if (Math.abs(f.vx) > 5) {
      f.legPhase += dt * (7 + Math.min(Math.abs(f.vx), 250) * 0.012) * Math.sign(f.vx * f.facing);
    }
  }
  f.impactAngularVelocity += (-f.impactAngle * impactRagdollStiffness
    - f.impactAngularVelocity * impactRagdollDamping) * dt;
  f.impactAngle = Math.max(-0.65, Math.min(0.65, f.impactAngle + f.impactAngularVelocity * dt));
}

function updateDefeatAnimation(f, dt) {
  f.fallTime = Math.min(defeatFallDuration, f.fallTime + dt);
}
