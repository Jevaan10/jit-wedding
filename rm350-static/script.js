/* =========================================================
   THIVIYA & AKHILESH — RM 350 Static Edition
   Core Functionality (Countdown, Calendar, Photos, RSVP, Gift QR Modal)
   ========================================================= */

// 1. Live Countdown to June 6, 2027, 7:00 PM MYT (+08:00)
(function initCountdown() {
  const targetDate = new Date("2027-06-06T19:00:00+08:00").getTime();
  const els = {
    days: document.getElementById("cd-days"),
    hours: document.getElementById("cd-hours"),
    mins: document.getElementById("cd-mins"),
    secs: document.getElementById("cd-secs"),
  };

  function update() {
    const now = Date.now();
    const diff = Math.max(0, targetDate - now);

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);

    if (els.days) els.days.textContent = String(days).padStart(2, "0");
    if (els.hours) els.hours.textContent = String(hours).padStart(2, "0");
    if (els.mins) els.mins.textContent = String(mins).padStart(2, "0");
    if (els.secs) els.secs.textContent = String(secs).padStart(2, "0");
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
  });
})();

// 3. Client Sample Photo Previewer (Test the 3 sample photos right in the browser)
(function initPhotoPreviewers() {
  document.querySelectorAll("[data-photo-input]").forEach((input) => {
    input.addEventListener("change", (event) => {
      const file = event.target.files && event.target.files[0];
      if (!file) return;
      const targetId = input.getAttribute("data-photo-input");
      const img = document.getElementById(targetId);
      if (img) {
        img.src = URL.createObjectURL(file);
      }
    });
  });
})();

// 4. Static RSVP Form Handler (Clean inline confirmation, Netlify-ready)
(function initRsvpForm() {
  const form = document.getElementById("rsvp-form");
  const status = document.getElementById("rsvp-status");
  if (!form || !status) return;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const guestName = (formData.get("name") || "Friend").toString().trim();

    // Attempt Netlify form submission when hosted; fall back gracefully for local preview
    try {
      await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(formData).toString(),
      });
    } catch (_) {
      // Local file:// preview mode
    }

    status.textContent = `Thank you, ${guestName}! Your RSVP has been recorded. We look forward to celebrating with you.`;
    status.classList.add("show");
    form.reset();
  });
})();

// 5. Wedding Gift / DuitNow QR Modal (Static, no heavy animations)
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

  // Show fallback placeholder cleanly if images/qr-code.png is missing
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

  // One-tap Copy Account Number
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
      if (copyStatus) {
        copyStatus.textContent = "Account number copied to clipboard.";
      }
    });
  }
})();
