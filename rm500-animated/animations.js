/* =========================================================
   THIVIYA & AKHILESH — RM 500 Signature Animated Engine
   Logo Loading Cover, Petals, Scroll Choreography & Lightbox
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

// 1. Drifting Lotus Pink, Jasmine Ivory, Sage & Gold Petals + Sparkles Canvas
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
    "rgba(217, 114, 150, 0.56)", // Lotus pink
    "rgba(248, 221, 231, 0.72)", // Soft blush
    "rgba(78, 110, 73, 0.42)",   // Parrot / sage green
    "rgba(197, 160, 89, 0.48)",  // Antique gold
    "rgba(255, 255, 255, 0.72)", // Jasmine ivory
  ];

  const petals = Array.from({ length: 28 }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    size: 6 + Math.random() * 8,
    speedY: 0.42 + Math.random() * 0.72,
    speedX: -0.25 + Math.random() * 0.5,
    angle: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 0.022,
    swayOffset: Math.random() * Math.PI * 2,
    color: petalColors[Math.floor(Math.random() * petalColors.length)],
  }));

  const sparkles = Array.from({ length: 22 }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    radius: 1.2 + Math.random() * 1.9,
    speedY: -0.16 - Math.random() * 0.28,
    phase: Math.random() * Math.PI * 2,
  }));

  const bursts = [];

  window.spawnPetalBurst = function spawnPetalBurst(originX, originY, count = 26) {
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const speed = 1.8 + Math.random() * 4.6;
      bursts.push({
        x: originX,
        y: originY,
        vx: Math.cos(theta) * speed,
        vy: Math.sin(theta) * speed - 1.6,
        size: 4 + Math.random() * 6.5,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.14,
        alpha: 1,
        decay: 0.013 + Math.random() * 0.012,
        isSparkle: i % 3 === 0,
        color: petalColors[Math.floor(Math.random() * petalColors.length)],
      });
    }
  };

  function drawLotusPetal(size, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, -size);
    ctx.bezierCurveTo(size * 0.72, -size * 0.35, size * 0.65, size * 0.55, 0, size * 0.92);
    ctx.bezierCurveTo(-size * 0.65, size * 0.55, -size * 0.72, -size * 0.35, 0, -size);
    ctx.fill();
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);
    const time = Date.now() * 0.001;

    for (const p of petals) {
      p.y += p.speedY;
      p.x += p.speedX + Math.sin(time + p.swayOffset) * 0.38;
      p.angle += p.spin;

      if (p.y > height + 24) { p.y = -24; p.x = Math.random() * width; }
      if (p.x > width + 24) p.x = -24;
      if (p.x < -24) p.x = width + 24;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      drawLotusPetal(p.size, p.color);
      ctx.restore();
    }

    for (const s of sparkles) {
      s.y += s.speedY;
      if (s.y < -12) { s.y = height + 12; s.x = Math.random() * width; }
      const glow = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(time * 2 + s.phase));
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(218, 178, 88, ${glow.toFixed(2)})`;
      ctx.fill();
    }

    for (let i = bursts.length - 1; i >= 0; i--) {
      const b = bursts[i];
      b.x += b.vx;
      b.y += b.vy;
      b.vy += 0.06;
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
        ctx.fillStyle = "#DFC88E";
        ctx.beginPath();
        ctx.arc(0, 0, b.size * 0.42, 0, Math.PI * 2);
        ctx.fill();
      } else {
        drawLotusPetal(b.size, b.color);
      }
      ctx.restore();
    }

    requestAnimationFrame(draw);
  }

  draw();

  document.addEventListener("click", (e) => {
    if (e.target.closest("button, a, input, select, textarea, label, .lightbox-modal, .modal-backdrop")) return;
    window.spawnPetalBurst(e.clientX, e.clientY, 12);
  });
})();

// 2. Royal Logo Loading Page -> Gatefold Doors Opening + Replay Button
(function initGatefold() {
  const overlay = document.getElementById("gate-overlay");
  const openBtn = document.getElementById("open-invite-btn");
  const replayBtn = document.getElementById("replay-gate-btn");
  if (!overlay || !openBtn) return;

  document.body.classList.add("is-locked");

  function startLoadingSequence() {
    overlay.classList.remove("is-ready");
    setTimeout(() => {
      overlay.classList.add("is-ready");
    }, 1850);
  }

  startLoadingSequence();

  function openInvitation(event) {
    const rect = openBtn.getBoundingClientRect();
    const cx = event ? rect.left + rect.width / 2 : window.innerWidth / 2;
    const cy = event ? rect.top + rect.height / 2 : window.innerHeight / 2;

    if (typeof window.spawnPetalBurst === "function") {
      window.spawnPetalBurst(cx, cy, 52);
    }

    overlay.classList.add("is-open");
    document.body.classList.remove("is-locked");
    document.body.classList.add("invite-opened");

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

      // Retrigger the logo loading bar cleanly
      const fill = overlay.querySelector(".gate-loader-fill");
      if (fill) {
        fill.style.animation = "none";
        void fill.offsetWidth;
        fill.style.animation = "";
      }
      startLoadingSequence();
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

// 4. Scroll Progress Bar & Scroll-Drawing Timelines (Love Story & Itinerary)
(function initScrollEffects() {
  const progressBar = document.getElementById("scroll-progress");

  const storyTimeline = document.getElementById("story-timeline");
  const storyFill = document.getElementById("story-spine-fill");
  const storyRows = storyTimeline ? storyTimeline.querySelectorAll(".story-row") : [];

  const timeline = document.getElementById("timeline-track");
  const timelineFill = timeline ? timeline.querySelector(".timeline-progress-line") : null;
  const timelineItems = timeline ? timeline.querySelectorAll(".timeline-item") : [];

  function updateSpine(container, fill, items, triggerY) {
    if (!container || !fill) return;
    const rect = container.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (triggerY - rect.top) / rect.height));
    fill.style.transform = `scaleY(${ratio.toFixed(3)})`;

    items.forEach((item) => {
      const itemTop = item.getBoundingClientRect().top;
      item.classList.toggle("is-active", itemTop <= triggerY);
    });
  }

  function onScroll() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar && docHeight > 0) {
      const pct = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
      progressBar.style.width = `${pct}%`;
    }

    const triggerY = window.innerHeight * 0.68;
    updateSpine(storyTimeline, storyFill, storyRows, triggerY);
    updateSpine(timeline, timelineFill, timelineItems, triggerY);
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();

// 5. Floating Quick Navigation Active Section Spy
(function initNavSpy() {
  const pills = document.querySelectorAll("#floating-nav .nav-pill");
  if (!pills.length) return;

  const sections = Array.from(pills)
    .map((pill) => document.getElementById(pill.getAttribute("data-section")))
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

// 6. Subtle 3D Tilt on Hero Card (Desktop Only)
(function initHeroTilt() {
  const card = document.querySelector("[data-tilt]");
  if (!card || window.matchMedia("(pointer: coarse)").matches) return;

  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(950px) rotateX(${(-y * 3.8).toFixed(2)}deg) rotateY(${(x * 3.8).toFixed(2)}deg)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
  });
})();

// 7. Gallery & Invitation Card Lightbox Viewer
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
    const labelEl = frame.querySelector(".photo-caption > span") || frame.querySelector("figcaption");
    if (sourceImg) {
      imgEl.src = sourceImg.currentSrc || sourceImg.src;
      imgEl.alt = sourceImg.alt || "Wedding photo";
    }
    if (captionEl) {
      captionEl.textContent = labelEl ? labelEl.textContent : "";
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
        }
      });
    } else {
      audio.pause();
      toggle.classList.remove("is-playing");
      if (window.showToast) window.showToast("Music paused");
    }
  });
})();
