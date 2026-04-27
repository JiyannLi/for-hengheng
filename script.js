const intro = document.getElementById("intro");
const introCanvas = document.getElementById("introCanvas");
const introCtx = introCanvas.getContext("2d");
const enterBtn = document.getElementById("enterBtn");
const bgm = document.getElementById("bgm");
const musicBtn = document.getElementById("musicBtn");
const transitionFlash = document.getElementById("transitionFlash");
const slider = document.getElementById("slider");
const sections = document.querySelectorAll(".season");
const dots = document.querySelectorAll(".dot");
const canvas = document.getElementById("particleCanvas");
const ctx = canvas.getContext("2d");

let currentIndex = 0;
let particles = [];
let outlineParticles = [];
let grassBlades = [];
let isAnimating = false;
let hasEntered = false;
let introParticles = [];
let eggParticles = [];
let eggLines = [];

const seasons = ["spring", "summer", "autumn", "winter"];

/* 人物轮廓点：后面可以根据截图继续微调 */
const outlineConfigs = {
  spring: {
    count: 20,
    spread: 12,
    pulse: 3.2,
    points: [
      /* 左边人物 */
      { x: 0.10, y: 0.43 },
      { x: 0.15, y: 0.34 },
      { x: 0.22, y: 0.31 },
      { x: 0.28, y: 0.37 },
      { x: 0.28, y: 0.50 },
      { x: 0.23, y: 0.61 },
      { x: 0.16, y: 0.57 },

      /* 右边人物 */
      { x: 0.34, y: 0.23 },
      { x: 0.41, y: 0.20 },
      { x: 0.50, y: 0.24 },
      { x: 0.54, y: 0.36 },
      { x: 0.53, y: 0.50 },
      { x: 0.47, y: 0.64 },
      { x: 0.38, y: 0.58 },
      { x: 0.34, y: 0.43 }
    ]
  },

  summer: {
    count: 9,
    spread: 10,
    pulse: 2.8,
    points: [
      /* 左边人物 */
      { x: 0.20, y: 0.34 },
      { x: 0.25, y: 0.28 },
      { x: 0.32, y: 0.30 },
      { x: 0.35, y: 0.40 },
      { x: 0.33, y: 0.52 },
      { x: 0.27, y: 0.60 },
      { x: 0.21, y: 0.52 },

      /* 右边人物 */
      { x: 0.40, y: 0.27 },
      { x: 0.47, y: 0.23 },
      { x: 0.56, y: 0.28 },
      { x: 0.60, y: 0.39 },
      { x: 0.58, y: 0.54 },
      { x: 0.50, y: 0.62 },
      { x: 0.42, y: 0.56 },
      { x: 0.39, y: 0.42 }
    ]
  },

  autumn: {
    count: 8,
    spread: 9,
    pulse: 2.6,
    points: [
      /* 左边人物 */
      { x: 0.35, y: 0.27 },
      { x: 0.39, y: 0.23 },
      { x: 0.45, y: 0.28 },
      { x: 0.46, y: 0.43 },
      { x: 0.43, y: 0.58 },
      { x: 0.39, y: 0.68 },

      /* 右边人物 */
      { x: 0.61, y: 0.22 },
      { x: 0.67, y: 0.19 },
      { x: 0.73, y: 0.27 },
      { x: 0.75, y: 0.42 },
      { x: 0.73, y: 0.60 },
      { x: 0.68, y: 0.72 },
      { x: 0.62, y: 0.60 }
    ]
  },

  winter: {
    count: 10,
    spread: 8,
    pulse: 2.2,
    points: [
      /* 左边人物 */
      { x: 0.22, y: 0.34 },
      { x: 0.28, y: 0.28 },
      { x: 0.35, y: 0.31 },
      { x: 0.37, y: 0.43 },
      { x: 0.35, y: 0.56 },
      { x: 0.29, y: 0.64 },
      { x: 0.23, y: 0.57 },

      /* 右边人物 */
      { x: 0.43, y: 0.29 },
      { x: 0.50, y: 0.25 },
      { x: 0.58, y: 0.30 },
      { x: 0.62, y: 0.42 },
      { x: 0.60, y: 0.56 },
      { x: 0.54, y: 0.64 },
      { x: 0.46, y: 0.58 }
    ]
  }
};

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  introCanvas.width = window.innerWidth;
  introCanvas.height = window.innerHeight;

  createGrassBlades();
  createParticles();
  createIntroParticles();
}

