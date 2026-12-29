/* =========================================================
   THIVIYA & AKHILESH — RM 500 Signature Edition
   Core Logic (Countdown, Calendar, Copy, Gift QR Modal, RSVP & Wishes)
   ========================================================= */

// 1. Live Countdown to June 6, 2027, 7:00 PM MYT (+08:00) with Tick Pop
(function initCountdown() {
  const targetDate = new Date("2027-06-06T19:00:00+08:00").getTime();
  const startDate = new Date("2026-06-06T19:00:00+08:00").getTime();

  const els = {
    days: document.getElementById("cd-days"),
    hours: document.getElementById("cd-hours"),
    mins: document.getElementById("cd-mins"),
    secs: document.getElementById("cd-secs"),
    fill: document.getElementById("cd-progress-fill"),
    label: document.getElementById("cd-progress-label"),
  };

  function setWithTick(el, value) {
    if (!el) return;
    if (el.textContent !== value) {
      el.textContent = value;
      el.classList.remove("is-ticking");
      void el.offsetWidth;
      el.classList.add("is-ticking");
    }
  }

  function update() {
    const now = Date.now();
    const diff = Math.max(0, targetDate - now);

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);

    setWithTick(els.days, String(days).padStart(2, "0"));
    setWithTick(els.hours, String(hours).padStart(2, "0"));
    setWithTick(els.mins, String(mins).padStart(2, "0"));
    setWithTick(els.secs, String(secs).padStart(2, "0"));

    if (els.fill && els.label) {
      const total = Math.max(1, targetDate - startDate);
      const elapsed = Math.min(total, Math.max(0, now - startDate));
      const pct = Math.round((elapsed / total) * 100);
      els.fill.style.width = `${pct}%`;
      els.label.textContent = diff === 0 ? "Today is the auspicious day!" : `${days} days remaining`;
    }
  }

  update();
  setInterval(update, 1000);
})();

// 2. Add to Calendar (.ics download — 7:00 PM to 9:00 PM MYT)
(function initCalendarButton() {
  const btn = document.getElementById("add-to-calendar");
  if (!btn) return;

  btn.addEventListener("click", () => {
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Thiviya & Akhilesh Wedding//Digital Invitation//EN",
      "BEGIN:VEVENT",
      "DTSTART:20270606T110000Z",
      "DTEND:20270606T130000Z",
      "SUMMARY:Thiviya & Akhilesh Wedding Reception",
      "LOCATION:Majestic Hall, Port Dickson, Negeri Sembilan, Malaysia",
      "DESCRIPTION:Mr. Ramesh & Mrs. Vickneswary cordially invite you to celebrate the auspicious union of their beloved daughter Thiviya with Akhilesh, son of Mr. Sujit Kumar & Mrs. Sudha Menon. Sunday, 06 June 2027, 7:00 PM - 9:00 PM at Majestic Hall, Port Dickson.",
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");

    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Thiviya-Akhilesh-Wedding-06-June-2027.ics";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);

    if (window.showToast) window.showToast("Calendar invite downloaded!");
  });
})();

// 3. One-Tap Copy Venue Address
(function initCopyAddress() {
  const btn = document.getElementById("copy-address-btn");
  if (!btn) return;

  btn.addEventListener("click", async () => {
    const address = btn.getAttribute("data-address") || "Majestic Hall, Port Dickson";
    try {
      await navigator.clipboard.writeText(address);
    } catch (_) {
      const textarea = document.createElement("textarea");
      textarea.value = address;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      textarea.remove();
    }
    if (window.showToast) window.showToast("Venue address copied to clipboard!");
  });
})();

// 4. Client Sample Photo Previewer
(function initPhotoPreviewers() {
  document.querySelectorAll("[data-photo-input]").forEach((input) => {
    input.addEventListener("change", (event) => {
      const file = event.target.files && event.target.files[0];
      if (!file) return;
      const targetId = input.getAttribute("data-photo-input");
      const img = document.getElementById(targetId);
      if (img) {
        img.src = URL.createObjectURL(file);
        if (window.showToast) window.showToast("Sample photo loaded! Tap frame to zoom.");
      }
    });
  });
})();

