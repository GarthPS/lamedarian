"use strict";

function integratePosition(x, velocity, dt, minimum, maximum) {
  return Math.max(minimum, Math.min(maximum, x + velocity * dt));
}

function canHit(distance, dodging) {
  return distance > 16 && distance < 112 && !dodging;
}