window.addEventListener("resize", resizeCanvas);

function updatePage() {
  slider.style.transform = `translateX(-${currentIndex * 100}vw)`;

  sections.forEach((section, index) => {
    section.classList.toggle("active", index === currentIndex);
  });

  dots.forEach((dot, index) => {
    dot.classList.toggle("active", index === currentIndex);
  });

  createParticles();
}

function goToPage(index) {
  if (!hasEntered) return;
  if (isAnimating) return;
  if (index < 0 || index >= seasons.length) return;

  currentIndex = index;
  isAnimating = true;

  transitionFlash.classList.add("active");

  setTimeout(() => {
    updatePage();
  }, 120);

  setTimeout(() => {
    transitionFlash.classList.remove("active");
  }, 420);

  setTimeout(() => {
    isAnimating = false;
  }, 1000);
}

function nextPage() {
  goToPage(currentIndex + 1);
}

function prevPage() {
  goToPage(currentIndex - 1);
}

/* 鼠标滚轮切换 */
window.addEventListener("wheel", (e) => {
  if (e.deltaY > 0) {
    nextPage();
  } else {
    prevPage();
  }
});

/* 键盘切换 */
window.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight" || e.key === "ArrowDown") {
    nextPage();
  }

  if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
    prevPage();
  }
});

/* 手机滑动切换 */
let startX = 0;
let endX = 0;

window.addEventListener("touchstart", (e) => {
  startX = e.touches[0].clientX;
});

window.addEventListener("touchend", (e) => {
  endX = e.changedTouches[0].clientX;
  const diff = startX - endX;

  if (Math.abs(diff) > 50) {
    if (diff > 0) {
      nextPage();
    } else {
      prevPage();
    }
  }
});
enterBtn.addEventListener("click", async () => {
  hasEntered = true;

  intro.classList.add("hide");
  musicBtn.classList.add("show");

  try {
    await bgm.play();
    musicBtn.textContent = "♪";
    musicBtn.classList.remove("paused");
  } catch (err) {
    musicBtn.textContent = "♪";
    musicBtn.classList.add("paused");
  }

  updatePage();
});

musicBtn.addEventListener("click", async () => {
  if (bgm.paused) {
    try {
      await bgm.play();
      musicBtn.textContent = "♪";
      musicBtn.classList.remove("paused");
    } catch (err) {
      musicBtn.textContent = "♪";
      musicBtn.classList.add("paused");
    }
  } else {
    bgm.pause();
    musicBtn.textContent = "×";
    musicBtn.classList.add("paused");
  }
});
/* 双击彩蛋：不同季节触发不同动画 */
/* 单击左键彩蛋：不同季节触发不同动画 */
window.addEventListener("click", (e) => {
  if (!hasEntered) return;

  // 避免点击音乐按钮、开场按钮、底部圆点时也触发彩蛋
  if (
    e.target.closest(".music-btn") ||
    e.target.closest(".enter-btn") ||
    e.target.closest(".dot") ||
    e.target.closest(".dots")
  ) {
    return;
  }

  // 只响应鼠标左键
  if (e.button !== 0) return;

  triggerSeasonEgg(e.clientX, e.clientY);
});

/* 手机端双击/双触摸彩蛋 */
let lastTapTime = 0;

window.addEventListener("touchend", (e) => {
  const now = Date.now();

  if (now - lastTapTime < 320 && hasEntered) {
    const touch = e.changedTouches[0];
    triggerSeasonEgg(touch.clientX, touch.clientY);
  }

  lastTapTime = now;
});
/* 点击底部圆点切换 */
dots.forEach((dot, index) => {
  dot.addEventListener("click", () => {
    goToPage(index);
  });
});

/* 环境粒子类 */
class Particle {
  constructor(type) {
    this.type = type;
    this.reset(true);
  }