// 5. RSVP Form Handler + Live Wishes Wall + Celebration Burst
(function initRsvpForm() {
  const form = document.getElementById("rsvp-form");
  const status = document.getElementById("rsvp-status");
  const attendanceSelect = document.getElementById("attendance");
  const paxGroup = document.getElementById("pax-group");
  const paxSelect = document.getElementById("pax");
  const wishesWall = document.getElementById("wishes-wall");

  if (!form || !status) return;

  if (attendanceSelect && paxGroup && paxSelect) {
    attendanceSelect.addEventListener("change", () => {
      const isDeclining = attendanceSelect.value === "Regretfully Declines";
      paxGroup.classList.toggle("is-disabled", isDeclining);
      paxSelect.disabled = isDeclining;
    });
  }

  function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const guestName = (formData.get("name") || "Friend").toString().trim();
    const attendance = (formData.get("attendance") || "Joyfully Accepts").toString();
    const wishText = (formData.get("wishes") || "").toString().trim();

    try {
      await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(formData).toString(),
      });
    } catch (_) {
      // Local file:// preview mode
    }

    if (wishesWall && wishText) {
      const isAttending = attendance === "Joyfully Accepts";
      const card = document.createElement("article");
      card.className = "wish-card is-new";
      card.innerHTML = `
        <p class="wish-text">&ldquo;${escapeHtml(wishText)}&rdquo;</p>
        <div class="wish-meta">
          <span class="wish-author">${escapeHtml(guestName)}</span>
          <span class="wish-badge${isAttending ? "" : " is-declined"}">${isAttending ? "Attending" : "With Blessings"}</span>
        </div>
      `;
      wishesWall.prepend(card);
    }

    status.textContent = `Thank you, ${guestName}! Your RSVP has been recorded. We look forward to celebrating with you.`;
    status.classList.add("show");

    if (typeof window.spawnPetalBurst === "function") {
      window.spawnPetalBurst(window.innerWidth / 2, window.innerHeight * 0.45, 40);
    }
    if (window.showToast) {
      window.showToast(`Thank you, ${guestName}! Your RSVP is received.`);
    }

    form.reset();
    if (paxGroup && paxSelect) {
      paxGroup.classList.remove("is-disabled");
      paxSelect.disabled = false;
    }
  });
})();

// 6. Wedding Gift / DuitNow QR Modal
(function initGiftModal() {
  const modal = document.getElementById("gift-modal");
  const openButtons = document.querySelectorAll("[data-open-gift-modal]");
  const closeBtn = document.getElementById("gift-modal-close");
  const doneBtn = document.getElementById("gift-modal-done");
  const qrImage = document.getElementById("qr-image");
  const qrFallback = document.getElementById("qr-fallback");
  const copyBtn = document.getElementById("copy-account-btn");
  const copyStatus = document.getElementById("copy-account-status");

  if (!modal) return;

  if (qrImage && qrFallback) {
    qrImage.addEventListener("error", () => {
      qrImage.hidden = true;
      qrFallback.hidden = false;
    });
    if (qrImage.complete && qrImage.naturalWidth === 0) {
      qrImage.hidden = true;
      qrFallback.hidden = false;
    }
  }

  function openModal() {
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    if (copyStatus) copyStatus.textContent = "";
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  openButtons.forEach((btn) => btn.addEventListener("click", openModal));
  if (closeBtn) closeBtn.addEventListener("click", closeModal);
  if (doneBtn) doneBtn.addEventListener("click", closeModal);

  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeModal();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) closeModal();
  });

  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const accountNumber = copyBtn.getAttribute("data-account") || "";
      if (!accountNumber) return;
      try {
        await navigator.clipboard.writeText(accountNumber);
      } catch (_) {
        const temp = document.createElement("textarea");
        temp.value = accountNumber;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        temp.remove();
      }
      if (copyStatus) copyStatus.textContent = "Account number copied to clipboard.";
      if (window.showToast) window.showToast("Account number copied!");
    });
  }
})();
