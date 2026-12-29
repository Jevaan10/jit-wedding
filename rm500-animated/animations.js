/* =========================================================
   RM 500 SIGNATURE ANIMATED TIER — Interactive Motion Engine
   ========================================================= */

// Global Toast Notification Helper
window.showToast = (function initToast() {
  let timer = null;
  return function showToast(message) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = message;
    el.classList.add("is-show");
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => {
      el.classList.remove("is-show");
    }, 3000);
  };
})();

// 1. Sculpted Botanical Petals, Golden Dust Motes & Interactive Burst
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

  const petalColors = [
    "rgba(240, 203, 184, 0.58)", // Soft peach
    "rgba(200, 218, 198, 0.55)", // Soft sage
    "rgba(248, 228, 217, 0.7)",  // Blush ivory
    "rgba(147, 172, 145, 0.42)", // Muted eucalyptus
    "rgba(229, 193, 155, 0.48)", // Champagne gold
  ];

  // Ambient drifting petals
  const petals = Array.from({ length: 26 }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    size: 6 + Math.random() * 8,
    speedY: 0.4 + Math.random() * 0.7,
    speedX: -0.25 + Math.random() * 0.5,
    angle: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 0.022,
    swayOffset: Math.random() * Math.PI * 2,
    color: petalColors[Math.floor(Math.random() * petalColors.length)],
  }));

  // Floating golden dust motes
  const sparkles = Array.from({ length: 20 }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    radius: 1.1 + Math.random() * 1.8,
    speedY: -0.15 - Math.random() * 0.25,
    phase: Math.random() * Math.PI * 2,
  }));

  // One-shot burst particles
  const bursts = [];

  window.spawnPetalBurst = function spawnPetalBurst(originX, originY, count = 22) {
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const speed = 1.6 + Math.random() * 4.2;
      bursts.push({
        x: originX,
        y: originY,
        vx: Math.cos(theta) * speed,
        vy: Math.sin(theta) * speed - 1.5,
        size: 4 + Math.random() * 6,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.14,
        alpha: 1,
        decay: 0.014 + Math.random() * 0.012,
        isSparkle: i % 3 === 0,
        color: petalColors[Math.floor(Math.random() * petalColors.length)],
      });
    }
  };

  function drawTeardropPetal(size, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, -size);
    ctx.bezierCurveTo(size * 0.72, -size * 0.4, size * 0.65, size * 0.55, 0, size * 0.9);
    ctx.bezierCurveTo(-size * 0.65, size * 0.55, -size * 0.72, -size * 0.4, 0, -size);
    ctx.fill();
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);
    const time = Date.now() * 0.001;

    // 1. Ambient drifting petals
    for (const p of petals) {
      p.y += p.speedY;
      p.x += p.speedX + Math.sin(time + p.swayOffset) * 0.38;
      p.angle += p.spin;

      if (p.y > height + 24) {
        p.y = -24;
        p.x = Math.random() * width;
      }
      if (p.x > width + 24) p.x = -24;
      if (p.x < -24) p.x = width + 24;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      drawTeardropPetal(p.size, p.color);
      ctx.restore();
    }

    // 2. Soft golden shimmer motes
    for (const s of sparkles) {
      s.y += s.speedY;
      if (s.y < -12) {
        s.y = height + 12;
        s.x = Math.random() * width;
      }
      const glow = 0.25 + 0.5 * (0.5 + 0.5 * Math.sin(time * 1.8 + s.phase));
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(218, 178, 128, ${glow.toFixed(2)})`;
      ctx.fill();
    }

    // 3. Interactive burst particles
    for (let i = bursts.length - 1; i >= 0; i--) {
      const b = bursts[i];
      b.x += b.vx;
      b.y += b.vy;
      b.vy += 0.06; // Gentle gravity
      b.vx *= 0.985;
      b.angle += b.spin;
      b.alpha -= b.decay;

      if (b.alpha <= 0) {
        bursts.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.globalAlpha = Math.max(0, b.alpha);
      ctx.translate(b.x, b.y);
      ctx.rotate(b.angle);
      if (b.isSparkle) {
        ctx.fillStyle = "#E5C19B";
        ctx.beginPath();
        ctx.arc(0, 0, b.size * 0.4, 0, Math.PI * 2);
        ctx.fill();
      } else {
        drawTeardropPetal(b.size, b.color);
      }
      ctx.restore();
    }

    requestAnimationFrame(draw);
  }

  draw();

  // Subtle petal sprinkle when tapping open space
  document.addEventListener("click", (e) => {
    if (e.target.closest("button, a, input, select, textarea, label, .lightbox-modal")) return;
    window.spawnPetalBurst(e.clientX, e.clientY, 10);
  });
})();

// 2. Click-to-Open Botanical Gatefold + Replay Button
(function initGatefold() {
  const overlay = document.getElementById("gate-overlay");
  const openBtn = document.getElementById("open-invite-btn");
  const replayBtn = document.getElementById("replay-gate-btn");
  if (!overlay || !openBtn) return;

  document.body.classList.add("is-locked");

  function openInvitation(event) {
    const rect = openBtn.getBoundingClientRect();
    const cx = event ? rect.left + rect.width / 2 : window.innerWidth / 2;
    const cy = event ? rect.top + rect.height / 2 : window.innerHeight / 2;

    if (typeof window.spawnPetalBurst === "function") {
      window.spawnPetalBurst(cx, cy, 42);
    }

    overlay.classList.add("is-open");
    document.body.classList.remove("is-locked");
    document.body.classList.add("invite-opened");

    // Optionally start ambient audio if an mp3 is present
    const audio = document.getElementById("bg-music");
    const toggle = document.getElementById("music-toggle");
    if (audio && audio.querySelector("source")?.getAttribute("src")) {
      audio.play().then(() => {
        if (toggle) toggle.classList.add("is-playing");
      }).catch(() => {});
    }
  }

  openBtn.addEventListener("click", openInvitation);

  if (replayBtn) {
    replayBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
      document.body.classList.remove("invite-opened");
      overlay.classList.remove("is-open");
      document.body.classList.add("is-locked");
    });
  }
})();

// 3. Scroll-Reveal Choreography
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

// 4. Scroll Progress Bar & Scroll-Drawing Itinerary Timeline
(function initScrollEffects() {
  const progressBar = document.getElementById("scroll-progress");
  const timeline = document.getElementById("timeline-track");
  const timelineFill = timeline ? timeline.querySelector(".timeline-progress-line") : null;
  const timelineItems = timeline ? timeline.querySelectorAll(".timeline-item") : [];

  function onScroll() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar && docHeight > 0) {
      const pct = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
      progressBar.style.width = `${pct}%`;
    }

    if (timeline && timelineFill) {
      const rect = timeline.getBoundingClientRect();
      const triggerY = window.innerHeight * 0.68;
      const ratio = Math.min(1, Math.max(0, (triggerY - rect.top) / rect.height));
      timelineFill.style.transform = `scaleY(${ratio.toFixed(3)})`;

      timelineItems.forEach((item) => {
        const itemTop = item.getBoundingClientRect().top;
        if (itemTop <= triggerY) {
          item.classList.add("is-active");
        } else {
          item.classList.remove("is-active");
        }
      });
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();

// 5. Floating Quick Navigation Active Section Spy
(function initNavSpy() {
  const pills = document.querySelectorAll("#floating-nav .nav-pill");
  if (!pills.length) return;

  const sections = Array.from(pills)
    .map((pill) => {
      const id = pill.getAttribute("data-section");
      return id ? document.getElementById(id) : null;
    })
    .filter(Boolean);

  if (!("IntersectionObserver" in window)) return;

  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const activeId = entry.target.id;
          pills.forEach((p) => {
            p.classList.toggle("is-active", p.getAttribute("data-section") === activeId);
          });
        }
      });
    },
    { rootMargin: "-38% 0px -48% 0px" }
  );

  sections.forEach((sec) => spy.observe(sec));
})();

// 6. Subtle 3D Tilt Effect on Hero Card (Desktop Only)
(function initHeroTilt() {
  const card = document.querySelector("[data-tilt]");
  if (!card || window.matchMedia("(pointer: coarse)").matches) return;

  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(900px) rotateX(${(-y * 4.5).toFixed(2)}deg) rotateY(${(x * 4.5).toFixed(2)}deg)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
  });
})();

// 7. Gallery Lightbox Modal Viewer
(function initLightbox() {
  const modal = document.getElementById("lightbox-modal");
  const imgEl = document.getElementById("lightbox-img");
  const captionEl = document.getElementById("lightbox-caption");
  const closeBtn = document.getElementById("lightbox-close");
  const prevBtn = document.getElementById("lightbox-prev");
  const nextBtn = document.getElementById("lightbox-next");
  const frames = Array.from(document.querySelectorAll("[data-lightbox-index]"));

  if (!modal || !imgEl || !frames.length) return;

  let currentIndex = 0;

  function showSlide(index) {
    currentIndex = (index + frames.length) % frames.length;
    const frame = frames[currentIndex];
    const sourceImg = frame.querySelector("img");
    const labelSpan = frame.querySelector(".photo-caption > span");
    if (sourceImg) {
      imgEl.src = sourceImg.currentSrc || sourceImg.src;
      imgEl.alt = sourceImg.alt || "Wedding portrait";
    }
    if (captionEl) {
      captionEl.textContent = labelSpan ? labelSpan.textContent : "";
    }
  }

  function openLightbox(index) {
    showSlide(index);
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  frames.forEach((frame, idx) => {
    frame.addEventListener("click", (e) => {
      if (e.target.closest("[data-no-lightbox]")) return;
      openLightbox(idx);
    });
  });

  if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
  if (prevBtn) prevBtn.addEventListener("click", () => showSlide(currentIndex - 1));
  if (nextBtn) nextBtn.addEventListener("click", () => showSlide(currentIndex + 1));

  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (modal.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") showSlide(currentIndex - 1);
    if (e.key === "ArrowRight") showSlide(currentIndex + 1);
  });
})();

// 8. Ambient Music Toggle Button
(function initMusicToggle() {
  const toggle = document.getElementById("music-toggle");
  const audio = document.getElementById("bg-music");
  if (!toggle || !audio) return;

  toggle.addEventListener("click", () => {
    if (audio.paused) {
      audio.play().then(() => {
        toggle.classList.add("is-playing");
        if (window.showToast) window.showToast("Playing ambient wedding music ♪");
      }).catch(() => {
        if (window.showToast) {
          window.showToast("Add 'bgm.mp3' inside rm500-animated/audio/ to enable music.");
        } else {
          alert("Drop an MP3 file named 'bgm.mp3' into the audio/ folder to enable wedding background music.");
        }
      });
    } else {
      audio.pause();
      toggle.classList.remove("is-playing");
      if (window.showToast) window.showToast("Music paused");
    }
  });
})();
