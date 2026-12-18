/* =========================================================
   JIT WEDDING — Core Functionality (Countdown, Calendar, Photos, RSVP)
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

// 2. Add to Calendar (.ics download)
(function initCalendarButton() {
  const btn = document.getElementById("add-to-calendar");
  if (!btn) return;

  btn.addEventListener("click", () => {
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//JIT Wedding//Digital Invitation//EN",
      "BEGIN:VEVENT",
      "DTSTART:20270606T110000Z",
      "DTEND:20270606T153000Z",
      "SUMMARY:JIT Wedding Reception",
      "LOCATION:Majestic Hall, Port Dickson, Negeri Sembilan, Malaysia",
      "DESCRIPTION:Join us to celebrate the wedding reception of Jit & Partner at Majestic Hall, Port Dickson from 7:00 PM onwards.",
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");

    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "JIT-Wedding-6-June-2027.ics";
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

// 4. RSVP Form Handler (Works locally for client demos & supports Netlify Forms when deployed)
(function initRsvpForm() {
  const form = document.getElementById("rsvp-form");
  const status = document.getElementById("rsvp-status");
  if (!form || !status) return;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const guestName = formData.get("name") || "Friend";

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
