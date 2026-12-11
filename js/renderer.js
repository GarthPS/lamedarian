"use strict";

function drawBackground() {
  const sky = ctx.createLinearGradient(0, 0, 0, floor);
  sky.addColorStop(0, "#27283a");
  sky.addColorStop(1, "#76513e");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#d9a76b";
  ctx.beginPath();
  ctx.arc(480, 145, 52, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#29232a";
  ctx.beginPath();
  ctx.moveTo(0, 320); ctx.lineTo(130, 210); ctx.lineTo(250, 320);
  ctx.lineTo(390, 205); ctx.lineTo(520, 320); ctx.lineTo(680, 225);
  ctx.lineTo(820, 320); ctx.lineTo(960, 205); ctx.lineTo(960, floor); ctx.lineTo(0, floor);
  ctx.fill();
  for (let x = 25; x < 960; x += 95) {
    ctx.fillStyle = "#46343a";
    ctx.fillRect(x, 300 + Math.sin(x) * 12, 42, 130);
    ctx.fillStyle = "#6b4c42";
    ctx.fillRect(x + 5, 308 + Math.sin(x) * 12, 32, 112);
    ctx.fillStyle = "#b17c54";
    ctx.fillRect(x + 9, 315 + Math.sin(x) * 12, 4, 97);
  }
  ctx.fillStyle = "#35241f";
  ctx.fillRect(0, floor, canvas.width, 110);
  ctx.fillStyle = "#65432d";
  for (let x = 0; x < canvas.width; x += 48) {
    ctx.fillRect(x, floor + 12, 34, 3);
    ctx.fillRect(x + 18, floor + 35, 25, 2);
  }
  ctx.fillStyle = "#9c6c45";
  ctx.fillRect(0, floor, canvas.width, 5);
}

function drawFighter(f) {
  const fallProgress = f.defeated ? Math.min(1, f.fallTime / defeatFallDuration) : 0;
  const dropProgress = Math.min(1, fallProgress / 0.55);
  const dropEase = dropProgress * dropProgress * (3 - 2 * dropProgress);
  const fallProgressAfterDrop = Math.max(0, Math.min(1, (fallProgress - 0.3) / 0.7));
  const fallEase = fallProgressAfterDrop * fallProgressAfterDrop * (3 - 2 * fallProgressAfterDrop);
  const crouch = Math.min(1, f.crouchPose + dropEase * 0.7);
  const bob = !f.defeated && f.grounded && !f.rolling
    ? Math.sin(performance.now() / 260 + (f.player ? 0 : Math.PI)) * 2
    : 0;
  const headTop = -95 + crouch * 22;
  const torsoTop = -75 + crouch * 17;
  const torsoBottom = -47 + crouch * 12;
  const impactLegFlail = Math.max(-8, Math.min(8, f.impactAngularVelocity * 1.1));
  const legStride = Math.sin(f.legPhase) * (!f.grounded ? 5 : Math.abs(f.vx) > 5 ? 10 : 0) + impactLegFlail;
  const legTuck = (!f.grounded ? 7 : 0) + Math.abs(f.impactAngle) * 8;
  const fallAngle = f.fallDirection * 1.45 * fallEase;
  const footX = Math.max(
    Math.abs(-18 - crouch * 5 + legStride * 1.5),
    Math.abs(18 + crouch * 5 - legStride * 1.5)
  );
  const footY = -12 - legTuck * 1.5 + 6;
  const fallBottom = -40 + footX * Math.abs(Math.sin(fallAngle)) + (footY + 40) * Math.cos(fallAngle);
  ctx.save();
  const y = f.defeated
    ? f.y + dropEase * (floor - fallBottom - f.y)
    : f.y + bob;
  ctx.translate(f.x, y);
  ctx.scale(f.facing, 1);
  ctx.fillStyle = f.defeated
    ? `rgba(23, 20, 26, ${0.9 - fallEase * 0.15})`
    : "#17141a";
  ctx.beginPath();
  ctx.ellipse(0, f.defeated ? floor - y + 2 : 2, 35 + fallEase * 25, 9 - fallEase * 3, 0, 0, Math.PI * 2);
  ctx.fill();
  if (f.defeated) {
    ctx.translate(0, -40);
    ctx.rotate(fallAngle);
    ctx.translate(0, 40);
  }
  if (f.rolling) {
    const progress = 1 - f.dashTime / f.rollDuration;
    ctx.translate(0, -32);
    ctx.rotate(progress * Math.PI * 2 * f.dashDirection * f.facing);
    ctx.strokeStyle = "#211a1b";
    ctx.lineWidth = 8;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-12, 4); ctx.lineTo(-24, 14); ctx.lineTo(-13, 17);
    ctx.moveTo(0, 4); ctx.lineTo(11, 14); ctx.lineTo(21, 11);
    ctx.stroke();
    ctx.fillStyle = f.color;
    ctx.fillRect(-18, -10, 31, 20);
    ctx.fillStyle = f.accent;
    ctx.fillRect(8, -12, 17, 16);
    ctx.fillStyle = "#211a1b";
    ctx.fillRect(7, -15, 20, 4);
    ctx.fillStyle = "#edd2a1";
    ctx.fillRect(19, -7, 3, 3);
    ctx.strokeStyle = f.color;
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(-2, -4); ctx.lineTo(17, 1);
    ctx.stroke();
    ctx.strokeStyle = "#dedbd1";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(18, 1); ctx.lineTo(34, 4);
    ctx.stroke();
    ctx.restore();
    return;
  }
  ctx.strokeStyle = "#211a1b";
  ctx.lineWidth = 12;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-8, -49 + crouch * 8);
  ctx.lineTo(-16 - crouch * 5 + legStride, -27 + crouch * 8 - legTuck);
  ctx.lineTo(-18 - crouch * 5 + legStride * 1.5, -12 - legTuck * 1.5);
  ctx.moveTo(8, -49 + crouch * 8);
  ctx.lineTo(16 + crouch * 5 - legStride, -27 + crouch * 8 - legTuck);
  ctx.lineTo(18 + crouch * 5 - legStride * 1.5, -12 - legTuck * 1.5);
  ctx.stroke();
  ctx.save();
  ctx.translate(0, -50);
  ctx.rotate(f.impactAngle);
  ctx.translate(0, 50);
  ctx.strokeStyle = f.color;
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.moveTo(0, -84 + crouch * 15);
  ctx.lineTo(0, -51 + crouch * 12);
  ctx.stroke();
  ctx.fillStyle = f.accent;
  ctx.fillRect(-10, headTop, 20, 19);
  ctx.fillStyle = f.color;
  ctx.fillRect(-13, torsoTop, 26, torsoBottom - torsoTop);
  ctx.fillStyle = "#211a1b";
  ctx.fillRect(-14, torsoTop - 4, 28, 5);
  ctx.fillStyle = "#edd2a1";
  ctx.fillRect(4, headTop + 6, 3, 3);
  ctx.strokeStyle = f.color;
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(1, -69 + crouch * 13);
  ctx.lineTo(19, -60 + crouch * 16);
  ctx.stroke();
  const swinging = !f.defeated && f.attack > 0;
  const swordAngle = getSwordAngle(f);
  if (swinging && 1 - f.attack / attackDuration >= 0.3) {
    const progress = 1 - f.attack / attackDuration;
    ctx.save();
    ctx.translate(18, -61 + crouch * 16);
    ctx.strokeStyle = `rgba(255, 226, 166, ${0.7 * (1 - progress)})`;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(0, 0, 60, swingWindupAngle, Math.max(swingWindupAngle, swordAngle));
    ctx.stroke();
    ctx.restore();
  }
  if (!f.defeated) {
    ctx.save();
    ctx.translate(18, -61 + crouch * 16);
    ctx.rotate(swordAngle);
    ctx.fillStyle = "#d4b26d";
    ctx.fillRect(-2, -2, 8, 4);
    ctx.fillStyle = "#dedbd1";
    ctx.fillRect(5, -2, swinging ? 64 : 48, 4);
    ctx.fillStyle = "#fff1ce";
    ctx.fillRect(9, -1, swinging ? 48 : 35, 1);
    ctx.restore();
  }
  ctx.restore();
  ctx.restore();
}

