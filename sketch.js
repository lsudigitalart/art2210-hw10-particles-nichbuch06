let particles = [];
const PARTICLE_COUNT = 900; 

function setup() {
  createCanvas(windowWidth, windowHeight);
  noStroke();
  initParticles();
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  initParticles();
}

function initParticles() {
  particles = [];
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    particles.push({
      x: random(width),
      y: random(height),
      size: random(2, 8),
      t: random(1000),
      a: random(120, 230)
    });
  }
}

function draw() {
  drawGradient();
  drawSkyDecor();

  blendMode(ADD);
  for (let p of particles) {
    let nx = noise(p.x * 0.002, p.t + frameCount * 0.001);
    let ny = noise(p.y * 0.002, p.t + frameCount * 0.001 + 10);
    let vx = map(nx, 0, 1, -0.3, 0.3);
    let vy = map(ny, 0, 1, -0.5, -0.05);

    p.x += vx;
    p.y += vy;
    p.t += 0.002;

    let alpha = p.a * map(noise(p.t * 1.1), 0, 1, 0.6, 1);
    fill(255, 200, 80, alpha);
    ellipse(p.x, p.y, p.size, p.size * 0.8);

    if (p.y < -20 || p.x < -40 || p.x > width + 40) {
      p.x = random(width);
      p.y = height + random(5, 60);
      p.t = random(1000);
    }
  }
  blendMode(BLEND);
  drawLogs();
}

function drawSkyDecor() {
  noStroke();
  fill(255, 240, 200, 200);
  let starCount = max(40, floor(width * 0.06));
  randomSeed(1);
  for (let i = 0; i < starCount; i++) {
    let sx = random(width);
    let sy = random(0, height * 0.45);
    let s = random(1, 3);
    ellipse(sx, sy, s, s);
  }

  let moonX = width * 0.78;
  let moonY = height * 0.18;
  let moonR = min(80, width * 0.06);
  fill(240, 245, 255, 230);
  ellipse(moonX, moonY, moonR * 2, moonR * 2);
  fill(30, 20, 50, 230);
  ellipse(moonX + moonR * 0.35, moonY - moonR * 0.15, moonR * 2, moonR * 2);
}

function drawLogs() {
  noStroke();
  let logY = height * 0.92;
  let logHeight = max(28, floor(height * 0.07));
  let spacing = 12;
  fill(90, 50, 20);
  rect(-10, logY - logHeight * 0.4, width + 20, logHeight * 0.8, 10);

  let num = floor(width / (logHeight + spacing));
  for (let i = 0; i < num; i++) {
    let lx = i * (logHeight + spacing) + (spacing / 2);
    let lw = logHeight * 1.1;
    let lh = logHeight;
    push();
    translate(lx + lw * 0.5, logY);
    rotate(random(-0.05, 0.05));
    fill(110, 70, 30);
    rect(-lw * 0.5, -lh * 0.5, lw, lh, 6);
    fill(80, 50, 20);
    ellipse(-lw * 0.15, -lh * 0.1, lw * 0.18, lh * 0.12);
    ellipse(lw * 0.2, lh * 0.05, lw * 0.12, lh * 0.08);
    pop();
  }
}


function drawGradient() {
  const top = color(12, 12, 35);
  const mid = color(30, 18, 60);
  const bottom = color(255, 140, 0);
  for (let y = 0; y < height; y++) {
    let t = y / height;
    let c = t < 0.5 ? lerpColor(top, mid, map(t, 0, 0.5, 0, 1)) : lerpColor(mid, bottom, map(t, 0.5, 1, 0, 1));
    stroke(c);
    line(0, y, width, y);
  }
}