  reset(randomY = false) {
    const w = canvas.width;
    const h = canvas.height;

    this.x = Math.random() * w;
    this.y = randomY ? Math.random() * h : -30;

    this.opacity = 0.45 + Math.random() * 0.55;
    this.angle = Math.random() * Math.PI * 2;
    this.spin = (Math.random() - 0.5) * 0.04;

    if (this.type === "spring") {
      this.size = 2 + Math.random() * 4;
      this.speedX = 0.15 + Math.random() * 0.45;
      this.speedY = -0.08 + Math.random() * 0.12;
      this.swing = Math.random() * 1.4;
    }

    if (this.type === "summer") {
      this.size = 2 + Math.random() * 5;
      this.speedX = -0.8 - Math.random() * 1.8;
      this.speedY = -0.4 + Math.random() * 0.8;
      this.wave = Math.random() * 2;
    }

    if (this.type === "autumn") {
      this.size = 9 + Math.random() * 18;
      this.speedX = -0.4 + Math.random() * 0.8;
      this.speedY = 0.7 + Math.random() * 1.7;
      this.swing = 0.8 + Math.random() * 1.8;

      const autumnColors = [
        "rgba(255, 196, 64, 0.82)",
        "rgba(230, 132, 36, 0.78)",
        "rgba(255, 221, 112, 0.76)",
        "rgba(190, 92, 28, 0.70)"
      ];

      this.color = autumnColors[Math.floor(Math.random() * autumnColors.length)];
    }

    if (this.type === "winter") {
      this.size = 2 + Math.random() * 5;
      this.speedX = -0.25 + Math.random() * 0.5;
      this.speedY = 0.45 + Math.random() * 1.1;
      this.swing = Math.random() * 1.2;
    }
  }

  update() {
    const w = canvas.width;
    const h = canvas.height;

    this.angle += this.spin;

    if (this.type === "spring") {
      this.x += this.speedX + Math.sin(this.angle) * 0.25;
      this.y += this.speedY + Math.cos(this.angle) * 0.12;

      if (this.x > w + 30 || this.y < -30 || this.y > h + 30) {
        this.x = -20;
        this.y = Math.random() * h;
      }
    }

    if (this.type === "summer") {
      this.x += this.speedX;
      this.y += this.speedY + Math.sin(this.angle * 2) * 0.35;

      if (this.x < -30 || this.y < -30 || this.y > h + 30) {
        this.x = w + 20;
        this.y = h * 0.35 + Math.random() * h * 0.5;
      }
    }

    if (this.type === "autumn") {
      this.x += this.speedX + Math.sin(this.angle) * this.swing;
      this.y += this.speedY;
      this.angle += 0.02;

      if (this.y > h + 40) {
        this.reset(false);
      }
    }

    if (this.type === "winter") {
      this.x += this.speedX + Math.sin(this.angle) * 0.35;
      this.y += this.speedY;

      if (this.y > h + 20) {
        this.reset(false);
      }
    }
  }

  draw() {
    if (this.type === "spring") {
      drawSpringParticle(this);
    }

    if (this.type === "summer") {
      drawSummerParticle(this);
    }

    if (this.type === "autumn") {
      drawAutumnLeaf(this);
    }

    if (this.type === "winter") {
      drawSnow(this);
    }
  }
}

/* 人物轮廓粒子类 */
class OutlineParticle {
  constructor(point, type, spread = 10, pulse = 3) {
    this.baseX = point.x;
    this.baseY = point.y;
    this.type = type;
    this.spread = spread;
    this.pulse = pulse;
    this.reset();
  }

  reset() {
    this.offsetX = (Math.random() - 0.5) * this.spread;
    this.offsetY = (Math.random() - 0.5) * this.spread;
    this.size = 0.8 + Math.random() * 1.8;
    this.angle = Math.random() * Math.PI * 2;
    this.speed = 0.010 + Math.random() * 0.014;
    this.opacity = 0.20 + Math.random() * 0.38;
  }

