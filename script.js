/* =========================================================================
   THE ROYAL DEBUT OF JAMILLA FRANCESCA CATUBAY — site logic
   Vanilla JavaScript, no build step.

   ✦ EVERYTHING YOU NEED TO EDIT IS IN THE CONFIG OBJECT BELOW ✦
   ========================================================================= */

const CONFIG = {
  celebrant: "Jamila Francesca Catubay",

  event: {
    title: "The Royal Debut of Jamila Francesca Catubay",
    // Start date & time in Philippine Standard Time. Keep the "+08:00" at the end.
    // 6:00 PM is a placeholder — change it (and timeLabel) to the real start time.
    startISO: "2027-01-24T18:00:00+08:00",
    durationHours: 5, // used for the calendar file's end time
    dateLabel: "Sunday, January 24, 2027",
    timeLabel: "4:00 - 8:00PM", // shown on the page — e.g. '5:30 PM'
    description:
      "Join us as Jamila Francesca Catubay celebrates her 18th birthday. Theme: Royal Red · Dress code: Semi-formal.",
  },

  venue: {
    name: "MAX’S SCOUT TUAZON — MAXIMO FUNCTION ROOM",
    address: "21 Scout Tuazon Street, Diliman, Quezon City, 1103 Metro Manila",
    description:
      "An elegant ballroom setting prepared for an evening of grace and celebration. Replace this text with a short description of the venue — parking, landmarks, or how to find the function room.",
    // EITHER paste a full Google Maps link here (from Google Maps → Share → Copy link)…
    directionsUrl: "https://maps.app.goo.gl/NKUFYkAaSpLbLVwD8",
    // …OR leave directionsUrl empty and type the place to navigate to (name + city works best).
    mapsDestination: "",
    // Optional: path to your own map screenshot (leave '' to keep the image in index.html)
    mapImage: "assets/images/maps_img.jpg",
  },

  rsvp: {
    // Paste your Google Apps Script Web App URL here (it ends with /exec). See README.md.
    endpoint:
      "https://script.google.com/macros/s/AKfycbxMd8IfDuQDluX0WuUcNPkKeKbWGwZxWLrFbZhuqeKve_4YU_T2MKcCr2hw6vMf16zIAw/exec",
    deadline: "January 15, 2027",
  },

  // Background music. Put your song in assets/audio/ and change `src`.
  // Browsers only allow sound after the guest's first tap, so the music starts
  // as soon as they tap the envelope (or anywhere on the page).
  music: {
    src: "assets/audio/Can't Help Falling in Love.mp3",
    volume: 0.45, // 0.0 – 1.0
    autoplay: true,
  },

  // The 18 Traditions — replace each placeholder with the guest's real name.
  // `role` is the small line under every name (leave '' to hide it).
  traditions: {
    roses: {
      icon: "rose",
      role: "Rose",
      names: [
        "MR. RIZALINO CATUBAY",
        "MR. ROSELITO MANAHAN",
        "MR. LEOPOLDO GARCIA II.",
        "MR. KEMWEL JOHN OCLARAY",
        "MR. JERICHO MANAHAN",
        "MR. JOSHUA MANAHAN",
        "MR. BENJAMIN III OCLARAY",
        "MR. JV VILLAPANDO",
        "MR. ALLEN HANZ CACAS",
        "MR. JEREMY ANDRE GARCIA",
        "MR. JEFF MARCUS SUMALINOG",
        "MR. JORGE MICHAEL ALFANTE",
        "MR. CHRISTIAN DAVE LARAQUEL",
        "MR. DAVID SAMUEL MARTINEZ",
        "MR. EZEKIEL ASPILLAGA",
        "MR. MICHAEL RHEY CARAMAT",
        "MR. JAIRUS EMMANUEL RAMOS",
        "MR. JESUS CATUBAY",
      ],
    },
    bills: {
      icon: "banknote",
      role: "Blue Bill",
      names: [
        "MRS. MARIAM RAMOS",
        "MR. PAOLO ANDRADA",
        "MRS. MELISSA ANDRADA",
        "MR. HENRY CACAS",
        "MR. AND MRS. JOSE MARUCUT JR. AND MA. CLARICE MARUCUT",
        "MS. KATHERINE ROSE CADHIT",
        "MR. MARVIN RAMOS",
        "MR. CARLO GAMBOA",
        "MRS. CECILLE VILLARAMA",
        "MR. MRS. JOHN PAÑA AND JELYN PAÑA",
        "MS. EDMELANE GONZALES",
        "MR. MICHAEL CORPUZ",
        "MR. WILFREDO CACAS JR.",
        "MR. JAY-R MACAPAGAL",
        "MRS. MERLITA VEJANO",
        "MRS. MAYE GARCIA",
        "MRS. MHAI LI",
        "MR. JULIUS BODOMO",
      ],
    },
    candles: {
      icon: "flame",
      role: "Candle",
      names: [
        "MS. JANEIA MARI BIGCAS",
        "MS. CRISSIA ANN DIZON",
        "MS. CELINE BIANCA DE LEON",
        "MS. ALYANA KHATE BOCO",
        "MS. LIAN MADELIENE CAMERINO",
        "MS. LINDSAY ATHENA BALOLOY",
        "MR. MARK ANDIE SORIANO",
        "MS. CRISCEL FRAN TACTICA",
        "MS. ELIANA QUINTANA",
        "MR. JOHN JHOEFF POMPA",
        "MS. ALLIYAH FAITH ARCILLA",
        "MS. LIZ MAMPUSTI",
        "MR. WILFRED VIÑEGAS",
        "MS. BERNADETTE BALUCANAG",
        "MS. SHANNAH LIBERATO",
        "MS. CHLOE MARIE MANAHAN",
        "MS. MARIA ALEXANDREA PIDLAOAN",
        "MS. QUEENIE RUIZ",        
      ],
    },
    gifts: {
      icon: "gift",
      role: "Gift",
      names: [
        "MR. AND MRS. ALEXIS PIDLAOAN and MICAH PIDLAOAN",
        "MRS. CRISTINE JOY OCLARAY",
        "MS. NEHEMIAH MANAHAN",
        "MS. RUTH NOEMI OCLARAY",
        "MRS. ARLEENE MAE RAMOS",
        "MS. SHEEVETTE ORLANDA",
        "MS. CHARRY DELOS REYES",
        "MS. RACHELLE GENSOLE",
        "MR. JERRIC ESTEVES",
        "MS. JANET TUPIG",
        "MS. VANEZZA MELENDREZ",
        "MS. JANNELA PALADIN",
        "MR. AND MRS. CHRISTOPHER LARAQUEL AND LIZA LARAQUEL",
        "MR. AND MS. RANIEL CARAMAT AND MICHELLE SHINYO",
        "MR. AND MRS. ROGER RIVERA AND NOERINE RIVERA",
        "MR. AND MRS. JOEY ALFANTE AND MAELINE ALFANTE",
        "MR. AND MRS. SHERWIN MAMPUSTI AND ANALYN MAMPUSTI",
        "MRS. ANNA MARIE CORPUS",
      ],
    },
  },

  // Program flow — edit times, titles, and descriptions. Icons: https://lucide.dev/icons
  program: [
    {
      time: "No. 1",
      icon: "door-open",
      title: "The Welcoming Hour",
      desc: "Arrival and Registration of the Guests before the event begins.",
    },
    {
      time: "No. 2",
      icon: "mic",
      title: "The Debutante's Grand Unveiling",
      desc: "Grand Entrance of the Celebrant.",
    },
    {
      time: "No. 3",
      icon: "roses",
      title: "The Waltz of Eighteen Roses",
      desc: "A graceful dance with eighteen special gentlemen.",
    },
    {
      time: "No. 4",
      icon: "gift",
      title: "The Offering of Treasures and Blessings",
      desc: "A moment to offer gifts and blessings to the debutante.",
    },
    {
      time: "No. 5",
      icon: "utensils",
      title: "The Royal Banquet",
      desc: "A delightful dinner shared with family and friends.",
    },
    {
      time: "No. 6",
      icon: "flame",
      title: "The Eighteen Flames of Wisdom",
      desc: "A moment of reflection and gratitude.",
    },
    {
      time: "No. 7",
      icon: "cake",
      title: "The Ceremonial Cake Cutting",
      desc: "Cake cutting ceremony of the debutante.",
    },
    {
      time: "No. 8",
      icon: "banknote",
      title: "The Offering of Treasures and Blessings",
      desc: "Start of the Eighteen Blue Bills.",
    },
    {
      time: "No. 9",
      icon: "sparkles",
      title: "The Final Benediction",
      desc: "A final blessing and farewell to the debutante.",
    }
  ],
};

