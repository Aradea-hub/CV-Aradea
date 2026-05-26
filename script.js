/* =========================================================
   SCRIPT.JS FINAL TERBARU - APRILLIA MAULIDA ARDEA
   Fitur:
   - Preloader
   - Navbar shrink
   - Hamburger menu
   - Active navbar saat scroll
   - Dark / light mode + localStorage
   - Typing text
   - Scroll reveal
   - Progress bar skill
   - Counter angka
   - Parallax profile card
   - Button ripple
   - Portfolio tabs
   - Journey line progress saat scroll
   - Contact form validation
   - Back to top
   - Custom cursor + sparkle click
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;

  /* ===============================
     PRELOADER
     =============================== */
  const preloader = document.querySelector(".preloader");

  window.addEventListener("load", () => {
    if (preloader) {
      setTimeout(() => {
        preloader.classList.add("hide");
      }, 500);
    }
  });

  /* ===============================
     ELEMENT SELECTOR
     =============================== */
  const navbar = document.querySelector(".navbar");
  const navLinks = document.querySelectorAll(".nav-link");
  const navMenu = document.getElementById("navLinks");
  const menuToggle = document.getElementById("menuToggle");
  const themeToggle = document.getElementById("themeToggle");
  const backToTop = document.getElementById("backToTop");
  const yearText = document.getElementById("year");

  /* ===============================
     FOOTER YEAR
     =============================== */
  if (yearText) {
    yearText.textContent = new Date().getFullYear();
  }

  /* ===============================
     NAVBAR SHRINK + BACK TO TOP
     =============================== */
  function handleScrollUI() {
    if (navbar) {
      if (window.scrollY > 40) {
        navbar.classList.add("shrink");
      } else {
        navbar.classList.remove("shrink");
      }
    }

    if (backToTop) {
      if (window.scrollY > 500) {
        backToTop.classList.add("show");
      } else {
        backToTop.classList.remove("show");
      }
    }
  }

  window.addEventListener("scroll", handleScrollUI);
  handleScrollUI();

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    });
  }

  /* ===============================
     HAMBURGER MENU
     =============================== */
  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      navMenu.classList.toggle("open");
      menuToggle.textContent = navMenu.classList.contains("open") ? "✕" : "☰";
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("open");
        menuToggle.textContent = "☰";
      });
    });
  }

  /* ===============================
     ACTIVE NAVBAR ON SCROLL
     =============================== */
  const sections = document.querySelectorAll("main section[id]");

  function setActiveNav() {
    let currentSection = "";

    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 160;
      const sectionHeight = section.offsetHeight;

      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        currentSection = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");

      if (link.getAttribute("href") === `#${currentSection}`) {
        link.classList.add("active");
      }
    });
  }

  window.addEventListener("scroll", setActiveNav);
  setActiveNav();

  /* ===============================
     DARK / LIGHT MODE
     =============================== */
  const savedTheme = localStorage.getItem("portfolioTheme");

  if (savedTheme === "dark") {
    body.classList.add("dark-mode");
    if (themeToggle) themeToggle.textContent = "☀️";
  } else {
    body.classList.remove("dark-mode");
    if (themeToggle) themeToggle.textContent = "🌙";
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      body.classList.toggle("dark-mode");

      if (body.classList.contains("dark-mode")) {
        localStorage.setItem("portfolioTheme", "dark");
        themeToggle.textContent = "☀️";
      } else {
        localStorage.setItem("portfolioTheme", "light");
        themeToggle.textContent = "🌙";
      }
    });
  }

  /* ===============================
     TYPING TEXT
     =============================== */
  const typingText = document.getElementById("typingText");

  const typingWords = [
    "Mahasiswa Sistem Informasi",
    "Frontend Learner",
    "UI/UX Enthusiast",
    "Creative Student",
    "Web Design Learner",
  ];

  let typingWordIndex = 0;
  let typingCharIndex = 0;
  let isDeleting = false;

  function typeEffect() {
    if (!typingText) return;

    const currentWord = typingWords[typingWordIndex];

    if (isDeleting) {
      typingText.textContent = currentWord.substring(0, typingCharIndex - 1);
      typingCharIndex--;
    } else {
      typingText.textContent = currentWord.substring(0, typingCharIndex + 1);
      typingCharIndex++;
    }

    let speed = isDeleting ? 55 : 95;

    if (!isDeleting && typingCharIndex === currentWord.length) {
      speed = 1200;
      isDeleting = true;
    } else if (isDeleting && typingCharIndex === 0) {
      isDeleting = false;
      typingWordIndex = (typingWordIndex + 1) % typingWords.length;
      speed = 350;
    }

    setTimeout(typeEffect, speed);
  }

  typeEffect();

  /* ===============================
     SCROLL REVEAL
     =============================== */
  const revealElements = document.querySelectorAll(".reveal, .stagger");

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
        }
      });
    },
    {
      threshold: 0.16,
      rootMargin: "0px 0px -60px 0px",
    }
  );

  revealElements.forEach((element) => {
    revealObserver.observe(element);
  });

  /* ===============================
     SKILL PROGRESS BAR
     =============================== */
  const progressBars = document.querySelectorAll(".progress-bar");

  const progressObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const bar = entry.target;
          const width = bar.getAttribute("data-width");

          if (width) {
            bar.style.width = width;
          }

          progressObserver.unobserve(bar);
        }
      });
    },
    {
      threshold: 0.4,
    }
  );

  progressBars.forEach((bar) => {
    progressObserver.observe(bar);
  });

  /* ===============================
     COUNTER ANIMATION
     =============================== */
  const statNumbers = document.querySelectorAll(".stat-number");

  function animateCounter(counter) {
    const target = Number(counter.getAttribute("data-count")) || 0;
    let current = 0;
    const duration = 1200;
    const increment = target / (duration / 16);

    function updateCounter() {
      current += increment;

      if (current < target) {
        counter.textContent = `${Math.ceil(current)}+`;
        requestAnimationFrame(updateCounter);
      } else {
        counter.textContent = `${target}+`;
      }
    }

    updateCounter();
  }

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.5,
    }
  );

  statNumbers.forEach((counter) => {
    counterObserver.observe(counter);
  });

  /* ===============================
     PARALLAX PROFILE CARD
     =============================== */
  const parallaxArea = document.getElementById("parallaxArea");
  const profileCard = document.getElementById("profileCard");

  if (parallaxArea && profileCard) {
    parallaxArea.addEventListener("mousemove", (event) => {
      const rect = parallaxArea.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -7;
      const rotateY = ((x - centerX) / centerX) * 7;

      profileCard.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
    });

    parallaxArea.addEventListener("mouseleave", () => {
      profileCard.style.transform = "rotateX(0deg) rotateY(0deg) translateY(0)";
    });
  }

  /* ===============================
     BUTTON RIPPLE
     =============================== */
  const buttons = document.querySelectorAll(".btn, .icon-button, .menu-toggle, .showcase-tab");

  buttons.forEach((button) => {
    button.addEventListener("click", function (event) {
      const ripple = document.createElement("span");
      ripple.className = "ripple";

      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = event.clientX - rect.left - size / 2;
      const y = event.clientY - rect.top - size / 2;

      ripple.style.width = `${size}px`;
      ripple.style.height = `${size}px`;
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;

      this.appendChild(ripple);

      setTimeout(() => {
        ripple.remove();
      }, 700);
    });
  });

  /* ===============================
     PORTFOLIO SHOWCASE TABS
     =============================== */
  const showcaseTabs = document.querySelectorAll(".showcase-tab");
  const showcasePanes = document.querySelectorAll(".showcase-pane");

  showcaseTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const targetTab = tab.getAttribute("data-tab");

      showcaseTabs.forEach((item) => {
        item.classList.remove("active");
      });

      showcasePanes.forEach((pane) => {
        pane.classList.remove("active");
      });

      tab.classList.add("active");

      const targetPane = document.getElementById(targetTab);
      if (targetPane) {
        targetPane.classList.add("active");

        const revealItems = targetPane.querySelectorAll(".reveal");
        revealItems.forEach((item, index) => {
          item.classList.remove("show");

          setTimeout(() => {
            item.classList.add("show");
          }, index * 90);
        });
      }
    });
  });

  /* ===============================
     JOURNEY LINE PROGRESS
     =============================== */
  const journeySection = document.querySelector(".journey-section");
  const journeyProgress = document.getElementById("journeyProgress");

  function updateJourneyProgress() {
    if (!journeySection || !journeyProgress) return;

    const rect = journeySection.getBoundingClientRect();
    const windowHeight = window.innerHeight;

    const startPoint = windowHeight * 0.65;
    const endPoint = -rect.height * 0.15;

    let progress = (startPoint - rect.top) / (startPoint - endPoint);
    progress = Math.max(0, Math.min(1, progress));

    journeyProgress.style.height = `${progress * 100}%`;
  }

  window.addEventListener("scroll", updateJourneyProgress);
  window.addEventListener("resize", updateJourneyProgress);
  updateJourneyProgress();

  /* ===============================
     CONTACT FORM VALIDATION
     =============================== */
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  function setError(id, message) {
    const errorElement = document.getElementById(id);
    if (errorElement) {
      errorElement.textContent = message;
    }
  }

  function clearErrors() {
    setError("nameError", "");
    setError("emailError", "");
    setError("messageError", "");

    if (formStatus) {
      formStatus.textContent = "";
    }
  }

  function isValidEmail(email) {
    return /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email);
  }

  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      clearErrors();

      const name = document.getElementById("name")?.value.trim() || "";
      const email = document.getElementById("email")?.value.trim() || "";
      const message = document.getElementById("message")?.value.trim() || "";

      let valid = true;

      if (name.length < 3) {
        setError("nameError", "Nama minimal 3 karakter.");
        valid = false;
      }

      if (!isValidEmail(email)) {
        setError("emailError", "Masukkan email yang valid.");
        valid = false;
      }

      if (message.length < 10) {
        setError("messageError", "Pesan minimal 10 karakter.");
        valid = false;
      }

      if (valid) {
        if (formStatus) {
          formStatus.textContent = "Terima kasih! Pesan berhasil divalidasi. Form ini demo dan belum dikirim.";
        }

        contactForm.reset();
      }
    });
  }

  /* ===============================
     CUSTOM CURSOR EFFECT
     =============================== */
  const customCursor = document.getElementById("customCursor");
  const customCursorDot = document.getElementById("customCursorDot");

  let cursorX = 0;
  let cursorY = 0;
  let circleX = 0;
  let circleY = 0;

  const isDesktopPointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  if (customCursor && customCursorDot && isDesktopPointer) {
    document.addEventListener("mousemove", (event) => {
      cursorX = event.clientX;
      cursorY = event.clientY;

      customCursorDot.style.left = `${cursorX}px`;
      customCursorDot.style.top = `${cursorY}px`;
    });

    function animateCursor() {
      circleX += (cursorX - circleX) * 0.16;
      circleY += (cursorY - circleY) * 0.16;

      customCursor.style.left = `${circleX}px`;
      customCursor.style.top = `${circleY}px`;

      requestAnimationFrame(animateCursor);
    }

    animateCursor();

    const hoverElements = document.querySelectorAll(
      "a, button, input, textarea, .showcase-card, .tech-card, .contact-item, .skill-tag, .journey-card"
    );

    hoverElements.forEach((element) => {
      element.addEventListener("mouseenter", () => {
        customCursor.classList.add("cursor-hover");
      });

      element.addEventListener("mouseleave", () => {
        customCursor.classList.remove("cursor-hover");
      });
    });

    document.addEventListener("click", (event) => {
      for (let i = 0; i < 6; i++) {
        const sparkle = document.createElement("span");
        sparkle.className = "cursor-sparkle";

        const randomX = event.clientX + (Math.random() - 0.5) * 55;
        const randomY = event.clientY + (Math.random() - 0.5) * 55;

        sparkle.style.left = `${randomX}px`;
        sparkle.style.top = `${randomY}px`;

        document.body.appendChild(sparkle);

        setTimeout(() => {
          sparkle.remove();
        }, 700);
      }
    });
  }
});