function drawHealth(x, y, width, health, color, flip) {
  ctx.fillStyle = "#17141a";
  ctx.fillRect(x - 2, y - 2, width + 4, 20);
  ctx.fillStyle = "#542b2b";
  ctx.fillRect(x, y, width, 16);
  ctx.fillStyle = color;
  const amount = width * health / 100;
  ctx.fillRect(flip ? x + width - amount : x, y, amount, 16);
  ctx.strokeStyle = "#e3c18a";
  ctx.lineWidth = 1;
  ctx.strokeRect(x - 1, y - 1, width + 2, 18);
}

function draw() {
  drawBackground();
  drawHealth(54, 38, 330, hero.health, "#73b8a5", false);
  drawHealth(576, 38, 330, rival.health, "#d46e51", true);
  ctx.fillStyle = "#f4e3c4";
  ctx.font = "bold 15px Trebuchet MS, sans-serif";
  ctx.fillText("VOUS", 56, 29);
  ctx.textAlign = "right";
  ctx.fillText("LE CHAMPION", 904, 29);
  ctx.textAlign = "left";
  drawFighter(hero);
  drawFighter(rival);
  const defeatFallFinished = (hero.defeated && hero.fallTime >= defeatFallDuration) ||
    (rival.defeated && rival.fallTime >= defeatFallDuration);
  if (message && defeatFallFinished && performance.now() < messageUntil) {
    ctx.fillStyle = "#160f12cc";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#f5ca78";
    ctx.textAlign = "center";
    ctx.font = "bold 48px Trebuchet MS, sans-serif";
    ctx.fillText(message, canvas.width / 2, canvas.height / 2);
    ctx.font = "18px Trebuchet MS, sans-serif";
    ctx.fillStyle = "#f5e9d0";
    ctx.fillText("Le prochain duel commence…", canvas.width / 2, canvas.height / 2 + 38);
    ctx.textAlign = "left";
  }
  if (paused) {
    ctx.fillStyle = "#160f12cc";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#f5ca78";
    ctx.textAlign = "center";
    ctx.font = "bold 48px Trebuchet MS, sans-serif";
    ctx.fillText("PAUSE", canvas.width / 2, canvas.height / 2);
    ctx.font = "18px Trebuchet MS, sans-serif";
    ctx.fillStyle = "#f5e9d0";
    ctx.fillText("P ou Échap pour reprendre", canvas.width / 2, canvas.height / 2 + 38);
    ctx.textAlign = "left";
  }
}