/* ===================================================================== */
/*  Helpers                                                               */
/* ===================================================================== */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;
const canHover = window.matchMedia(
  "(hover: hover) and (pointer: fine)",
).matches;
const isPlaceholder = (v) => !v || /^\s*\[.*\]\s*$/.test(v);

/** Read a nested CONFIG value like "venue.name" */
function getConfig(path) {
  return path
    .split(".")
    .reduce((obj, key) => (obj ? obj[key] : undefined), CONFIG);
}

/** Render Lucide icons (safe to call repeatedly after adding new icons). */
function refreshIcons() {
  if (window.lucide && typeof window.lucide.createIcons === "function")
    window.lucide.createIcons();
}

let toastTimer;
function showToast(message) {
  const toast = $("#toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 3200);
}

function safeStorage(action, key, value) {
  try {
    if (action === "get") return sessionStorage.getItem(key);
    sessionStorage.setItem(key, value);
  } catch (_) {
    /* storage unavailable (private mode / sandbox) */
  }
  return null;
}

/* ===================================================================== */
/*  1. Fill text from CONFIG ([data-config="venue.name"] etc.)            */
/* ===================================================================== */
function applyConfigText() {
  $$("[data-config]").forEach((el) => {
    const value = getConfig(el.dataset.config);
    if (typeof value === "string" && value) el.textContent = value;
  });
  if (CONFIG.venue.mapImage) $("#venue-map-img").src = CONFIG.venue.mapImage;
}

/* ===================================================================== */
/*  2. Golden Palace Gate + entering the site                             */
/* ===================================================================== */
function initGoldenGate() {
  const gate = $("#golden-gate");
  const seal = $("#gate-seal");
  const enterBtn = $("#enter-btn");
  const hint = $("#gate-hint");
  if (!gate || !seal || !enterBtn || !hint) return;
  let opened = false;

  function openGate() {
    if (opened) return;
    opened = true;
    gate.classList.add("is-open");
    gate.dataset.state = "open";
    hint.textContent = "Opening the royal gates…";
    setTimeout(
      () => {
        gate.classList.add("is-revealed");
        gate.dataset.state = "revealed";
        hint.classList.add("is-hidden");
        enterBtn.tabIndex = 0;
        enterBtn.focus({ preventScroll: true });
      },
      prefersReducedMotion ? 30 : 950,
    );
  }

  gate.addEventListener("click", (e) => {
    if (e.target.closest("#enter-btn")) return;
    openGate();
  });
  seal.addEventListener("click", (e) => {
    e.stopPropagation();
    openGate();
  });
  enterBtn.addEventListener("click", () => enterSite(true));

  // Returning visitors (same tab) or deep links like /#rsvp skip straight in.
  const hashTarget =
    location.hash && location.hash.length > 1
      ? document.getElementById(location.hash.slice(1))
      : null;
  if (
    safeStorage("get", "jfc-entered") === "1" ||
    (hashTarget && hashTarget.id !== "hero")
  ) {
    gate.classList.add("is-open", "is-revealed");
    gate.dataset.state = "revealed";
    hint.classList.add("is-hidden");
    enterBtn.tabIndex = 0;
    opened = true;
    enterSite(false, hashTarget);
  }
}

function enterSite(withTransition, scrollTarget) {
  const content = $("#site-content");
  const curtain = $("#curtain");
  const target = scrollTarget || $("#welcome");

  const reveal = () => {
    const nav = $("#site-nav");
    content.classList.remove("is-sealed");
    document.body.classList.add("is-entered");
    if (nav) {
      nav.inert = false;
      nav.removeAttribute("aria-hidden");
    }
    safeStorage("set", "jfc-entered", "1");
    // Sections were hidden, so the observers & timeline need a nudge.
    requestAnimationFrame(() => {
      target.scrollIntoView({ behavior: "instant", block: "start" }); // jump happens behind the gold curtain
      updateScrollEffects();
    });
  };

  if (!withTransition || prefersReducedMotion) {
    reveal();
    return;
  }
  curtain.classList.add("is-active");
  setTimeout(() => {
    reveal();
    setTimeout(() => curtain.classList.remove("is-active"), 120);
  }, 560);
}

/* ===================================================================== */
/*  3. Navigation                                                         */
/* ===================================================================== */
function initNav() {
  const nav = $("#site-nav");
  const toggle = $("#nav-toggle");
  const menu = $("#mobile-menu");

  // Keep navigation completely hidden and non-interactive until the user clicks Enter
  if (!document.body.classList.contains("is-entered")) {
    nav.inert = true;
    nav.setAttribute("aria-hidden", "true");
  }

  const setMenu = (open) => {
    menu.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    toggle.innerHTML = `<i data-lucide="${open ? "x" : "menu"}"></i>`;
    refreshIcons();
  };
  toggle.addEventListener("click", () =>
    setMenu(!menu.classList.contains("is-open")),
  );

  // Any in-page link: make sure the site is unsealed, then close the menu.
  $$('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const id = link.getAttribute("href").slice(1);
      const target = id && document.getElementById(id);
      if (!target) return;
      if ($("#site-content").classList.contains("is-sealed") && id !== "hero") {
        e.preventDefault();
        enterSite(false, target);
      }
      setMenu(false);
    });
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("is-open"))
      setMenu(false);
  });

  // Highlight the section currently in view.
  const links = $$(".nav-link");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.closest("#traditions")
          ? "traditions"
          : entry.target.id;
        links.forEach((l) =>
          l.classList.toggle("is-active", l.getAttribute("href") === `#${id}`),
        );
      });
    },
    { rootMargin: "-45% 0px -50% 0px" },
  );
  $$("main section[id]").forEach((s) => observer.observe(s));

  nav.dataset.ready = "true";
}

