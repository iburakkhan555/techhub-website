/* TechHub website interactions. Contact and quote forms use the local Node.js back end. */
document.addEventListener("DOMContentLoaded", () => {
  const year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();

  // Responsive navigation
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".primary-nav");
  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
    }));
    document.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        nav.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Homepage slider
  const slides = [...document.querySelectorAll(".hero-slide")];
  const dots = [...document.querySelectorAll(".slider-dot")];
  if (slides.length) {
    let current = 0;
    let timer;
    const showSlide = index => {
      current = (index + slides.length) % slides.length;
      slides.forEach((slide, i) => {
        slide.hidden = i !== current;
        slide.classList.toggle("active", i === current);
      });
      dots.forEach((dot, i) => {
        dot.classList.toggle("active", i === current);
        dot.setAttribute("aria-current", i === current ? "true" : "false");
      });
    };
    const startTimer = () => {
      window.clearInterval(timer);
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        timer = window.setInterval(() => showSlide(current + 1), 6500);
      }
    };
    document.querySelector("[data-next]")?.addEventListener("click", () => { showSlide(current + 1); startTimer(); });
    document.querySelector("[data-prev]")?.addEventListener("click", () => { showSlide(current - 1); startTimer(); });
    dots.forEach(dot => dot.addEventListener("click", () => { showSlide(Number(dot.dataset.go)); startTimer(); }));
    showSlide(0);
    startTimer();
  }

  // Product category and text filter
  const productGrid = document.querySelector("#product-grid");
  if (productGrid) {
    const cards = [...productGrid.querySelectorAll(".product-card")];
    const search = document.querySelector("#product-search");
    const filterButtons = [...document.querySelectorAll("[data-filter]")];
    const empty = document.querySelector("#no-products");
    let category = "all";
    const updateProducts = () => {
      const term = (search?.value || "").trim().toLowerCase();
      let visible = 0;
      cards.forEach(card => {
        const matchesCategory = category === "all" || card.dataset.category === category;
        const matchesText = !term || card.dataset.name.includes(term) || card.textContent.toLowerCase().includes(term);
        const show = matchesCategory && matchesText;
        card.hidden = !show;
        if (show) visible++;
      });
      if (empty) empty.hidden = visible !== 0;
    };
    filterButtons.forEach(button => button.addEventListener("click", () => {
      category = button.dataset.filter;
      filterButtons.forEach(item => {
        const active = item === button;
        item.classList.toggle("active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      updateProducts();
    }));
    search?.addEventListener("input", updateProducts);
    updateProducts();
  }

  // Product detail query selection
  const detailName = document.querySelector("#detail-name");
  if (detailName) {
    const items = {
      techbook: ["TechBook Pro 14", "LAPTOP", "Portable laptop concept for study, work and everyday productivity.", "Illustrative price: PKR 145,000", "images/product-laptop.png"],
      gamebook: ["GameBook X15", "GAMING LAPTOP", "Performance-focused laptop concept for gaming and creative applications.", "Illustrative price: PKR 225,000", "images/product-gaming-laptop.png"],
      hubstation: ["HubStation Desktop", "DESKTOP", "RGB desktop tower concept for home, office and demanding tasks.", "Illustrative price: PKR 175,000", "images/product-desktop.png"],
      ultraview: ["UltraView 27 Monitor", "MONITOR", "Large-screen monitor concept for work, study and entertainment.", "Illustrative price: PKR 52,000", "images/product-monitor.png"],
      keyboard: ["RGB Mechanical Keyboard", "ACCESSORY", "Mechanical keyboard concept with colourful backlit keys.", "Illustrative price: PKR 12,500", "images/product-keyboard.png"],
      mouse: ["Precision Wireless Mouse", "ACCESSORY", "Ergonomic mouse concept for comfortable everyday computer use.", "Illustrative price: PKR 6,500", "images/product-mouse.png"],
      headphones: ["Comfort Pro Headset", "ACCESSORY", "Over-ear headset concept for calls, learning and entertainment.", "Illustrative price: PKR 9,500", "images/product-headphones.png"],
      printer: ["EcoPrint Tank Printer", "PRINTER", "Compact ink-tank printer concept for home and small-office printing.", "Illustrative price: PKR 48,000", "images/product-printer.png"],
      router: ["Wi-Fi 6 Router", "NETWORKING", "Four-antenna wireless router concept for connected home and office spaces.", "Illustrative price: PKR 14,500", "images/product-router.png"]
    };
    const key = new URLSearchParams(window.location.search).get("item") || "techbook";
    const item = items[key] || items.techbook;
    detailName.textContent = item[0];
    document.querySelector("#detail-category").textContent = item[1];
    document.querySelector("#detail-description").textContent = item[2];
    document.querySelector("#detail-price").textContent = item[3];
    const image = document.querySelector("#detail-image");
    image.src = item[4];
    image.alt = `Illustration for ${item[0]}`;
    document.querySelector("#detail-quote").href = `quote.html?product=${encodeURIComponent(item[0])}`;
  }

  // FAQ accordion
  document.querySelectorAll(".faq-question").forEach(button => {
    button.addEventListener("click", () => {
      const expanded = button.getAttribute("aria-expanded") === "true";
      const answer = button.closest(".faq-item").querySelector(".faq-answer");
      button.setAttribute("aria-expanded", String(!expanded));
      answer.hidden = expanded;
    });
  });

  // Submit Contact and Request a Quote forms to the Node.js back end.
  document.querySelectorAll(".demo-form").forEach(form => {
    form.addEventListener("submit", async event => {
      event.preventDefault();
      const feedback = form.querySelector(".form-feedback");
      const submitButton = form.querySelector('button[type="submit"]');

      if (!form.checkValidity()) {
        form.reportValidity();
        if (feedback) {
          feedback.textContent = "Please complete the required fields and check the information entered.";
          feedback.className = "form-feedback error";
        }
        return;
      }

      const payload = Object.fromEntries(new FormData(form).entries());
      payload.formType = form.id === "quote-form" ? "quote" : "contact";
      payload.consent = form.querySelector("#quote-consent")?.checked === true;

      if (submitButton) {
        submitButton.disabled = true;
        submitButton.setAttribute("aria-busy", "true");
      }
      if (feedback) {
        feedback.textContent = "Sending your enquiry securely to the local demo server...";
        feedback.className = "form-feedback";
      }

      try {
        const response = await fetch("/api/enquiries", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
        const result = await response.json();
        if (!response.ok || !result.success) {
          throw new Error(result.message || "Your enquiry could not be saved.");
        }
        if (feedback) {
          feedback.textContent = `${result.message} Reference: ${result.reference}`;
          feedback.className = "form-feedback success";
        }
        form.reset();
      } catch (error) {
        if (feedback) {
          feedback.textContent = error.message || "Could not connect to the TechHub server. Make sure server.js is running.";
          feedback.className = "form-feedback error";
        }
      } finally {
        if (submitButton) {
          submitButton.disabled = false;
          submitButton.removeAttribute("aria-busy");
        }
      }
    });
  });
});
