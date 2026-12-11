"use strict";

function startAttack(f) {
  if (!f.cooldown && !f.stun && !f.parrying && !message && !paused) {
    f.attack = attackDuration;
    f.cooldown = attackCooldown;
    f.hitThisAttack = false;
  }
}

function segmentIntersectsRect(x1, y1, x2, y2, left, top, right, bottom) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  let entry = 0;
  let exit = 1;
  const clip = (direction, offset) => {
    if (direction === 0) return offset >= 0;
    const time = offset / direction;
    if (direction < 0) {
      if (time > exit) return false;
      entry = Math.max(entry, time);
    } else {
      if (time < entry) return false;
      exit = Math.min(exit, time);
    }
    return entry <= exit;
  };
  return clip(-dx, x1 - left) &&
    clip(dx, right - x1) &&
    clip(-dy, y1 - top) &&
    clip(dy, bottom - y1);
}

function getSwordAngle(f) {
  const restingAngle = -0.12;
  const finalAngle = 1.15;
  const ease = (value) => value * value * (3 - 2 * value);
  const easeOut = (value) => 1 - (1 - value) * (1 - value);
  if (f.parrying) return -0.85;
  if (f.attack > 0) {
    const progress = Math.max(0, Math.min(1, 1 - f.attack / attackDuration));
    const windup = Math.min(1, progress / 0.3);
    if (progress < 0.3) return restingAngle + (swingWindupAngle - restingAngle) * ease(windup);
    const swing = (progress - 0.3) / 0.7;
    return swingWindupAngle + (finalAngle - swingWindupAngle) * easeOut(swing);
  }
  const elapsed = attackCooldown - f.cooldown;
  if (f.cooldown > 0 && elapsed >= attackDuration) {
    const progress = Math.max(0, Math.min(1, (elapsed - attackDuration) / (attackCooldown - attackDuration)));
    return finalAngle + (restingAngle - finalAngle) * ease(progress);
  }
  return restingAngle;
}

function bladeHitsFighter(attacker, defender) {
  const angle = getSwordAngle(attacker);
  const handX = attacker.x + attacker.facing * 18;
  const handY = attacker.y - 61 + attacker.crouchPose * 16;
  const bladePoint = (length) => ({
    x: handX + attacker.facing * Math.cos(angle) * length,
    y: handY + Math.sin(angle) * length
  });
  const start = bladePoint(5);
  const end = bladePoint(69);
  const padding = 2;
  const headTop = defender.y - 95 + defender.crouchPose * 22;
  const torsoTop = defender.y - 75 + defender.crouchPose * 17;
  const torsoBottom = defender.y - 47 + defender.crouchPose * 12;

  return segmentIntersectsRect(
    start.x, start.y, end.x, end.y,
    defender.x - 12, headTop - padding, defender.x + 12, headTop + 19 + padding
  ) || segmentIntersectsRect(
    start.x, start.y, end.x, end.y,
    defender.x - 15, torsoTop - padding, defender.x + 15, torsoBottom + padding
  );
}

function resolveAttack(attacker, defender) {
  if (message) return;
  if (attacker.attack <= 0.18 && attacker.attack > 0 && !attacker.hitThisAttack) {
    const distance = (defender.x - attacker.x) * attacker.facing;
    const vertical = Math.abs(defender.y - attacker.y);
    if (canHit(distance, vertical, defender.dodging) && bladeHitsFighter(attacker, defender)) {
      attacker.hitThisAttack = true;
      if (defender.parrying) {
        attacker.attack = 0;
        attacker.stun = 0.48;
        attacker.vx = -attacker.facing * 100;
        applyImpactRagdoll(attacker, -attacker.facing, 0.8);
        defender.parryFlash = 0.22;
      } else {
        const damage = attacker.player ? playerDamage : aiDifficulty[difficulty].damage;
        defender.health = Math.max(0, defender.health - damage);
        defender.stun = 0.3;
        defender.vx = attacker.facing * 260;
        applyImpactRagdoll(defender, attacker.facing, 1);
        if (defender.health === 0) {
          defender.defeated = true;
          defender.fallDirection = -1;
          defender.rolling = false;
          defender.dashTime = 0;
          message = attacker.player ? "Victoire !" : "Défaite…";
          messageUntil = performance.now() + 2200;
          round += 1;
          nextRoundTimeout = window.setTimeout(() => {
            nextRoundTimeout = undefined;
            keyRestartPending = false;
            resetRound();
          }, 2200);
        }
      }
    }
  }
}