/* ===================================================================== */
/*  4. Scroll reveal (Intersection Observer)                               */
/* ===================================================================== */
function initReveal() {
  const items = $$(".reveal");
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
  );
  items.forEach((el) => observer.observe(el));
}

/* ===================================================================== */
/*  5. 3D tilt on cards (mouse only — touch devices keep things calm)      */
/* ===================================================================== */
function initTilt() {
  if (!canHover || prefersReducedMotion) return;
  $$(".tilt").forEach((el) => {
    const max = parseFloat(el.dataset.tiltMax || 6);
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      el.style.setProperty("--ry", `${(x * max * 2).toFixed(2)}deg`);
      el.style.setProperty("--rx", `${(-y * max * 2).toFixed(2)}deg`);
    });
    el.addEventListener("pointerleave", () => {
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
    });
  });
}

/* ===================================================================== */
/*  6. Floating gold particles (canvas)                                    */
/* ===================================================================== */
function initParticles() {
  const canvas = $("#particles");
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  let w,
    h,
    particles = [],
    rafId = null;

  const count = () => (window.innerWidth < 640 ? 22 : 45);
  const make = () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: Math.random() * 1.8 + 0.4,
    vy: -(Math.random() * 0.25 + 0.06),
    vx: (Math.random() - 0.5) * 0.12,
    a: Math.random() * 0.6 + 0.2,
    tw: Math.random() * Math.PI * 2,
  });

  function resize() {
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    particles = Array.from({ length: count() }, make);
  }

  function draw(animate) {
    ctx.clearRect(0, 0, w, h);
    for (const p of particles) {
      if (animate) {
        p.x += p.vx;
        p.y += p.vy;
        p.tw += 0.03;
        if (p.y < -10) {
          p.y = h + 10;
          p.x = Math.random() * w;
        }
        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;
      }
      const alpha = p.a * (0.6 + 0.4 * Math.sin(p.tw));
      ctx.beginPath();
      ctx.fillStyle = `rgba(232, 200, 120, ${alpha})`;
      ctx.shadowColor = "rgba(214, 180, 106, 0.9)";
      ctx.shadowBlur = p.r * 4;
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
      // occasional sparkle cross on larger particles
      if (p.r > 1.8 && alpha > 0.55) {
        ctx.strokeStyle = `rgba(255, 240, 200, ${alpha * 0.6})`;
        ctx.lineWidth = 0.6;
        ctx.beginPath();
        ctx.moveTo(p.x - p.r * 3, p.y);
        ctx.lineTo(p.x + p.r * 3, p.y);
        ctx.moveTo(p.x, p.y - p.r * 3);
        ctx.lineTo(p.x, p.y + p.r * 3);
        ctx.stroke();
      }
    }
  }

  function loop() {
    draw(true);
    rafId = requestAnimationFrame(loop);
  }

  resize();
  window.addEventListener("resize", () => {
    resize();
    if (prefersReducedMotion) draw(false);
  });
  if (prefersReducedMotion) {
    draw(false);
    return;
  } // static sparkle, no motion
  loop();
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      cancelAnimationFrame(rafId);
      rafId = null;
    } else if (!rafId) loop();
  });
}

