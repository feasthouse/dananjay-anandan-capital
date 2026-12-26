(() => {
  const header = document.getElementById("site-header");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const yearEl = document.getElementById("current-year");

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Sticky header backdrop on scroll
  const updateHeader = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  };
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  // Mobile navigation drawer
  if (menuToggle && mobileDrawer) {
    const closeDrawer = () => {
      menuToggle.setAttribute("aria-expanded", "false");
      mobileDrawer.classList.remove("is-open");
    };

    menuToggle.addEventListener("click", () => {
      const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isExpanded));
      mobileDrawer.classList.toggle("is-open", !isExpanded);
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeDrawer);
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 720) closeDrawer();
    });
  }

  // Active nav highlight based on scroll position
  const navLinks = Array.from(document.querySelectorAll(".site-nav .nav-link"));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
            });
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );
    sections.forEach((section) => navObserver.observe(section));
  }

  // Subtle reveal on scroll
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );
    reveals.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        el.classList.add("is-visible");
      } else {
        revealObserver.observe(el);
      }
    });
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  // Interactive Focus / Mandate accordion (one open at a time)
  const triggers = Array.from(document.querySelectorAll(".mandate-trigger"));
  triggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const targetId = trigger.getAttribute("aria-controls");
      const targetPanel = document.getElementById(targetId);
      const isOpen = trigger.getAttribute("aria-expanded") === "true";

      triggers.forEach((other) => {
        const panel = document.getElementById(other.getAttribute("aria-controls"));
        other.setAttribute("aria-expanded", "false");
        if (panel) panel.classList.remove("is-open");
      });

      if (!isOpen && targetPanel) {
        trigger.setAttribute("aria-expanded", "true");
        targetPanel.classList.add("is-open");
      }
    });
  });

  // Private inquiry form validation & demo confirmation
  const form = document.getElementById("inquiry-form");
  if (form) {
    const nameInput = document.getElementById("sender-name");
    const emailInput = document.getElementById("sender-email");
    const messageInput = document.getElementById("inquiry-message");
    const topicSelect = document.getElementById("inquiry-topic");
    const statusBox = document.getElementById("form-status");

    const errorName = document.getElementById("error-name");
    const errorEmail = document.getElementById("error-email");
    const errorMessage = document.getElementById("error-message");

    const clearErrors = () => {
      errorName.textContent = "";
      errorEmail.textContent = "";
      errorMessage.textContent = "";
    };

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      clearErrors();
      statusBox.hidden = true;

      let valid = true;
      const nameVal = nameInput.value.trim();
      const emailVal = emailInput.value.trim();
      const messageVal = messageInput.value.trim();

      if (!nameVal) {
        errorName.textContent = "Please enter your name.";
        valid = false;
      }

      if (!emailPattern.test(emailVal)) {
        errorEmail.textContent = "Please provide a valid email address.";
        valid = false;
      }

      if (messageVal.length < 10) {
        errorMessage.textContent = "Please include a brief message (at least 10 characters).";
        valid = false;
      }

      if (!valid) return;

      const subject = encodeURIComponent(`[Dananjay Anandan Capital] ${topicSelect.value} — ${nameVal}`);
      const body = encodeURIComponent(
        `Name: ${nameVal}\nEmail: ${emailVal}\nTopic: ${topicSelect.value}\n\n${messageVal}`
      );
      const mailtoHref = `mailto:Dananjay.anandan@gmail.com?subject=${subject}&body=${body}`;

      statusBox.textContent = "";
      const msg = document.createElement("span");
      msg.textContent = `Thank you, ${nameVal}. Your note is ready to send to `;
      const link = document.createElement("a");
      link.href = mailtoHref;
      link.textContent = "Dananjay.anandan@gmail.com";
      link.style.textDecoration = "underline";
      link.style.color = "var(--accent)";
      const tail = document.createElement("span");
      tail.textContent = " — click the address to open your email client with this message pre-filled.";
      statusBox.append(msg, link, tail);
      statusBox.hidden = false;
      form.reset();
    });
  }
})();
