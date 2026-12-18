/* =========================================================
   RM 500 ANIMATED TIER — Interactive Entrance, Petals & Reveal
   ========================================================= */

// 1. Click-to-Open Botanical Gatefold
(function initGatefold() {
  const overlay = document.getElementById("gate-overlay");
  const openBtn = document.getElementById("open-invite-btn");
  if (!overlay || !openBtn) return;

  document.body.classList.add("is-locked");

  openBtn.addEventListener("click", () => {
    overlay.classList.add("is-open");
    document.body.classList.remove("is-locked");

    // Optionally start ambient audio if an mp3 is present
    const audio = document.getElementById("bg-music");
    const toggle = document.getElementById("music-toggle");
    if (audio && audio.querySelector("source")?.getAttribute("src")) {
      audio.play().then(() => {
        if (toggle) toggle.classList.add("is-playing");
      }).catch(() => {});
    }
  });
})();

// 2. Scroll-Reveal Choreography
(function initScrollReveal() {
  const targets = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  targets.forEach((el) => observer.observe(el));
})();

// 3. Soft Drifting Botanical Petals (Lightweight Canvas)
(function initPetals() {
  const canvas = document.getElementById("petals-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const colors = [
    "rgba(240, 203, 184, 0.55)", // Soft peach
    "rgba(200, 218, 198, 0.55)", // Soft sage
    "rgba(248, 228, 217, 0.65)", // Blush ivory
    "rgba(147, 172, 145, 0.38)", // Muted leaf
  ];

  const petals = Array.from({ length: 24 }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    size: 5 + Math.random() * 8,
    speedY: 0.45 + Math.random() * 0.75,
    speedX: -0.3 + Math.random() * 0.6,
    angle: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 0.02,
    swayOffset: Math.random() * Math.PI * 2,
    color: colors[Math.floor(Math.random() * colors.length)],
  }));

  function draw() {
    ctx.clearRect(0, 0, width, height);
    const time = Date.now() * 0.001;

    for (const p of petals) {
      p.y += p.speedY;
      p.x += p.speedX + Math.sin(time + p.swayOffset) * 0.35;
      p.angle += p.spin;

      if (p.y > height + 20) {
        p.y = -20;
        p.x = Math.random() * width;
      }
      if (p.x > width + 20) p.x = -20;
      if (p.x < -20) p.x = width + 20;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.ellipse(0, 0, p.size, p.size * 0.55, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    requestAnimationFrame(draw);
  }

  draw();
})();

// 4. Ambient Music Toggle Button
(function initMusicToggle() {
  const toggle = document.getElementById("music-toggle");
  const audio = document.getElementById("bg-music");
  if (!toggle || !audio) return;

  toggle.addEventListener("click", () => {
    if (audio.paused) {
      audio.play().then(() => {
        toggle.classList.add("is-playing");
      }).catch(() => {
        alert("Drop an MP3 file named 'bgm.mp3' into the audio/ folder to enable wedding background music.");
      });
    } else {
      audio.pause();
      toggle.classList.remove("is-playing");
    }
  });
})();