/* ===================================================================== */
/*  7. Scroll effects: nav background, parallax, timeline progress, to-top */
/* ===================================================================== */
let scrollTicking = false;
function updateScrollEffects() {
  const y = window.scrollY;
  $("#site-nav").classList.toggle("is-scrolled", y > 40);
  $("#to-top").classList.toggle(
    "is-visible",
    y > 700 && document.body.classList.contains("is-entered"),
  );

  if (!prefersReducedMotion && y < window.innerHeight * 1.2) {
    $$("[data-parallax]").forEach((el) =>
      el.style.setProperty(
        "--py",
        `${(y * parseFloat(el.dataset.parallax)).toFixed(1)}px`,
      ),
    );
  }

  const timeline = $("#timeline");
  if (timeline && timeline.offsetParent) {
    const r = timeline.getBoundingClientRect();
    const progress = Math.min(
      1,
      Math.max(0, (window.innerHeight * 0.65 - r.top) / r.height),
    );
    $("#timeline-progress").style.setProperty("--p", progress.toFixed(3));
  }
  scrollTicking = false;
}
function initScrollEffects() {
  window.addEventListener(
    "scroll",
    () => {
      if (!scrollTicking) {
        scrollTicking = true;
        requestAnimationFrame(updateScrollEffects);
      }
    },
    { passive: true },
  );
  $$(".js-to-top").forEach((btn) =>
    btn.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    }),
  );
  updateScrollEffects();
}