  update() {
    this.angle += this.speed;

    const breathing = Math.sin(Date.now() * 0.0012 + this.angle) * this.pulse;

    this.x =
      this.baseX * canvas.width +
      this.offsetX +
      Math.cos(this.angle) * breathing;

    this.y =
      this.baseY * canvas.height +
      this.offsetY +
      Math.sin(this.angle) * breathing;
  }

  draw() {
    let color = `rgba(255,255,255,${this.opacity})`;

    if (this.type === "spring") {
      color = `rgba(210, 255, 170, ${this.opacity})`;
    }

    if (this.type === "summer") {
      color = `rgba(200, 245, 255, ${this.opacity})`;
    }

    if (this.type === "autumn") {
      color = `rgba(255, 214, 120, ${this.opacity})`;
    }

    if (this.type === "winter") {
      color = `rgba(255, 255, 255, ${this.opacity})`;
    }

    ctx.save();
    ctx.fillStyle = color;
    ctx.shadowColor = color;
    ctx.shadowBlur = 8;

    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }
 }
  /* ===================== */
/* 第三版：四季双击彩蛋粒子 */
/* ===================== */

class EggParticle {
  constructor(x, y, options = {}) {
    this.x = x;
    this.y = y;
    this.startX = x;
    this.startY = y;

    this.vx = options.vx || 0;
    this.vy = options.vy || 0;

    this.size = options.size || 2;
    this.life = options.life || 90;
    this.maxLife = this.life;

    this.color = options.color || "rgba(255,255,255,1)";
    this.gravity = options.gravity || 0;
    this.friction = options.friction || 0.985;

    this.angle = options.angle || Math.random() * Math.PI * 2;
    this.spin = options.spin || 0;
    this.type = options.type || "normal";

    this.targetX = options.targetX;
    this.targetY = options.targetY;
    this.orbitRadius = options.orbitRadius || 0;
    this.orbitSpeed = options.orbitSpeed || 0;
    this.baseAngle = options.baseAngle || 0;
    this.centerX = options.centerX || x;
    this.centerY = options.centerY || y;
  }

  update() {
    this.life--;

    if (this.type === "heart") {
      this.x += (this.targetX - this.x) * 0.055;
      this.y += (this.targetY - this.y) * 0.055;
      this.y += Math.sin(this.life * 0.08) * 0.18;
    } else if (this.type === "tree") {
      this.baseAngle += this.orbitSpeed;
      const progress = 1 - this.life / this.maxLife;
      const lift = Math.sin(progress * Math.PI) * 12;

      this.x = this.centerX + Math.cos(this.baseAngle) * this.orbitRadius;
      this.y = this.centerY + this.targetY - lift;
    } else {
      this.vx *= this.friction;
      this.vy *= this.friction;
      this.vy += this.gravity;

      this.x += this.vx;
      this.y += this.vy;
      this.angle += this.spin;
    }
  }

