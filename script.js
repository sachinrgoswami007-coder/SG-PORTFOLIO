/* ==========================================================================
   Sachin Rajendra Goswami - Portfolio Interactive Script & Scroll Animations
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* --------------------------------------------------------------------------
     1. Background Canvas Particle Mesh & Scroll-Accelerated Gear Wheels
     -------------------------------------------------------------------------- */
  const canvas = document.getElementById('particle-canvas');
  let scrollSpeedFactor = 0;
  let lastScrollY = window.scrollY;

  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width, height;
    let particles = [];

    function resizeCanvas() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    class Particle {
      constructor() {
        this.reset();
      }

      reset() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.4;
        this.vy = (Math.random() - 0.5) * 0.4;
        this.radius = Math.random() * 2 + 0.5;
        this.alpha = Math.random() * 0.5 + 0.2;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(99, 102, 241, ${this.alpha})`;
        ctx.fill();
      }
    }

    const particleCount = Math.min(Math.floor(window.innerWidth / 20), 60);
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    // Animated Canvas Gear Wheels
    let gearAngle = 0;

    function drawCanvasGear(x, y, radius, teeth, toothDepth, angle, color) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.beginPath();

      const outerRadius = radius + toothDepth;
      const innerRadius = radius - toothDepth;
      const numPoints = teeth * 4;

      for (let i = 0; i < numPoints; i++) {
        const a = (i / numPoints) * Math.PI * 2;
        let r = radius;
        const mod = i % 4;
        if (mod === 0 || mod === 1) {
          r = outerRadius;
        } else {
          r = innerRadius;
        }
        const px = Math.cos(a) * r;
        const py = Math.sin(a) * r;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }

      ctx.closePath();
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Inner hub circle
      ctx.beginPath();
      ctx.arc(0, 0, radius * 0.45, 0, Math.PI * 2);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(0, 0, radius * 0.18, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();

      ctx.restore();
    }

    function animateParticles() {
      ctx.clearRect(0, 0, width, height);

      // Gear rotation speed scales with scroll speed
      const baseSpeed = 0.003;
      gearAngle += baseSpeed + (scrollSpeedFactor * 0.001);
      scrollSpeedFactor *= 0.92; // Decay speed boost

      // Draw background gear wheels
      drawCanvasGear(width * 0.88, height * 0.22, 100, 12, 12, gearAngle, 'rgba(6, 182, 212, 0.35)');
      drawCanvasGear(width * 0.88 + 145, height * 0.22 + 105, 65, 8, 8, -gearAngle * 1.54, 'rgba(16, 185, 129, 0.3)');
      drawCanvasGear(width * 0.1, height * 0.78, 120, 14, 14, -gearAngle * 0.8, 'rgba(99, 102, 241, 0.3)');
      drawCanvasGear(width * 0.1 + 175, height * 0.78 - 90, 75, 9, 9, gearAngle * 1.28, 'rgba(236, 72, 153, 0.25)');

      // Draw particles & connect lines
      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();

        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(99, 102, 241, ${0.15 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }

      requestAnimationFrame(animateParticles);
    }

    animateParticles();
  }

  /* --------------------------------------------------------------------------
     2. Navbar Scroll Effects, Progress Bar & Parallax Gear Rotation
     -------------------------------------------------------------------------- */
  const navbar = document.getElementById('navbar');
  const scrollProgress = document.getElementById('scroll-progress');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section');
  const gearRight = document.getElementById('gear-right');
  const gearLeft = document.getElementById('gear-left');

  window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;
    const deltaY = Math.abs(currentScrollY - lastScrollY);
    scrollSpeedFactor = Math.min(deltaY, 40);
    lastScrollY = currentScrollY;

    // Scroll progress bar
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    if (scrollProgress) scrollProgress.style.width = scrolled + '%';

    // Parallax Gear Rotation on Scroll
    if (gearRight) {
      gearRight.style.transform = `rotate(${currentScrollY * 0.15}deg)`;
    }
    if (gearLeft) {
      gearLeft.style.transform = `rotate(${-currentScrollY * 0.12}deg)`;
    }

    // Sticky navbar glass
    if (currentScrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Active nav link spy
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      if (currentScrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });

  // Mobile Hamburger Toggle
  const hamburger = document.getElementById('hamburger');
  const navLinksContainer = document.getElementById('nav-links');

  if (hamburger && navLinksContainer) {
    hamburger.addEventListener('click', () => {
      navLinksContainer.classList.toggle('open');
      const icon = hamburger.querySelector('i');
      if (navLinksContainer.classList.contains('open')) {
        icon.className = 'fa-solid fa-xmark';
      } else {
        icon.className = 'fa-solid fa-bars';
      }
    });

    // Close menu when clicking link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navLinksContainer.classList.remove('open');
        hamburger.querySelector('i').className = 'fa-solid fa-bars';
      });
    });
  }

  /* --------------------------------------------------------------------------
     3. IntersectionObserver Scroll Reveal Animations
     -------------------------------------------------------------------------- */
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: "0px 0px -50px 0px"
  });

  revealElements.forEach(el => revealObserver.observe(el));

  /* --------------------------------------------------------------------------
     4. Animated Stat Counters
     -------------------------------------------------------------------------- */
  const statNums = document.querySelectorAll('.stat-num');
  let animatedStats = false;

  function runCounters() {
    statNums.forEach(counter => {
      const target = +counter.getAttribute('data-target');
      let current = 0;
      const timer = setInterval(() => {
        current += Math.max(1, Math.ceil(target / 25));
        if (current >= target) {
          counter.innerText = target;
          clearInterval(timer);
        } else {
          counter.innerText = current;
        }
      }, 40);
    });
  }

  // Trigger when hero is visible
  const heroSection = document.getElementById('hero');
  if (heroSection) {
    const heroObserver = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !animatedStats) {
        runCounters();
        animatedStats = true;
      }
    }, { threshold: 0.2 });
    heroObserver.observe(heroSection);
  }

  /* --------------------------------------------------------------------------
     5. Project Category Filter
     -------------------------------------------------------------------------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const categories = card.getAttribute('data-category');
        if (filterValue === 'all' || (categories && categories.includes(filterValue))) {
          card.style.display = 'flex';
          card.style.animation = 'fadeIn 0.4s ease forwards';
          card.classList.add('active');
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  /* --------------------------------------------------------------------------
     6. Interactive AI Health Report Analyzer Demo (Hackathon Simulator)
     -------------------------------------------------------------------------- */
  const reportDatasets = {
    blood: {
      name: "Complete Blood Count (CBC) - Diagnostic Panel",
      overallStatus: "NORMAL",
      statusClass: "status-normal",
      parameters: [
        { name: "Hemoglobin (Hb)", val: "15.2 g/dL", range: "13.5 - 17.5 g/dL", status: "Normal", class: "status-normal" },
        { name: "Total Leukocyte (WBC)", val: "7,400 /µL", range: "4,500 - 11,000 /µL", status: "Normal", class: "status-normal" },
        { name: "Platelet Count", val: "260,000 /µL", range: "150,000 - 450,000 /µL", status: "Normal", class: "status-normal" },
        { name: "RBC Count", val: "5.1 M/µL", range: "4.3 - 5.9 M/µL", status: "Normal", class: "status-normal" }
      ],
      advice: [
        { icon: "fa-glass-water", text: "Maintain optimal hydration (2.5 to 3 Liters daily) for healthy hemoglobin oxygen transport." },
        { icon: "fa-apple-whole", text: "Include iron-rich foods like spinach, lentils, and pomegranate in your weekly diet." },
        { icon: "fa-person-running", text: "Regular moderate aerobic exercise (30 mins/day) supports optimal blood cell generation." }
      ],
      chartData: {
        labels: ["May 2025", "Nov 2025", "Feb 2026", "Current"],
        datasets: [
          {
            label: "Hemoglobin (g/dL)",
            data: [14.1, 14.8, 15.0, 15.2],
            borderColor: '#10b981',
            backgroundColor: 'rgba(16, 185, 129, 0.1)',
            tension: 0.3,
            fill: true
          }
        ]
      }
    },
    lipid: {
      name: "Lipid Profile & Cardio Risk Assessment",
      overallStatus: "NEEDS ATTENTION",
      statusClass: "status-attention",
      parameters: [
        { name: "Total Cholesterol", val: "215 mg/dL", range: "< 200 mg/dL", status: "Needs Attention", class: "status-attention" },
        { name: "Triglycerides", val: "185 mg/dL", range: "< 150 mg/dL", status: "Needs Attention", class: "status-attention" },
        { name: "HDL (Good Cholesterol)", val: "48 mg/dL", range: "> 40 mg/dL", status: "Normal", class: "status-normal" },
        { name: "LDL (Bad Cholesterol)", val: "130 mg/dL", range: "< 100 mg/dL", status: "Needs Attention", class: "status-attention" }
      ],
      advice: [
        { icon: "fa-ban", text: "Limit fried foods, trans fats, and midnight carbohydrate snacks to reduce LDL & triglycerides." },
        { icon: "fa-fish", text: "Increase Omega-3 fatty acids intake (walnuts, flaxseeds, fish oil)." },
        { icon: "fa-heart-pulse", text: "Incorporate 45 minutes of brisk cardio daily to boost HDL cholesterol level." }
      ],
      chartData: {
        labels: ["May 2025", "Nov 2025", "Feb 2026", "Current"],
        datasets: [
          {
            label: "Total Cholesterol (mg/dL)",
            data: [185, 195, 205, 215],
            borderColor: '#f59e0b',
            backgroundColor: 'rgba(245, 158, 11, 0.1)',
            tension: 0.3,
            fill: true
          }
        ]
      }
    },
    diabetic: {
      name: "HbA1c & Fasting Glucose Health Check",
      overallStatus: "SERIOUS - CONSULT DOCTOR",
      statusClass: "status-serious",
      parameters: [
        { name: "Fasting Blood Sugar", val: "142 mg/dL", range: "70 - 99 mg/dL", status: "Serious", class: "status-serious" },
        { name: "Post-Prandial (PP)", val: "198 mg/dL", range: "< 140 mg/dL", status: "Serious", class: "status-serious" },
        { name: "HbA1c (3-Month Avg)", val: "6.9 %", range: "< 5.7 %", status: "Serious (Diabetic Range)", class: "status-serious" }
      ],
      advice: [
        { icon: "fa-user-doctor", text: "Medical Consultation Recommended: Please share this report with a qualified physician." },
        { icon: "fa-bowl-food", text: "Adopt a Low-Glycemic Index (GI) dietary regime; cut refined sugars and late-night heavy meals." },
        { icon: "fa-person-walking", text: "Post-meal 15-minute light walks help reduce immediate blood glucose spikes." }
      ],
      chartData: {
        labels: ["May 2025", "Nov 2025", "Feb 2026", "Current"],
        datasets: [
          {
            label: "Fasting Sugar (mg/dL)",
            data: [110, 125, 135, 142],
            borderColor: '#ef4444',
            backgroundColor: 'rgba(239, 68, 68, 0.1)',
            tension: 0.3,
            fill: true
          }
        ]
      }
    }
  };

  let currentChart = null;

  function renderHealthChart(chartData) {
    const ctx = document.getElementById('healthChart');
    if (!ctx) return;

    if (currentChart) {
      currentChart.destroy();
    }

    currentChart = new Chart(ctx, {
      type: 'line',
      data: chartData,
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            labels: { color: '#cbd5e1', font: { family: 'Plus Jakarta Sans' } }
          }
        },
        scales: {
          x: {
            ticks: { color: '#94a3b8' },
            grid: { color: 'rgba(255, 255, 255, 0.05)' }
          },
          y: {
            ticks: { color: '#94a3b8' },
            grid: { color: 'rgba(255, 255, 255, 0.05)' }
          }
        }
      }
    });
  }

  function loadReportDemo(reportKey) {
    const data = reportDatasets[reportKey];
    if (!data) return;

    const loadingOverlay = document.getElementById('demo-loading');
    if (loadingOverlay) loadingOverlay.classList.remove('hidden');

    setTimeout(() => {
      if (loadingOverlay) loadingOverlay.classList.add('hidden');

      // Update Overall Status Badge
      const statusBadge = document.getElementById('overall-status-badge');
      if (statusBadge) {
        statusBadge.innerText = data.overallStatus;
        statusBadge.className = `score-badge ${data.statusClass}`;
      }

      // Populate Extracted Parameters Table
      const tbody = document.getElementById('extracted-rows');
      if (tbody) {
        tbody.innerHTML = data.parameters.map(p => `
          <tr>
            <td><strong>${p.name}</strong></td>
            <td><span class="val-badge">${p.val}</span></td>
            <td>${p.range}</td>
            <td><span class="score-badge ${p.class}">${p.status}</span></td>
          </tr>
        `).join('');
      }

      // Populate AI Advice Content
      const adviceContainer = document.getElementById('advice-content');
      if (adviceContainer) {
        adviceContainer.innerHTML = data.advice.map(a => `
          <div class="advice-item">
            <i class="fa-solid ${a.icon}"></i>
            <span>${a.text}</span>
          </div>
        `).join('');
      }

      // Render Graph
      renderHealthChart(data.chartData);

    }, 600);
  }

  // Sample report selector buttons
  const sampleBtns = document.querySelectorAll('.sample-btn');
  sampleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      sampleBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const reportKey = btn.getAttribute('data-report');
      loadReportDemo(reportKey);
    });
  });

  // Run OCR button trigger
  const runOcrBtn = document.getElementById('run-ocr-btn');
  if (runOcrBtn) {
    runOcrBtn.addEventListener('click', () => {
      const activeBtn = document.querySelector('.sample-btn.active');
      const reportKey = activeBtn ? activeBtn.getAttribute('data-report') : 'blood';
      loadReportDemo(reportKey);
    });
  }

  // Patient profile selector change listener
  const patientSelect = document.getElementById('patient-select');
  if (patientSelect) {
    patientSelect.addEventListener('change', (e) => {
      const nameHeader = document.getElementById('dr-name');
      const detailsHeader = document.getElementById('dr-details');
      const val = e.target.value;

      if (val === 'p1') {
        if (nameHeader) nameHeader.innerText = "Patient: Sachin Rajendra Goswami";
        if (detailsHeader) detailsHeader.innerText = "Age: 21 | Gender: Male | Report Date: Today";
      } else if (val === 'p2') {
        if (nameHeader) nameHeader.innerText = "Patient: Sample Patient A";
        if (detailsHeader) detailsHeader.innerText = "Age: 45 | Gender: Female | Report Date: Today";
      } else {
        if (nameHeader) nameHeader.innerText = "Patient: Sample Patient B";
        if (detailsHeader) detailsHeader.innerText = "Age: 58 | Gender: Male | Report Date: Today";
      }

      const activeBtn = document.querySelector('.sample-btn.active');
      const reportKey = activeBtn ? activeBtn.getAttribute('data-report') : 'blood';
      loadReportDemo(reportKey);
    });
  }

  // Reminder button setup
  const setReminderBtn = document.getElementById('set-reminder-btn');
  const reminderToast = document.getElementById('reminder-toast');
  if (setReminderBtn && reminderToast) {
    setReminderBtn.addEventListener('click', () => {
      reminderToast.classList.remove('hidden');
      setTimeout(() => {
        reminderToast.classList.add('hidden');
      }, 5000);
    });
  }

  // Initial load of default blood report demo
  loadReportDemo('blood');

  /* --------------------------------------------------------------------------
     7. Modal Deep-Dives for Projects
     -------------------------------------------------------------------------- */
  const modalBackdrop = document.getElementById('modal-backdrop');
  const modalContent = document.getElementById('modal-content');
  const modalClose = document.getElementById('modal-close');

  const modalData = {
    'modal-health': {
      title: "AI-Powered Digital Health Report Analyzer & Tracker",
      tag: "HACKATHON INNOVATION #1 • HEALTHTECH • PYTHON / OCR / ML",
      body: `
        <p><strong>Problem Overview:</strong> Healthcare test reports are currently stored as paper documents or scattered across different digital portals. Patients struggle to track historical changes, understand complex lab reference ranges, or get timely alerts for follow-up testing.</p>
        <h4>Key Features & Technical Architecture:</h4>
        <ul>
          <li><strong>Patient Profile Management:</strong> Captures demographics (age, gender, height, weight, chronic conditions).</li>
          <li><strong>OCR Data Extraction:</strong> Uses computer vision / optical character recognition to extract numeric test values directly from uploaded lab PDFs & photographs.</li>
          <li><strong>Dynamic Reference Matching:</strong> Compares extracted values against age/gender-specific standard clinical reference ranges.</li>
          <li><strong>3-Tier Status Classification:</strong> Categorizes results into <em>Normal</em>, <em>Needs Attention</em>, and <em>Serious (Medical Consultation Recommended)</em> with visual highlights.</li>
          <li><strong>Time-Series Health Dashboard:</strong> Plots health parameter history over time using Chart.js to identify trends before severe conditions occur.</li>
          <li><strong>AI Lifestyle Advisor:</strong> Provides actionable dietary, exercise, hydration, and sleep tips tailored to report outputs (with explicit medical disclaimers).</li>
          <li><strong>Smart Follow-Up Reminders:</strong> Schedules automatic push/email notifications for recurring lab tests.</li>
        </ul>
      `
    },
    'modal-latenight': {
      title: "Intelligent Late-Night Eating & Lifestyle Habit Tracker",
      tag: "HACKATHON INNOVATION #2 • PREVENTIVE HEALTH • BEHAVIORAL AI",
      body: `
        <p><strong>Problem Statement:</strong> Late-night eating is strongly linked to Non-Communicable Diseases (NCDs) like obesity, diabetes, and heart disease. However, there is currently no intelligent system that tracks and analyzes these habits.</p>
        <p style="color: #ec4899; font-weight: 700;">👉 Punchline: "This leads to unhealthy lifestyles without awareness."</p>
        <h4>System Architecture & Capabilities:</h4>
        <ul>
          <li><strong>Automated Nocturnal Meal Logging:</strong> Tracks timestamped food entries during high-risk late hours (10:00 PM – 4:00 AM).</li>
          <li><strong>NCD Risk Scoring Model:</strong> Evaluates glycemic index of midnight snacks and calculates cumulative risk scores for metabolic disorders.</li>
          <li><strong>Contextual Behavioral Nudges:</strong> Delivers gentle, AI-assisted real-time alerts encouraging healthier alternatives or hydration instead of high-calorie nocturnal eating.</li>
          <li><strong>Visual Streak & Pattern Analytics:</strong> Interactive dashboards mapping night-eating frequency against sleep quality and weight trends.</li>
        </ul>
      `
    },
    'modal-padmavaiti': {
      title: "A1 Padmavaiti Mobile Shop — Freelance Client Website",
      tag: "CLIENT FREELANCE WORK • RETAIL & E-COMMERCE • RESPONSIVE WEB",
      body: `
        <p><strong>Client Overview:</strong> Built a commercial brand website for <strong>A1 Padmavaiti Mobile Shop</strong>, a smartphone sales & repair business.</p>
        <h4>Key Solutions Delivered:</h4>
        <ul>
          <li><strong>Modern Product Showcase:</strong> Displays latest smartphones, accessories, and pricing catalog in a sleek grid.</li>
          <li><strong>Device Repair Booking System:</strong> Enables customers to submit online repair quotes and track repair status.</li>
          <li><strong>WhatsApp Business Integration:</strong> One-click instant chat button connecting buyers directly to the store manager.</li>
          <li><strong>Mobile First Design:</strong> Fully responsive across all smartphones, tablets, and desktop computers.</li>
        </ul>
      `
    },
    'modal-aircanvas': {
      title: "Air Canvas — Computer Vision Virtual Drawing Board",
      tag: "ACADEMIC PROJECT • PYTHON • OPENCV • COMPUTER VISION",
      body: `
        <p>Designed and implemented a computer vision-based virtual drawing board allowing users to draw on-screen using hand gestures via webcam.</p>
        <h4>Technical Implementation:</h4>
        <ul>
          <li><strong>Color Tracking & HSV Segmentation:</strong> Utilized OpenCV color-space conversion (BGR to HSV) and color thresholding.</li>
          <li><strong>Contour Detection & Center Tracking:</strong> Calculated contours and centroid tracking in real-time to render smooth continuous canvas lines.</li>
          <li><strong>Gesture Palette Controls:</strong> Integrated top-screen color selection boxes and canvas clear gestures.</li>
        </ul>
      `
    },
    'modal-flutter': {
      title: "Flutter Cross-Platform Mobile Application",
      tag: "MOBILE APPLICATION • FLUTTER • DART • REST APIs",
      body: `
        <p>Developed a clean, responsive cross-platform mobile user interface focusing on modular architecture and smooth navigation.</p>
        <h4>Key Technical Highlights:</h4>
        <ul>
          <li>Modular Dart code structure following clean architecture principles.</li>
          <li>Integration of RESTful web services for real-time dynamic data fetching.</li>
          <li>Smooth UI transitions and responsive layout across iOS and Android viewports.</li>
        </ul>
      `
    },
    'modal-games': {
      title: "Turbo Pocket Arcade — 4-in-1 HTML5 Game Suite",
      tag: "GAME DEV • HTML5 CANVAS • PROCEDURAL WEB AUDIO • ZERO DEPENDENCIES",
      body: `
        <p><strong>Overview:</strong> A collection of 4 standalone, zero-dependency HTML5 arcade games engineered for instant 60 FPS gameplay across mobile touchscreens and desktop browsers, ready for CrazyGames.io and Vercel deployment.</p>
        <h4>Included Arcade Titles:</h4>
        <ul>
          <li><strong>Turbo Apex (<code>car-racing/</code>):</strong> 4-lane highway car racing with Near-Miss combos (+30 pts), Nitro Smash shields, and coin pickups.</li>
          <li><strong>Moto Wheelie Rush (<code>bike-racing/</code>):</strong> Stunt motorbike runner with ramp launches, wheelies, 360° mid-air backflips, and Turbo Smash.</li>
          <li><strong>Neon O-X (<code>ox-game/</code>):</strong> Strategy Tic-Tac-Toe featuring Chill &amp; Smart Minimax AI, 2-Player Pass &amp; Play, and an ∞ 3-Mark Infinity Mode that eliminates draws.</li>
          <li><strong>Golden Flip Coin (<code>flip-coin/</code>):</strong> Swipe-to-flick 3D coin physics, virtual coin wagers, and win-streak multipliers up to 3.0x.</li>
        </ul>
        <p><strong>Technical Highlights:</strong> High-DPI Canvas scaling, real-time procedural Web Audio SFX (<code>audio.js</code>), <code>localStorage</code> persistence, and <code>100dvh</code> touch-locked ergonomics.</p>
      `
    },
    'modal-ecosort': {
      title: "EcoSort v1 — AI-Powered Waste Management & Sustainability Platform",
      tag: "AI SUSTAINABILITY • NEXT.JS • TYPESCRIPT • SUPABASE • GEMINI VISION",
      body: `
        <p><strong>Vision:</strong> <em>"Making waste segregation smarter. Making sustainability a community effort."</em> EcoSort combines AI-based waste identification, responsible disposal recommendations, environmental communities, and gamified action.</p>
        <h4>Core Modules &amp; Features:</h4>
        <ul>
          <li><strong>AI Waste Scanner:</strong> Upload or capture waste images analyzed with Google Gemini Vision to identify waste categories, recommended disposal bins, and recyclability confidence scores with scan history.</li>
          <li><strong>Eco Community &amp; Cleaning Drives:</strong> Public/private sustainability groups, cleaning drive event registrations, attendance tracking, and before-and-after activity evidence verification.</li>
          <li><strong>Rewards &amp; Gamification:</strong> Earn points, unlock badges, join challenges, and climb individual &amp; community leaderboards.</li>
          <li><strong>Recycling Guides &amp; Admin Dashboard:</strong> Educational waste segregation &amp; e-waste quizzes, nearby activity search, and platform moderation tools.</li>
        </ul>
      `
    },
    'modal-jarvis': {
      title: "SAYRA (JARVIS) — Multilingual Cross-Platform AI Personal Assistant",
      tag: "AGENTIC AI • FLUTTER + FASTAPI • GEMINI & GROQ • VOICE & VISION",
      body: `
        <p><strong>Overview:</strong> SAYRA is a modular, multilingual personal AI assistant built with <strong>Flutter, Python FastAPI, and PostgreSQL/SQLite</strong>, supporting Windows, Android, and Web across English, Hindi, Hinglish, and Marathi.</p>
        <h4>Architecture &amp; Capabilities:</h4>
        <ul>
          <li><strong>Dual-LLM Brain &amp; Failover:</strong> Google Gemini primary model with Groq secondary automatic failover and intelligent language routing.</li>
          <li><strong>Voice &amp; Wake-Word Engine:</strong> <code>"Hello SAYRA"</code> wake-word detection, natural <code>en-IN</code> / <code>hi-IN</code> neural TTS, STT, waveform UI, and barge-in interruption support.</li>
          <li><strong>Multimodal Camera &amp; Vision:</strong> Scene understanding, Optical Character Recognition (OCR), document/chart analysis, and multi-turn visual Q&amp;A.</li>
          <li><strong>Continuous Personal Memory &amp; Modes:</strong> Hybrid semantic + lexical long-term memory, Developer Mode (GitHub &amp; docs), Research Mode (verified citations), Study Mode (PDF flashcards &amp; quizzes), and authenticated Windows/Android sync.</li>
        </ul>
      `
    }
  };

  const openModalBtns = document.querySelectorAll('.open-modal-btn');
  openModalBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const modalKey = btn.getAttribute('data-modal');
      const data = modalData[modalKey];

      if (data && modalContent && modalBackdrop) {
        modalContent.innerHTML = `
          <span class="modal-tag">${data.tag}</span>
          <h2>${data.title}</h2>
          <hr style="border:0; border-top:1px solid var(--border-glass); margin:1rem 0;" />
          <div>${data.body}</div>
        `;
        modalBackdrop.classList.remove('hidden');
      }
    });
  });

  if (modalClose && modalBackdrop) {
    modalClose.addEventListener('click', () => {
      modalBackdrop.classList.add('hidden');
    });

    modalBackdrop.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) {
        modalBackdrop.classList.add('hidden');
      }
    });
  }

  /* --------------------------------------------------------------------------
     8. Contact Form Email Delivery (FormSubmit -> sachin.rgoswami007@gmail.com)
     -------------------------------------------------------------------------- */
  const contactForm = document.getElementById('contact-form');
  const formToast = document.getElementById('form-toast');
  const CONTACT_ENDPOINT = 'https://formsubmit.co/ajax/sachin.rgoswami007@gmail.com';

  function showFormToast(text, isError = false) {
    if (!formToast) return;
    formToast.textContent = '';

    const icon = document.createElement('i');
    icon.className = isError
      ? 'fa-solid fa-triangle-exclamation'
      : 'fa-solid fa-circle-check';
    formToast.appendChild(icon);

    const msgSpan = document.createElement('span');
    msgSpan.textContent = ` ${text}`;
    if (isError) {
      msgSpan.append(' You can also email ');
      const mailLink = document.createElement('a');
      mailLink.href = 'mailto:sachin.rgoswami007@gmail.com';
      mailLink.textContent = 'sachin.rgoswami007@gmail.com';
      msgSpan.appendChild(mailLink);
      msgSpan.append('.');
    }
    formToast.appendChild(msgSpan);

    formToast.classList.toggle('error', isError);
    formToast.classList.remove('hidden');

    setTimeout(() => {
      formToast.classList.add('hidden');
    }, 6000);
  }

  if (contactForm && formToast) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const honey = document.getElementById('c-honey')?.value?.trim() || '';
      if (honey) return;

      const name = document.getElementById('c-name')?.value?.trim() || '';
      const email = document.getElementById('c-email')?.value?.trim() || '';
      const subject = document.getElementById('c-subject')?.value?.trim() || 'Portfolio Inquiry';
      const message = document.getElementById('c-message')?.value?.trim() || '';

      if (!name || !email || !message) {
        showFormToast('Please fill in your name, email, and message.', true);
        return;
      }

      const submitBtn = document.getElementById('submit-btn');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';
      }

      try {
        const response = await fetch(CONTACT_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            name,
            email,
            inquiry_type: subject,
            message,
            _subject: `Portfolio Message: ${subject} (from ${name})`,
            _replyto: email,
            _template: 'table',
            _honey: ''
          })
        });

        const data = await response.json().catch(() => ({}));
        const ok = response.ok && (data.success === true || data.success === 'true');

        if (!ok) {
          throw new Error(data.message || 'Could not deliver message right now.');
        }

        contactForm.reset();
        showFormToast('Thank you! Your message has been sent to Sachin Goswami.');
      } catch (err) {
        const detail = err instanceof Error && err.message ? err.message : 'Unable to send right now.';
        showFormToast(detail, true);
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Send Message';
        }
      }
    });
  }

});