/* ===================================================================== */
/*  8. Countdown (to CONFIG.event.startISO, Philippine time)                */
/* ===================================================================== */
function initCountdown() {
  const target = new Date(CONFIG.event.startISO).getTime(); // "+08:00" makes this timezone-correct
  const units = ["days", "hours", "minutes", "seconds"];
  const dials = {};
  units.forEach((u) => {
    const dial = $(`.dial[data-unit="${u}"]`);
    dials[u] = {
      num: $(".dial__num", dial),
      ring: $(".dial__ring", dial),
      max: Number(dial.dataset.max),
    };
  });
  const message = $("#countdown-message");
  const last = {};
  let timer;

  function setUnit(unit, value) {
    const d = dials[unit];
    const text = String(value).padStart(unit === "days" ? 3 : 2, "0");
    // Gold ring shows how "full" each unit is (days measured against one year).
    d.ring.style.setProperty("--p", Math.min(1, value / d.max).toFixed(4));
    if (last[unit] === text) return;
    last[unit] = text;
    d.num.textContent = text;
    if (!prefersReducedMotion) {
      d.num.classList.remove("tick");
      void d.num.offsetWidth; // restart the CSS animation
      d.num.classList.add("tick");
    }
  }

  function update() {
    if (Number.isNaN(target)) {
      message.hidden = false;
      message.textContent = "Please check CONFIG.event.startISO";
      return;
    }
    const diff = target - Date.now();
    if (diff <= 0) {
      units.forEach((u) => setUnit(u, 0));
      const endsAt = target + CONFIG.event.durationHours * 3600 * 1000;
      message.textContent =
        Date.now() < endsAt
          ? "The royal celebration has begun! ✦"
          : "Thank you for celebrating with us! ✦";
      message.hidden = false;
      clearInterval(timer);
      return;
    }
    const s = Math.floor(diff / 1000);
    setUnit("days", Math.floor(s / 86400));
    setUnit("hours", Math.floor((s % 86400) / 3600));
    setUnit("minutes", Math.floor((s % 3600) / 60));
    setUnit("seconds", s % 60);
  }

  update();
  timer = setInterval(update, 1000);
}

/* ===================================================================== */
/*  9. Calendar (month of the event, event day highlighted)                 */
/* ===================================================================== */
function renderCalendar() {
  const cal = $("#calendar");
  // Read the event's calendar date in Philippine time (independent of the visitor's timezone).
  const [y, m, d] = CONFIG.event.startISO.slice(0, 10).split("-").map(Number);
  const monthName = new Date(Date.UTC(y, m - 1, 1)).toLocaleString("en-US", {
    month: "long",
    timeZone: "UTC",
  });
  $("#calendar-title").textContent = `${monthName} ${y}`;

  const firstWeekday = new Date(Date.UTC(y, m - 1, 1)).getUTCDay();
  const daysInMonth = new Date(Date.UTC(y, m, 0)).getUTCDate();
  const frag = document.createDocumentFragment();

  ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].forEach((dow) => {
    const el = document.createElement("div");
    el.className = "calendar__dow";
    el.setAttribute("role", "columnheader");
    el.textContent = dow;
    frag.appendChild(el);
  });
  for (let i = 0; i < firstWeekday; i++)
    frag.appendChild(
      Object.assign(document.createElement("div"), {
        className: "calendar__day",
        ariaHidden: "true",
      }),
    );
  for (let day = 1; day <= daysInMonth; day++) {
    const el = document.createElement("div");
    el.className = "calendar__day";
    el.setAttribute("role", "gridcell");
    el.textContent = day;
    if ((firstWeekday + day - 1) % 7 === 0) el.classList.add("is-sunday");
    if (day === d) {
      el.classList.add("is-event");
      el.setAttribute(
        "aria-label",
        `${monthName} ${day}, ${y} — Jamilla's Royal Debut`,
      );
      el.title = "Jamilla's Royal Debut";
    }
    frag.appendChild(el);
  }
  cal.appendChild(frag);
}

/* ===================================================================== */
/*  10. Add to Calendar (.ics download + Google Calendar link)              */
/* ===================================================================== */
function toICSDate(date) {
  return date
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}/, ""); // 20270124T100000Z
}
function icsEscape(text) {
  return String(text)
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\r?\n/g, "\\n");
}
function eventLocation() {
  const parts = [CONFIG.venue.name, CONFIG.venue.address].filter(
    (p) => !isPlaceholder(p),
  );
  return parts.join(", ");
}
function eventTimes() {
  const start = new Date(CONFIG.event.startISO);
  const end = new Date(
    start.getTime() + CONFIG.event.durationHours * 3600 * 1000,
  );
  return { start, end };
}

function downloadICS() {
  const { start, end } = eventTimes();
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Jamilla Royal Debut//Invitation//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:jamilla-royal-debut-${toICSDate(start)}@invitation`,
    `DTSTAMP:${toICSDate(new Date())}`,
    `DTSTART:${toICSDate(start)}`,
    `DTEND:${toICSDate(end)}`,
    `SUMMARY:${icsEscape(CONFIG.event.title)}`,
    `DESCRIPTION:${icsEscape(CONFIG.event.description)}`,
    `LOCATION:${icsEscape(eventLocation())}`,
    "STATUS:CONFIRMED",
    "BEGIN:VALARM",
    "TRIGGER:-P1D",
    "ACTION:DISPLAY",
    `DESCRIPTION:${icsEscape("Tomorrow: " + CONFIG.event.title)}`,
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  const blob = new Blob([lines.join("\r\n")], {
    type: "text/calendar;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "Jamilla-Royal-Debut.ics";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
  showToast("Calendar file downloaded — open it to save the date ✦");
}

function initCalendarButtons() {
  $("#add-to-calendar").addEventListener("click", downloadICS);
  const { start, end } = eventTimes();
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: CONFIG.event.title,
    dates: `${toICSDate(start)}/${toICSDate(end)}`,
    details: CONFIG.event.description,
    location: eventLocation(),
    ctz: "Asia/Manila",
  });
  $("#google-calendar-link").href =
    `https://calendar.google.com/calendar/render?${params.toString()}`;
}

