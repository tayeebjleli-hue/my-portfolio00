
/* ==========================================
   MOHAMED TAYEB JLELI — DIGITAL IDENTITY
   ULTIMATE HACKER PORTFOLIO + DATA UNIVERSE
   CINEMATIC SECURITY INTRO
========================================== */
"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;

  const introScreen = $("#introScreen");
  const portfolio = $("#portfolio");
  const initializeBtn = $("#initializeBtn");
  const skipIntro = $("#skipIntro");
  const securityStatus = $("#securityStatus");
  const progressBar = $("#progressBar");
  const progressPercent = $("#progressPercent");
  const introTerminalText = $("#introTerminalText");
  const soundToggle = $("#soundToggle");
  const soundIcon = $("#soundIcon");
  const matrixCanvas = $("#matrixCanvas");
  const cursorGlow = $("#cursorGlow");
  const customCursor = $("#customCursor");
  const menuToggle = $("#menuToggle");
  const navLinks = $("#navLinks");
  const commandOverlay = $("#commandOverlay");
  const commandInput = $("#commandInput");
  const commandOptions = $("#commandOptions");
  const closeCommand = $("#closeCommand");
  const backToTop = $("#backToTop");
  const typingText = $("#typingText");
  const profileCard = $("#profileCard");

  let introFinished = false;
  let introRunning = false;
  let introTransitioning = false;
  let portfolioStarted = false;
  let soundEnabled = true;
  let audioContext = null;
  let matrixRAF = 0;
  let sphereRAF = 0;
  let sphereResizeObserver = null;
  let introTimers = [];

  function introTimeout(callback, delay) {
    const timer = window.setTimeout(callback, delay);
    introTimers.push(timer);
    return timer;
  }

  function clearIntroTimers() {
    introTimers.forEach(timer => clearTimeout(timer));
    introTimers = [];
  }

  // AUDIO
  function initAudio() {
    if (!soundEnabled) return;

    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return;

    try {
      if (!audioContext) audioContext = new Audio();

      if (audioContext.state === "suspended") {
        audioContext.resume().catch(() => {});
      }
    } catch (_) {}
  }

  function tone(freq, duration = .05, volume = .015, type = "sine", delay = 0) {
    if (!soundEnabled || reducedMotion) return;

    initAudio();
    if (!audioContext) return;

    try {
      const osc = audioContext.createOscillator();
      const gain = audioContext.createGain();
      const start = audioContext.currentTime + delay;

      osc.type = type;
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(.0001, start);
      gain.gain.exponentialRampToValueAtTime(volume, start + .012);
      gain.gain.exponentialRampToValueAtTime(.0001, start + duration);

      osc.connect(gain);
      gain.connect(audioContext.destination);

      osc.start(start);
      osc.stop(start + duration + .02);
    } catch (_) {}
  }

  const clickSound = () => {
    tone(850, .05, .018, "square");
    tone(1250, .04, .01, "sine", .025);
  };

  const navSound = () => {
    tone(700, .06, .014);
    tone(1050, .07, .01, "sine", .04);
  };

  const accessSound = () => {
    [330, 490, 740, 990].forEach((f, i) => {
      tone(f, .18, .025, i === 0 ? "sawtooth" : "sine", i * .12);
    });
  };

  function updateSoundIcon() {
    if (!soundIcon || !soundToggle) return;

    soundIcon.textContent = soundEnabled ? "♫" : "×";

    soundToggle.setAttribute(
      "aria-label",
      soundEnabled ? "Turn sound off" : "Turn sound on"
    );

    soundToggle.title = soundEnabled ? "Sound ON" : "Sound OFF";
  }

  soundToggle?.addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    updateSoundIcon();

    if (soundEnabled) {
      initAudio();
      clickSound();
    }
  });

  updateSoundIcon();

  // MATRIX RAIN
  const matrixCtx = matrixCanvas?.getContext("2d");

  let matrixW = 0;
  let matrixH = 0;
  let drops = [];

  const glyphs = "01アイウエオカキクケコ<>[]{}";

  function resizeMatrix() {
    if (!matrixCanvas || !matrixCtx) return;

    const dpr = Math.min(devicePixelRatio || 1, 2);

    matrixW = innerWidth;
    matrixH = innerHeight;

    matrixCanvas.width = Math.round(matrixW * dpr);
    matrixCanvas.height = Math.round(matrixH * dpr);

    matrixCanvas.style.width = matrixW + "px";
    matrixCanvas.style.height = matrixH + "px";

    matrixCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    drops = Array.from(
      { length: Math.floor(matrixW / 19) },
      () => Math.random() * -45
    );
  }

  function drawMatrix() {
    matrixRAF = 0;

    if (!matrixCtx || document.hidden || reducedMotion) return;

    matrixCtx.fillStyle = "rgba(3,7,10,.075)";
    matrixCtx.fillRect(0, 0, matrixW, matrixH);

    matrixCtx.font = "12px monospace";

    drops.forEach((drop, i) => {
      const y = drop * 19;

      matrixCtx.fillStyle =
        Math.random() > .97
          ? "#fff"
          : "rgba(0,245,160,.75)";

      matrixCtx.fillText(
        glyphs[Math.floor(Math.random() * glyphs.length)],
        i * 19,
        y
      );

      if (y > matrixH && Math.random() > .975) {
        drops[i] = 0;
      }

      drops[i] += .25 + Math.random() * .4;
    });

    matrixRAF = requestAnimationFrame(drawMatrix);
  }

  function startMatrix() {
    if (!matrixRAF && !document.hidden && !reducedMotion) {
      matrixRAF = requestAnimationFrame(drawMatrix);
    }
  }

  function stopMatrix() {
    if (matrixRAF) cancelAnimationFrame(matrixRAF);
    matrixRAF = 0;
  }

  resizeMatrix();
  startMatrix();

  addEventListener("resize", resizeMatrix, { passive: true });

  // CINEMATIC HACKER INTRO
  const introMessages = [
    "SCANNING DIGITAL IDENTITY...",
    "ESTABLISHING ENCRYPTED CONNECTION...",
    "BYPASSING SECURITY FIREWALL...",
    "VERIFYING ACCESS AUTHORIZATION...",
    "LOADING PERSONAL ENVIRONMENT...",
    "IDENTITY VERIFIED. ACCESS APPROVED."
  ];

  const introSteps = [
    { progress: 12, status: "INITIALIZING SYSTEM", message: introMessages[0] },
    { progress: 29, status: "ENCRYPTING CONNECTION", message: introMessages[1] },
    { progress: 48, status: "FIREWALL CHECK", message: introMessages[2] },
    { progress: 68, status: "VERIFYING IDENTITY", message: introMessages[3] },
    { progress: 87, status: "LOADING ENVIRONMENT", message: introMessages[4] },
    { progress: 100, status: "IDENTITY VERIFIED", message: introMessages[5] }
  ];

  function setProgress(value, message) {
    if (progressBar) {
      progressBar.style.width = value + "%";
    }

    if (progressPercent) {
      progressPercent.textContent = value + "%";
    }

    if (securityStatus) {
      securityStatus.textContent = message;
    }
  }

  function revealPortfolio() {
    if (introTransitioning) return;

    introTransitioning = true;
    introFinished = true;
    introRunning = false;

    clearIntroTimers();

    if (initializeBtn) {
      initializeBtn.disabled = true;

      const label = $(".btn-text", initializeBtn);

      if (label) label.textContent = "ACCESS GRANTED";
    }

    if (introTerminalText) {
      introTerminalText.textContent =
        "IDENTITY VERIFIED. WELCOME, TAYEB.";
    }

    setProgress(100, "ACCESS GRANTED");

    introScreen?.classList.remove("initializing");
    introScreen?.classList.add("access-approved");

    accessSound();

    portfolio?.classList.remove("hidden");

    startPortfolio();

    introTimeout(() => {
      introScreen?.classList.add("exit");
      document.body.classList.remove("intro-active");
    }, reducedMotion ? 0 : 850);

    introTimeout(() => {
      if (introScreen) {
        introScreen.style.display = "none";
      }

      introScreen?.classList.remove(
        "initializing",
        "access-approved"
      );

      introTransitioning = false;
    }, reducedMotion ? 50 : 1900);
  }

  function finishIntro() {
    if (introFinished) return;

    clearIntroTimers();

    introRunning = false;

    revealPortfolio();
  }

  function startIntro() {
    if (introRunning || introFinished) return;

    introRunning = true;

    initAudio();
    clickSound();

    introScreen?.classList.remove("exit", "access-approved");
    introScreen?.classList.add("initializing");

    if (initializeBtn) {
      initializeBtn.disabled = true;

      const label = $(".btn-text", initializeBtn);

      if (label) label.textContent = "INITIALIZING...";
    }

    if (skipIntro) {
      skipIntro.disabled = false;
    }

    if (reducedMotion) {
      finishIntro();
      return;
    }

    setProgress(0, "CONNECTING TO SECURE SYSTEM...");

    if (introTerminalText) {
      introTerminalText.textContent =
        "BOOT SEQUENCE STARTED...";
    }

    introTimeout(() => {
      tone(420, .12, .018, "sawtooth");
    }, 180);

    introSteps.forEach((step, index) => {
      introTimeout(() => {
        if (introFinished || !introRunning) return;

        setProgress(step.progress, step.status);

        if (introTerminalText) {
          introTerminalText.textContent = step.message;
        }

        tone(
          480 + index * 95,
          .075,
          .016,
          index === 5 ? "sine" : "square"
        );

        if (index === 2) {
          tone(180, .22, .018, "sawtooth", .08);
        }

        if (index === 5) {
          introTimeout(() => {
            if (!introFinished) {
              revealPortfolio();
            }
          }, 700);
        }
      }, 450 + index * 650);
    });
  }

  initializeBtn?.addEventListener("click", startIntro);

  skipIntro?.addEventListener("click", () => {
    if (introFinished) return;

    clickSound();
    finishIntro();
  });

  // TYPING ROLE
  const roles = [
    "Aspiring Data Engineer",
    "Web Developer",
    "Technology Enthusiast",
    "Future Software Engineer",
    "AI & Data Explorer"
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let deleting = false;
  let typingTimer = 0;

  function typeRole() {
    if (!typingText || !portfolioStarted || document.hidden) return;

    const role = roles[roleIndex];

    if (!deleting) {
      charIndex++;

      typingText.textContent = role.slice(0, charIndex);

      if (charIndex >= role.length) {
        deleting = true;
        typingTimer = setTimeout(typeRole, 1500);
        return;
      }

      typingTimer = setTimeout(typeRole, 75);
    } else {
      charIndex--;

      typingText.textContent = role.slice(0, charIndex);

      if (charIndex <= 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        typingTimer = setTimeout(typeRole, 350);
        return;
      }

      typingTimer = setTimeout(typeRole, 35);
    }
  }

  // REVEAL ON SCROLL
  function initReveal() {
    const items = $$(".reveal");

    if (!("IntersectionObserver" in window) || reducedMotion) {
      items.forEach(el => el.classList.add("visible"));
      return;
    }

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    }, {
      threshold: .12,
      rootMargin: "0px 0px -35px 0px"
    });

    items.forEach(el => observer.observe(el));
  }

  // INTERACTIVE 3D DATA UNIVERSE
  function initDataUniverse() {
    const canvas = $("#dataSphere");
    const wrap = canvas?.closest(".data-sphere-wrap");
    const nodes = $$(".tech-node", wrap || document);

    if (!canvas || !wrap) return;

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    const labels = [
      "PYTHON",
      "SQL",
      "JAVASCRIPT",
      "NODE.JS",
      "AI",
      "MONGODB",
      "DATA ENGINEERING",
      "GIT"
    ];

    const nodeData = labels.map((label, i) => {
      const y = 1 - (i / (labels.length - 1)) * 2;
      const radius = Math.sqrt(1 - y * y);
      const angle = Math.PI * (3 - Math.sqrt(5)) * i;

      return {
        x: Math.cos(angle) * radius,
        y,
        z: Math.sin(angle) * radius,
        label
      };
    });

    const dots = [];
    const count = 125;

    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const a = Math.PI * (3 - Math.sqrt(5)) * i;

      dots.push({
        x: Math.cos(a) * r,
        y,
        z: Math.sin(a) * r,
        size: .7 + Math.random() * 1.3
      });
    }

    let w = 0;
    let h = 0;
    let rotation = 0;
    let last = 0;

    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    let radius = 145;

    const reduced = reducedMotion;

    function resize() {
      const rect = wrap.getBoundingClientRect();
      const dpr = Math.min(devicePixelRatio || 1, 2);

      w = rect.width;
      h = rect.height;

      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      radius = Math.min(w, h) * .34;
    }

    function rotate(p, ry, rx) {
      const cy = Math.cos(ry);
      const sy = Math.sin(ry);
      const cx = Math.cos(rx);
      const sx = Math.sin(rx);

      const x = p.x * cy - p.z * sy;
      const z = p.x * sy + p.z * cy;

      return {
        x,
        y: p.y * cx - z * sx,
        z: p.y * sx + z * cx
      };
    }

    function project(p) {
      const q = rotate(
        p,
        rotation + mouseX * .35,
        Math.sin(rotation * .7) * .18 + mouseY * .22
      );

      const scale = 390 / (390 - q.z * radius);

      return {
        x: w / 2 + q.x * radius * scale,
        y: h / 2 + q.y * radius * scale,
        z: q.z,
        scale
      };
    }

    function draw(timestamp = 0) {
      sphereRAF = 0;

      if (!portfolioStarted || document.hidden) return;

      sphereRAF = requestAnimationFrame(draw);

      if (timestamp - last < 30) return;

      last = timestamp;

      rotation += reduced ? 0 : .003;

      mouseX += (targetX - mouseX) * .035;
      mouseY += (targetY - mouseY) * .035;

      ctx.clearRect(0, 0, w, h);

      const cx = w / 2;
      const cy = h / 2;

      const halo = ctx.createRadialGradient(
        cx, cy, 5,
        cx, cy, radius * 1.4
      );

      halo.addColorStop(0, "rgba(0,245,160,.08)");
      halo.addColorStop(.6, "rgba(0,200,255,.025)");
      halo.addColorStop(1, "rgba(0,0,0,0)");

      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.4, 0, Math.PI * 2);
      ctx.fill();

      const projected = dots.map(p => ({
        ...project(p),
        size: p.size
      }));

      // Network connections
      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const a = projected[i];
          const b = projected[j];

          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d = Math.hypot(dx, dy);

          if (d < 38) {
            ctx.strokeStyle =
              `rgba(0,245,160,${(1 - d / 38) * Math.max(.03, (a.z + b.z + 2) / 4) * .42})`;

            ctx.lineWidth = .7;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Glowing particles
      projected.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(.5, p.size), 0, Math.PI * 2);

        ctx.fillStyle =
          `rgba(0,255,180,${Math.max(.15, (p.z + 1) / 2)})`;

        ctx.shadowBlur = 7;
        ctx.shadowColor = "#00f5a0";
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      // Orbit ring
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-rotation * .5);

      ctx.beginPath();
      ctx.ellipse(
        0, 0,
        radius * 1.12,
        radius * .36,
        0, 0, Math.PI * 2
      );

      ctx.strokeStyle = "rgba(0,200,255,.25)";
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();

      // Skill nodes orbit the sphere
      const nodePositions = nodeData.map(p => project(p));

      nodePositions.forEach((p, i) => {
        const node = nodes.find(
          el => el.dataset.tech === labels[i]
        );

        if (!node) return;

        const visible = p.z > -.72;

        node.classList.toggle("is-visible", visible);
        node.classList.toggle("is-front", p.z > .25);

        const scale = Math.max(
          .68,
          Math.min(1.05, .78 + (p.z + 1) * .14)
        );

        node.style.left = p.x + "px";
        node.style.top = p.y + "px";

        node.style.transform =
          `translate(-50%,-50%) scale(${scale})`;

        node.style.zIndex = String(
          Math.round((p.z + 1) * 10)
        );

        node.style.opacity = visible
          ? String(.35 + Math.max(0, p.z) * .65)
          : "0";
      });

      // Connections between technology nodes
      ctx.save();
      ctx.setLineDash([2, 5]);

      nodePositions.forEach((p, i) => {
        const next = nodePositions[
          (i + 1) % nodePositions.length
        ];

        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(next.x, next.y);

        ctx.strokeStyle = "rgba(0,200,255,.18)";
        ctx.lineWidth = .8;
        ctx.stroke();
      });

      ctx.restore();

      // Central glowing core
      const core = ctx.createRadialGradient(
        cx, cy, 0,
        cx, cy, 25
      );

      core.addColorStop(0, "rgba(255,255,255,.8)");
      core.addColorStop(.25, "rgba(0,245,160,.35)");
      core.addColorStop(1, "rgba(0,245,160,0)");

      ctx.fillStyle = core;
      ctx.beginPath();
      ctx.arc(cx, cy, 25, 0, Math.PI * 2);
      ctx.fill();
    }

    wrap.addEventListener("pointermove", e => {
      const rect = wrap.getBoundingClientRect();

      targetX = (
        (e.clientX - rect.left) / rect.width - .5
      ) * 1.3;

      targetY = (
        (e.clientY - rect.top) / rect.height - .5
      ) * 1.0;
    });

    wrap.addEventListener("pointerleave", () => {
      targetX = 0;
      targetY = 0;
    });

    resize();

    if ("ResizeObserver" in window) {
      sphereResizeObserver = new ResizeObserver(resize);
      sphereResizeObserver.observe(wrap);
    } else {
      addEventListener("resize", resize, { passive: true });
    }

    if (!sphereRAF) {
      sphereRAF = requestAnimationFrame(draw);
    }
  }

  // PROFILE CARD 3D TILT
  if (profileCard && finePointer && !reducedMotion) {
    profileCard.addEventListener("pointermove", e => {
      const r = profileCard.getBoundingClientRect();

      const x = (e.clientX - r.left) / r.width - .5;
      const y = (e.clientY - r.top) / r.height - .5;

      profileCard.style.transform =
        `rotateY(${-8 + x * 16}deg) rotateX(${3 - y * 14}deg) translateY(-4px)`;
    });

    profileCard.addEventListener("pointerleave", () => {
      profileCard.style.transform =
        "rotateY(-8deg) rotateX(3deg)";
    });
  }

  // CURSOR + HOVER SOUND
  if (finePointer) {
    document.addEventListener("pointermove", e => {
      if (customCursor) {
        customCursor.style.left = e.clientX + "px";
        customCursor.style.top = e.clientY + "px";
      }

      if (cursorGlow) {
        cursorGlow.style.left = e.clientX + "px";
        cursorGlow.style.top = e.clientY + "px";
      }
    }, { passive: true });

    $$("a,button,.skill-card,.project-card").forEach(el => {
      el.addEventListener("pointerenter", () => {
        customCursor?.classList.add("hovering");
      });

      el.addEventListener("pointerleave", () => {
        customCursor?.classList.remove("hovering");
      });
    });
  }

  // MOBILE MENU
  function closeMobileMenu() {
    navLinks?.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
  }

  menuToggle?.addEventListener("click", () => {
    const opened = navLinks?.classList.toggle("open");

    menuToggle.setAttribute(
      "aria-expanded",
      String(Boolean(opened))
    );

    clickSound();
  });

  $$(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
      closeMobileMenu();
      navSound();
    });
  });

  // ACTIVE SECTION
  const sections = $$("main section[id]");
  const navItems = $$(".nav-link");

  function updateActiveNav() {
    let current = "home";

    sections.forEach(section => {
      if (scrollY >= section.offsetTop - 160) {
        current = section.id;
      }
    });

    navItems.forEach(link => {
      link.classList.toggle(
        "active",
        link.getAttribute("href") === "#" + current
      );
    });
  }

  // COMMAND PALETTE
  function filterCommands(query = "") {
    if (!commandOptions) return;

    const q = query.toLowerCase().trim();

    $$("button", commandOptions).forEach(btn => {
      btn.style.display =
        btn.textContent.toLowerCase().includes(q)
          ? "flex"
          : "none";
    });
  }

  function closePalette() {
    commandOverlay?.classList.remove("open");
  }

  function openPalette() {
    if (!commandOverlay) return;

    commandOverlay.classList.add("open");

    if (commandInput) {
      commandInput.value = "";
      filterCommands();

      setTimeout(() => commandInput.focus(), 80);
    }

    clickSound();
  }

  function goTo(target) {
    const destination = document.getElementById(target);

    if (!destination) return;

    closePalette();
    closeMobileMenu();

    destination.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
      block: "start"
    });

    navSound();
  }

  commandInput?.addEventListener("input", e => {
    filterCommands(e.target.value);
  });

  commandInput?.addEventListener("keydown", e => {
    if (e.key === "Enter") {
      const button = $$(
        "button",
        commandOptions || document
      ).find(b => b.style.display !== "none");

      if (button) goTo(button.dataset.target);
    }
  });

  $$("button", commandOptions || document)
    .filter(b => b.dataset.target)
    .forEach(btn => {
      btn.addEventListener("click", () => {
        goTo(btn.dataset.target);
      });
    });

  closeCommand?.addEventListener("click", closePalette);

  commandOverlay?.addEventListener("click", e => {
    if (e.target === commandOverlay) {
      closePalette();
    }
  });

  document.addEventListener("keydown", e => {
    if (
      (e.ctrlKey || e.metaKey) &&
      e.key.toLowerCase() === "k"
    ) {
      e.preventDefault();

      commandOverlay?.classList.contains("open")
        ? closePalette()
        : openPalette();
    }

    if (e.key === "Escape") {
      closePalette();
      closeMobileMenu();
    }
  });

  // BACK TO TOP + SCROLL
  backToTop?.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? "auto" : "smooth"
    });

    navSound();
  });

  let scrollPending = false;

  addEventListener("scroll", () => {
    if (scrollPending) return;

    scrollPending = true;

    requestAnimationFrame(() => {
      updateActiveNav();

      backToTop?.classList.toggle(
        "show",
        scrollY > 500
      );

      scrollPending = false;
    });
  }, { passive: true });

  // CURRENT YEAR
  const year = new Date().getFullYear();

  if ($("#currentYear")) {
    $("#currentYear").textContent = year;
  }

  if ($("#introYear")) {
    $("#introYear").textContent = year;
  }

  // START PORTFOLIO
  function startPortfolio() {
    if (portfolioStarted) return;

    portfolioStarted = true;

    initReveal();
    initDataUniverse();
    updateActiveNav();

    $$("#home .reveal").forEach(el => {
      el.classList.add("visible");
    });

    if (reducedMotion && typingText) {
      typingText.textContent = roles[0];
    } else {
      typeRole();
    }
  }

  // VISIBILITY
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stopMatrix();

      if (sphereRAF) {
        cancelAnimationFrame(sphereRAF);
      }

      sphereRAF = 0;
      clearTimeout(typingTimer);
    } else {
      startMatrix();

      if (portfolioStarted) {
        if (!sphereRAF) {
          sphereRAF = requestAnimationFrame(() => {
            /* Animation resumes on next frame. */
          });
        }

        typeRole();
      }
    }
  });

  // START IMMEDIATELY IF INTRO IS ABSENT
  if (!introScreen) {
    portfolio?.classList.remove("hidden");
    document.body.classList.remove("intro-active");
    startPortfolio();
  }
});