  draw() {
    const alpha = Math.max(this.life / this.maxLife, 0);

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = this.color;
    ctx.shadowColor = this.color;
    ctx.shadowBlur = 12;

    if (this.type === "leafBlade") {
      ctx.translate(this.x, this.y);
      ctx.rotate(this.angle);
      ctx.fillRect(-this.size * 0.2, -this.size * 4, this.size * 0.4, this.size * 8);
    } else {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  isDead() {
    return this.life <= 0;
  }
}

class EggLine {
  constructor(points, color, life = 45, width = 2) {
    this.points = points;
    this.color = color;
    this.life = life;
    this.maxLife = life;
    this.width = width;
  }

  update() {
    this.life--;
  }

  draw() {
    const alpha = Math.max(this.life / this.maxLife, 0);

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = this.color;
    ctx.lineWidth = this.width;
    ctx.shadowColor = this.color;
    ctx.shadowBlur = 18;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    ctx.beginPath();
    this.points.forEach((p, index) => {
      if (index === 0) {
        ctx.moveTo(p.x, p.y);
      } else {
        ctx.lineTo(p.x, p.y);
      }
    });
    ctx.stroke();

    ctx.restore();
  }

  isDead() {
    return this.life <= 0;
  }
}

function triggerSeasonEgg(x, y) {
  const season = seasons[currentIndex];

  if (season === "spring") {
    triggerSpringHeart(x, y);
  }

  if (season === "summer") {
    triggerSummerFirework(x, y);
  }

  if (season === "autumn") {
    triggerAutumnSword(x, y);
  }

  if (season === "winter") {
    triggerWinterTree(x, y);
  }
}

/* 春：爱心粒子，偏安迷修的绿色守护感 */
function triggerSpringHeart(x, y) {
  const colors = [
    "rgba(255, 180, 210, 1)",
    "rgba(255, 235, 245, 1)",
    "rgba(170, 255, 190, 1)",
    "rgba(210, 255, 170, 1)"
  ];

  for (let i = 0; i < 150; i++) {
    const t = (i / 150) * Math.PI * 2;

    const heartX = 16 * Math.pow(Math.sin(t), 3);
    const heartY = -(
      13 * Math.cos(t) -
      5 * Math.cos(2 * t) -
      2 * Math.cos(3 * t) -
      Math.cos(4 * t)
    );

    const scale = 7.2;

    eggParticles.push(
      new EggParticle(x, y, {
        targetX: x + heartX * scale,
        targetY: y + heartY * scale,
        size: 1.6 + Math.random() * 2.1,
        life: 110 + Math.random() * 35,
        color: colors[Math.floor(Math.random() * colors.length)],
        type: "heart"
      })
    );
  }

  /* 中心柔光 */
  for (let i = 0; i < 35; i++) {
    const a = Math.random() * Math.PI * 2;
    const speed = 1 + Math.random() * 2;

    eggParticles.push(
      new EggParticle(x, y, {
        vx: Math.cos(a) * speed,
        vy: Math.sin(a) * speed,
        size: 1 + Math.random() * 2,
        life: 70,
        color: "rgba(210, 255, 180, 1)",
        friction: 0.96
      })
    );
  }
}

/* 夏：蓝色烟花 + 雷狮闪电感 */
function triggerSummerFirework(x, y) {
  const colors = [
    "rgba(120, 220, 255, 1)",
    "rgba(80, 150, 255, 1)",
    "rgba(190, 245, 255, 1)",
    "rgba(135, 95, 255, 1)"
  ];

  for (let i = 0; i < 180; i++) {
    const a = Math.random() * Math.PI * 2;
    const speed = 2.2 + Math.random() * 5.8;

    eggParticles.push(
      new EggParticle(x, y, {
        vx: Math.cos(a) * speed,
        vy: Math.sin(a) * speed,
        size: 1.2 + Math.random() * 2.4,
        life: 70 + Math.random() * 35,
        color: colors[Math.floor(Math.random() * colors.length)],
        gravity: 0.025,
        friction: 0.965
      })
    );
  }

  /* 闪电折线 */
  const lightning = [];
  let lx = x;
  let ly = y - 120;

  lightning.push({ x: lx, y: ly });

  for (let i = 0; i < 7; i++) {
    lx += (Math.random() - 0.5) * 46;
    ly += 34 + Math.random() * 18;
    lightning.push({ x: lx, y: ly });
  }

  eggLines.push(
    new EggLine(lightning, "rgba(130, 220, 255, 1)", 38, 3)
  );
}

/* 秋：骑士剑光 + 誓约光环 */
function triggerAutumnSword(x, y) {
  const gold = "rgba(255, 205, 90, 1)";
  const warm = "rgba(255, 245, 190, 1)";

  /* 剑光斩线 */
  eggLines.push(
    new EggLine(
      [
        { x: x - 150, y: y + 85 },
        { x: x - 70, y: y + 20 },
        { x: x + 30, y: y - 32 },
        { x: x + 165, y: y - 105 }
      ],
      gold,
      48,
      4
    )
  );

  eggLines.push(
    new EggLine(
      [
        { x: x - 95, y: y + 105 },
        { x: x + 80, y: y - 95 }
      ],
      warm,
      36,
      2
    )
  );

  /* 誓约光环 */
  for (let i = 0; i < 120; i++) {
    const a = (i / 120) * Math.PI * 2;
    const r = 70 + Math.sin(i * 0.7) * 8;

    eggParticles.push(
      new EggParticle(x + Math.cos(a) * r, y + Math.sin(a) * r * 0.38, {
        vx: Math.cos(a) * 0.8,
        vy: Math.sin(a) * 0.25,
        size: 1.1 + Math.random() * 1.8,
        life: 82 + Math.random() * 20,
        color: i % 2 === 0 ? gold : warm,
        friction: 0.98
      })
    );
  }

  /* 小剑刃粒子 */
  for (let i = 0; i < 50; i++) {
    const a = -Math.PI / 4 + (Math.random() - 0.5) * 0.7;
    const speed = 2 + Math.random() * 3;

    eggParticles.push(
      new EggParticle(x, y, {
        vx: Math.cos(a) * speed,
        vy: Math.sin(a) * speed,
        size: 1.5 + Math.random() * 1.8,
        life: 58,
        color: gold,
        type: "leafBlade",
        angle: a,
        spin: 0.03
      })
    );
  }
}

/* 冬：旋转粒子圣诞树 + 星光 */
function triggerWinterTree(x, y) {
  const colors = [
    "rgba(255, 255, 255, 1)",
    "rgba(190, 235, 255, 1)",
    "rgba(150, 210, 255, 1)",
    "rgba(210, 255, 230, 1)"
  ];

  const total = 190;

  for (let i = 0; i < total; i++) {
    const level = i / total;
    const treeHeight = 190;
    const localY = -treeHeight / 2 + level * treeHeight;
    const radius = (1 - level) * 78 + 8;

    const angle = i * 0.42;

    eggParticles.push(
      new EggParticle(x, y, {
        centerX: x,
        centerY: y + 30,
        targetY: localY,
        orbitRadius: radius,
        orbitSpeed: 0.025 + Math.random() * 0.018,
        baseAngle: angle,
        size: 1.4 + Math.random() * 2.4,
        life: 150 + Math.random() * 45,
        color: colors[Math.floor(Math.random() * colors.length)],
        type: "tree"
      })
    );
  }

  /* 顶部星星爆光 */
  for (let i = 0; i < 34; i++) {
    const a = Math.random() * Math.PI * 2;
    const speed = 1.5 + Math.random() * 3.2;

    eggParticles.push(
      new EggParticle(x, y - 92, {
        vx: Math.cos(a) * speed,
        vy: Math.sin(a) * speed,
        size: 1.3 + Math.random() * 2.2,
        life: 74,
        color: "rgba(255, 255, 210, 1)",
        friction: 0.95
      })
    );
  }
}
/* 春：绿色/暖黄色光点 */
function drawSpringParticle(p) {
  const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 4);
  gradient.addColorStop(0, `rgba(255, 255, 190, ${p.opacity})`);
  gradient.addColorStop(0.5, `rgba(170, 255, 130, ${p.opacity * 0.35})`);
  gradient.addColorStop(1, "rgba(170, 255, 130, 0)");

  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.arc(p.x, p.y, p.size * 4, 0, Math.PI * 2);
  ctx.fill();
}

/* 夏：海浪泡沫/水汽 */
function drawSummerParticle(p) {
  ctx.save();
  ctx.globalAlpha = p.opacity;
  ctx.strokeStyle = "rgba(255, 255, 255, 0.75)";
  ctx.lineWidth = 1.2;

  ctx.beginPath();
  ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = "rgba(180, 235, 255, 0.35)";
  ctx.beginPath();
  ctx.arc(p.x, p.y, p.size * 0.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

/* 秋：落叶，不再频闪 */
function drawAutumnLeaf(p) {
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.angle);
  ctx.globalAlpha = p.opacity;

  ctx.fillStyle = p.color || "rgba(255, 196, 64, 0.82)";

  ctx.beginPath();
  ctx.ellipse(0, 0, p.size * 0.45, p.size, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "rgba(120, 70, 20, 0.28)";
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  ctx.moveTo(0, -p.size * 0.75);
  ctx.lineTo(0, p.size * 0.75);
  ctx.stroke();

  ctx.restore();
}

/* 冬：雪花 */
function drawSnow(p) {
  ctx.save();
  ctx.globalAlpha = p.opacity;
  ctx.fillStyle = "rgba(255, 255, 255, 0.88)";
  ctx.shadowColor = "rgba(255, 255, 255, 0.8)";
  ctx.shadowBlur = 8;

  ctx.beginPath();
  ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

class IntroParticle {
  constructor(targetX, targetY) {
    this.targetX = targetX;
    this.targetY = targetY;

    this.x = Math.random() * introCanvas.width;
    this.y = Math.random() * introCanvas.height;

    this.size = 1.2 + Math.random() * 2.2;
    this.angle = Math.random() * Math.PI * 2;
    this.speed = 0.012 + Math.random() * 0.018;
    this.opacity = 0.35 + Math.random() * 0.5;
  }

  update() {
    this.angle += this.speed;

    const floatX = Math.cos(this.angle) * 3.2;
    const floatY = Math.sin(this.angle) * 3.2;

    this.x += (this.targetX - this.x) * 0.045;
    this.y += (this.targetY - this.y) * 0.045;

    this.drawX = this.x + floatX;
    this.drawY = this.y + floatY;
  }

  draw() {
    const glow = `rgba(255, 245, 215, ${this.opacity})`;

    introCtx.save();
    introCtx.fillStyle = glow;
    introCtx.shadowColor = glow;
    introCtx.shadowBlur = 12;

    introCtx.beginPath();
    introCtx.arc(this.drawX, this.drawY, this.size, 0, Math.PI * 2);
    introCtx.fill();

    introCtx.restore();
  }
}

function addLinePoints(points, x1, y1, x2, y2, count) {
  for (let i = 0; i < count; i++) {
    const t = i / (count - 1);
    points.push({
      x: x1 + (x2 - x1) * t,
      y: y1 + (y2 - y1) * t
    });
  }
}

function addArcPoints(points, cx, cy, rx, ry, start, end, count) {
  for (let i = 0; i < count; i++) {
    const t = i / (count - 1);
    const a = start + (end - start) * t;
    points.push({
      x: cx + Math.cos(a) * rx,
      y: cy + Math.sin(a) * ry
    });
  }
}

function createIntroShapePoints() {
  const w = introCanvas.width;
  const h = introCanvas.height;

  const cx = w * 0.5;
  const cy = h * 0.34;
  const scale = Math.min(w, h) / 720;

  const points = [];

  /* 海盗帽：帽檐 */
  addLinePoints(
    points,
    cx - 175 * scale,
    cy + 22 * scale,
    cx + 175 * scale,
    cy + 22 * scale,
    90
  );

  /* 海盗帽：上弧 */
  addArcPoints(
    points,
    cx,
    cy + 18 * scale,
    150 * scale,
    82 * scale,
    Math.PI * 1.08,
    Math.PI * 1.92,
    90
  );

  /* 海盗帽：左角 */
  addLinePoints(
    points,
    cx - 175 * scale,
    cy + 22 * scale,
    cx - 115 * scale,
    cy - 58 * scale,
    36
  );

  /* 海盗帽：右角 */
  addLinePoints(
    points,
    cx + 175 * scale,
    cy + 22 * scale,
    cx + 115 * scale,
    cy - 58 * scale,
    36
  );

  /* 海盗帽：中心小装饰 */
  addArcPoints(
    points,
    cx,
    cy + 15 * scale,
    30 * scale,
    22 * scale,
    0,
    Math.PI * 2,
    34
  );

  /* 骑士剑：剑身 */
  addLinePoints(
    points,
    cx,
    cy + 70 * scale,
    cx,
    cy + 250 * scale,
    74
  );

  /* 骑士剑：剑尖 */
  addLinePoints(
    points,
    cx - 18 * scale,
    cy + 70 * scale,
    cx,
    cy + 38 * scale,
    20
  );

  addLinePoints(
    points,
    cx + 18 * scale,
    cy + 70 * scale,
    cx,
    cy + 38 * scale,
    20
  );

  /* 骑士剑：护手 */
  addLinePoints(
    points,
    cx - 86 * scale,
    cy + 190 * scale,
    cx + 86 * scale,
    cy + 190 * scale,
    60
  );

  /* 骑士剑：剑柄 */
  addLinePoints(
    points,
    cx,
    cy + 190 * scale,
    cx,
    cy + 295 * scale,
    38
  );

  /* 骑士剑：柄端 */
  addArcPoints(
    points,
    cx,
    cy + 310 * scale,
    24 * scale,
    18 * scale,
    0,
    Math.PI * 2,
    36
  );

  return points;
}

function createIntroParticles() {
  introParticles = [];

  const points = createIntroShapePoints();

  points.forEach((point) => {
    introParticles.push(new IntroParticle(point.x, point.y));
  });
}

function animateIntro() {
  introCtx.clearRect(0, 0, introCanvas.width, introCanvas.height);

  introParticles.forEach((particle) => {
    particle.update();
    particle.draw();
  });

  if (!intro.classList.contains("hide")) {
    requestAnimationFrame(animateIntro);
  }
}
/* 创建环境粒子 */
function createParticles() {
  particles = [];

  const season = seasons[currentIndex];

  let count = 80;

  if (season === "spring") count = 90;
  if (season === "summer") count = 75;
  if (season === "autumn") count = 55;
  if (season === "winter") count = 100;

  for (let i = 0; i < count; i++) {
    particles.push(new Particle(season));
  }

  createOutlineParticles();
}

/* 创建人物轮廓粒子 */
function createOutlineParticles() {
  outlineParticles = [];

  const season = seasons[currentIndex];
  const config = outlineConfigs[season];

  if (!config || !config.points) return;

  config.points.forEach((point) => {
    for (let i = 0; i < config.count; i++) {
      outlineParticles.push(
        new OutlineParticle(point, season, config.spread, config.pulse)
      );
    }
  });
}

/* 固定春天草叶数据，避免草叶频闪 */
function createGrassBlades() {
  grassBlades = [];

  const w = canvas.width;

  for (let i = 0; i < 95; i++) {
    grassBlades.push({
      x: (i / 95) * w,
      height: 35 + Math.random() * 45,
      phase: i * 0.4
    });
  }
}

/* 绘制底部草叶摇动：只在春天出现 */
function drawSpringGrass() {
  if (seasons[currentIndex] !== "spring") return;

  const h = canvas.height;
  const time = Date.now() * 0.002;

  ctx.save();
  ctx.globalAlpha = 0.38;
  ctx.strokeStyle = "rgba(180, 255, 120, 0.62)";
  ctx.lineWidth = 1.2;

  grassBlades.forEach((blade) => {
    const sway = Math.sin(time + blade.phase) * 8;

    ctx.beginPath();
    ctx.moveTo(blade.x, h);
    ctx.quadraticCurveTo(
      blade.x + sway,
      h - blade.height * 0.55,
      blade.x + sway * 1.6,
      h - blade.height
    );
    ctx.stroke();
  });

  ctx.restore();
}

/* 夏天海浪线 */
function drawSummerWave() {
  if (seasons[currentIndex] !== "summer") return;

  const w = canvas.width;
  const h = canvas.height;
  const time = Date.now() * 0.002;

  ctx.save();
  ctx.globalAlpha = 0.36;
  ctx.strokeStyle = "rgba(255, 255, 255, 0.72)";
  ctx.lineWidth = 2;

  for (let j = 0; j < 3; j++) {
    ctx.beginPath();

    for (let x = 0; x <= w; x += 18) {
      const y = h * (0.66 + j * 0.055) + Math.sin(x * 0.015 + time + j) * 8;

      if (x === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    }

    ctx.stroke();
  }

  ctx.restore();
}

/* 动画循环 */
function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  drawSpringGrass();
  drawSummerWave();

  particles.forEach((particle) => {
    particle.update();
    particle.draw();
  });

  outlineParticles.forEach((particle) => {
    particle.update();
    particle.draw();
  });

eggParticles.forEach((particle) => {
  particle.update();
  particle.draw();
});

eggLines.forEach((line) => {
  line.update();
  line.draw();
});

eggParticles = eggParticles.filter((particle) => !particle.isDead());
eggLines = eggLines.filter((line) => !line.isDead());
  requestAnimationFrame(animate);
}

/* 初始化 */
resizeCanvas();
updatePage();
animate();
animateIntro();