/* ===================================================================== */
/*  11. Venue: Google Maps directions + copy address                       */
/* ===================================================================== */
function getDirectionsUrl() {
  const v = CONFIG.venue;
  if (v.directionsUrl && /^https?:\/\//i.test(v.directionsUrl))
    return v.directionsUrl;
  const destination =
    v.mapsDestination || (!isPlaceholder(v.address) ? v.address : "");
  if (!destination) return "";
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}`;
}
function openDirections() {
  const url = getDirectionsUrl();
  if (!url) {
    showToast("Venue location coming soon — set CONFIG.venue in script.js");
    return;
  }
  window.open(url, "_blank", "noopener");
}
function initVenue() {
  $("#directions-btn").addEventListener("click", openDirections);
  $("#map-frame").addEventListener("click", openDirections);
  $("#copy-address-btn").addEventListener("click", async () => {
    const text = eventLocation();
    if (!text) {
      showToast("The venue address will be announced soon.");
      return;
    }
    try {
      await navigator.clipboard.writeText(text);
      showToast("Address copied ✦");
    } catch (_) {
      showToast(text); // clipboard blocked — show it instead so guests can copy manually
    }
  });
}

/* ===================================================================== */
/*  12. Program timeline                                                   */
/* ===================================================================== */
function renderProgram() {
  const list = $("#program-list");
  CONFIG.program.forEach((item, i) => {
    const li = document.createElement("li");
    li.className = "tl-item reveal";
    li.style.setProperty("--d", `${(i % 2) * 80}ms`);
    li.innerHTML = `
      <span class="tl-dot" aria-hidden="true"><i data-lucide="${item.icon}"></i></span>
      <div class="tl-card">
        <span class="tl-time"></span>
        <h3 class="tl-title"></h3>
        <p class="tl-desc"></p>
      </div>`;
    // textContent keeps any special characters in your text safe
    $(".tl-time", li).textContent = item.time;
    $(".tl-title", li).textContent = item.title;
    $(".tl-desc", li).textContent = item.desc;
    list.appendChild(li);
  });
}

/* ===================================================================== */
/*  12b. The 18 Traditions — 18 name boxes per tradition                   */
/* ===================================================================== */
function renderTraditions() {
  $$(".name-grid[data-tradition]").forEach((grid) => {
    const data = CONFIG.traditions[grid.dataset.tradition];
    if (!data) return;
    data.names.forEach((name, i) => {
      const li = document.createElement("li");
      li.className = "name-box reveal";
      li.style.setProperty("--d", `${(i % 6) * 60}ms`);
      li.innerHTML = `
        <span class="name-box__icon" aria-hidden="true"><i data-lucide="${data.icon}"></i></span>
        <span class="name-box__no"></span>
        <span class="name-box__name"></span>
        <span class="name-box__role"></span>`;
      $(".name-box__no", li).textContent =
        `No. ${String(i + 1).padStart(2, "0")}`;
      $(".name-box__name", li).textContent = name;
      const role = $(".name-box__role", li);
      if (data.role)
        role.textContent = `${data.role} ${i + 1} of ${data.names.length}`;
      else role.remove();
      grid.appendChild(li);
    });
  });
}

/* ===================================================================== */
/*  12c. Message from the celebrant — tap the sealed letter to read it      */
/* ===================================================================== */
function initLetter() {
  const gate = $("#letter-open");
  const wrap = $("#celebrant-letter");
  const fold = $("#letter-close");
  const delay = prefersReducedMotion ? 0 : 650;

  gate.addEventListener("click", () => {
    gate.setAttribute("aria-expanded", "true");
    gate.classList.add("is-opening");
    setTimeout(() => {
      gate.hidden = true;
      wrap.hidden = false;
      wrap.classList.add("is-unfolding");
      fold.focus({ preventScroll: true });
      wrap.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "start",
      });
    }, delay);
  });

  fold.addEventListener("click", () => {
    wrap.hidden = true;
    wrap.classList.remove("is-unfolding");
    gate.hidden = false;
    gate.classList.remove("is-opening");
    gate.setAttribute("aria-expanded", "false");
    gate.focus({ preventScroll: true });
    gate.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "center",
    });
  });
}

/* ===================================================================== */
/*  12d. Background music                                                  */
/* ===================================================================== */
function initMusic() {
  const audio = $("#bg-music");
  const btn = $("#music-toggle");
  const cfg = CONFIG.music || {};
  if (!cfg.src) {
    btn.hidden = true;
    return;
  }

  audio.src = cfg.src;
  audio.volume = 0;
  const target = Math.min(1, Math.max(0, cfg.volume ?? 0.45));
  let fadeTimer;
  let userPaused = safeStorage("get", "jfc-music") === "off"; // respect a guest who turned it off

  function setUI(playing) {
    btn.classList.toggle("is-playing", playing);
    btn.setAttribute("aria-pressed", String(playing));
    btn.setAttribute(
      "aria-label",
      playing ? "Pause background music" : "Play background music",
    );
  }

  function fadeTo(vol, then) {
    clearInterval(fadeTimer);
    fadeTimer = setInterval(() => {
      const step = 0.04 * Math.sign(vol - audio.volume);
      if (Math.abs(vol - audio.volume) <= 0.04) {
        audio.volume = vol;
        clearInterval(fadeTimer);
        if (then) then();
        return;
      }
      audio.volume = Math.min(1, Math.max(0, audio.volume + step));
    }, 60);
  }

  function play() {
    const attempt = audio.play();
    if (!attempt) return Promise.resolve(true);
    return attempt
      .then(() => {
        setUI(true);
        fadeTo(target);
        return true;
      })
      .catch(() => false);
  }
  function pause() {
    fadeTo(0, () => audio.pause());
    setUI(false);
  }

  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (audio.paused || btn.getAttribute("aria-pressed") === "false") {
      userPaused = false;
      safeStorage("set", "jfc-music", "on");
      play();
    } else {
      userPaused = true;
      safeStorage("set", "jfc-music", "off");
      pause();
    }
  });

  audio.addEventListener("error", () => {
    btn.hidden = true;
  }); // missing file → hide the button

  if (!cfg.autoplay || userPaused) return;

  // Try right away; if the browser blocks sound, start on the guest's first tap / key press.
  play().then((ok) => {
    if (ok) return;
    const startOnGesture = () => {
      events.forEach((ev) =>
        window.removeEventListener(ev, startOnGesture, true),
      );
      if (!userPaused) play();
    };
    const events = ["pointerdown", "keydown", "touchend"];
    events.forEach((ev) => window.addEventListener(ev, startOnGesture, true));
  });

  // Pause while the tab is hidden, resume when the guest returns.
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && !audio.paused) {
      audio.pause();
      audio.dataset.resume = "1";
    } else if (!document.hidden && audio.dataset.resume === "1") {
      audio.dataset.resume = "";
      play();
    }
  });
}

/* ===================================================================== */
/*  13. Gallery lightbox                                                   */
/* ===================================================================== */
function initGallery() {
  const items = $$(".gallery-item");
  const box = $("#lightbox");
  const img = $("#lb-img");
  const caption = $("#lb-caption");
  const counter = $("#lb-counter");
  let index = 0;
  let lastFocus = null;

  function show(i, animate = true) {
    index = (i + items.length) % items.length;
    const source = $("img", items[index]);
    const apply = () => {
      img.src = source.currentSrc || source.src;
      img.alt = source.alt;
      caption.textContent = items[index].dataset.caption || "";
      counter.textContent = `${index + 1} / ${items.length}`;
      img.classList.remove("is-swapping");
    };
    if (animate && !prefersReducedMotion) {
      img.classList.add("is-swapping");
      setTimeout(apply, 200);
    } else apply();
  }

  function open(i) {
    lastFocus = document.activeElement;
    show(i, false);
    box.hidden = false;
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => box.classList.add("is-open"));
    $(".lb-close", box).focus();
  }

  function close() {
    box.classList.remove("is-open");
    document.body.style.overflow = "";
    setTimeout(
      () => {
        box.hidden = true;
      },
      prefersReducedMotion ? 0 : 350,
    );
    if (lastFocus) lastFocus.focus();
  }

  items.forEach((item, i) => item.addEventListener("click", () => open(i)));
  box.addEventListener("click", (e) => {
    const action = e.target.closest("[data-lb]")?.dataset.lb;
    if (action === "close") close();
    else if (action === "prev") show(index - 1);
    else if (action === "next") show(index + 1);
    else if (e.target === box) close(); // click on the dark backdrop
  });
  document.addEventListener("keydown", (e) => {
    if (box.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(index - 1);
    if (e.key === "ArrowRight") show(index + 1);
    if (e.key === "Tab") {
      // keep focus inside the lightbox
      const focusables = $$("button", box);
      const first = focusables[0],
        lastEl = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        lastEl.focus();
      } else if (!e.shiftKey && document.activeElement === lastEl) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  // Swipe on touch screens
  let touchX = null;
  box.addEventListener(
    "touchstart",
    (e) => {
      touchX = e.changedTouches[0].clientX;
    },
    { passive: true },
  );
  box.addEventListener("touchend", (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50) show(index + (dx < 0 ? 1 : -1));
    touchX = null;
  });
}

/* ===================================================================== */
/*  14. FAQ accordion                                                      */
/* ===================================================================== */
function initFAQ() {
  $$(".faq-q").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      const open = !item.classList.contains("is-open");
      item.classList.toggle("is-open", open);
      btn.setAttribute("aria-expanded", String(open));
    });
  });
}

/* ===================================================================== */
/*  15. RSVP → Google Sheets (via Google Apps Script Web App)               */
/* ===================================================================== */
function initRSVP() {
  const form = $("#rsvp-form");
  const submitBtn = $("#rsvp-submit");
  const status = $("#rsvp-status");
  const endpoint = (CONFIG.rsvp.endpoint || "").trim();
  const configured = /^https:\/\/script\.google(usercontent)?\.com\//.test(
    endpoint,
  );
  let submitting = false;

  if (!configured) $("#rsvp-setup-notice").hidden = false;

  function setStatus(type, title, text) {
    const icon = {
      success: "circle-check",
      error: "circle-alert",
      info: "info",
    }[type];
    status.className = `form-status form-status--${type}`;
    status.innerHTML = `<i data-lucide="${icon}"></i><div><strong></strong><p></p></div>`;
    $("strong", status).textContent = title;
    $("p", status).textContent = text;
    status.hidden = false;
    refreshIcons();
  }

  function setLoading(on) {
    submitting = on;
    submitBtn.disabled = on;
    submitBtn.setAttribute("aria-busy", String(on));
    $(".btn-label", submitBtn).hidden = on;
    $(".btn-loading", submitBtn).hidden = !on;
  }

  function showError(fieldId, show) {
    const err = $(`#${fieldId}`);
    err.hidden = !show;
    err.closest(".field").classList.toggle("has-error", show);
  }

  function validate() {
    const name = form.fullName.value.trim().replace(/\s+/g, " ");
    const attendance = form.attendance.value; // RadioNodeList value
    const confirmed = form.confirm.checked;
    showError("err-name", name.length < 2);
    showError("err-attendance", !attendance);
    showError("err-confirm", !confirmed);
    const ok = name.length >= 2 && !!attendance && confirmed;
    if (!ok) {
      const firstBad =
        name.length < 2
          ? form.fullName
          : !attendance
            ? form.attendance[0]
            : form.confirm;
      firstBad.focus();
    }
    return ok ? { fullName: name, attendance } : null;
  }

  // Clear an error as soon as the guest fixes it
  form.addEventListener("input", (e) => {
    if (e.target.name === "fullName") showError("err-name", false);
    if (e.target.name === "attendance") showError("err-attendance", false);
    if (e.target.name === "confirm") showError("err-confirm", false);
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (submitting) return; // prevent double submissions
    status.hidden = true;

    const data = validate();
    if (!data) return;

    if (!configured) {
      setStatus(
        "error",
        "RSVP is not connected yet",
        "Your response was NOT sent. The site owner still needs to deploy the Google Apps Script and add its URL in script.js.",
      );
      return;
    }

    setLoading(true);
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20000);

    try {
      const payload = {
        fullName: data.fullName,
        attendance: data.attendance, // "yes" | "no"
        submittedAt: new Date().toISOString(), // the server also adds its own timestamp
        website: form.website.value, // honeypot
      };
      // text/plain avoids a CORS preflight, which Apps Script cannot answer.
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });
      if (!res.ok) throw new Error(`Server responded with ${res.status}`);
      const result = await res.json();
      if (result.status !== "success")
        throw new Error(result.message || "The RSVP could not be saved.");

      const first = data.fullName.split(" ")[0];
      if (data.attendance === "yes") {
        setStatus(
          "success",
          `Thank you, ${first}!`,
          "Your RSVP has been received. We can’t wait to celebrate this royal evening with you. ✦",
        );
      } else {
        setStatus(
          "success",
          `Thank you for letting us know, ${first}.`,
          "You will be dearly missed — your kind wishes mean the world to Jamilla.",
        );
      }
      form.reset();
    } catch (err) {
      const msg =
        err.name === "AbortError" ? "The request took too long." : err.message;
      setStatus(
        "error",
        "We couldn’t send your RSVP",
        `${msg} Please check your connection and try again, or contact the celebrant directly.`,
      );
    } finally {
      clearTimeout(timeout);
      setLoading(false);
    }
  });
}

/* ===================================================================== */
/*  Start everything                                                      */
/* ===================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  applyConfigText();
  renderProgram();
  renderTraditions();
  renderCalendar();
  refreshIcons();

  initNav();
  initReveal();
  initTilt();
  initParticles();
  initScrollEffects();
  initCountdown();
  initCalendarButtons();
  initVenue();
  initGallery();
  initFAQ();
  initRSVP();
  initLetter();
  initMusic();
  initGoldenGate();

  // Page-load entrance animation
  requestAnimationFrame(() => document.body.classList.add("is-loaded"));
});
