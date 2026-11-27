const countdownTarget = new Date("2026-12-12T10:00:00");

function updateCountdown() {
  const now = new Date();
  let remaining = countdownTarget.getTime() - now.getTime();

  const timer = document.querySelector("#countdown-timer");
  if (!timer) return;

  if (remaining <= 0) {
    document.querySelector("#countdown-days").textContent = "00";
    document.querySelector("#countdown-hours").textContent = "00";
    document.querySelector("#countdown-minutes").textContent = "00";
    document.querySelector("#countdown-seconds").textContent = "00";
    timer.setAttribute("aria-label", "The first workshop session has started");
    return;
  }

  const days = Math.floor(remaining / 86400000);
  remaining %= 86400000;
  const hours = Math.floor(remaining / 3600000);
  remaining %= 3600000;
  const minutes = Math.floor(remaining / 60000);
  const seconds = Math.floor((remaining % 60000) / 1000);

  document.querySelector("#countdown-days").textContent = String(days).padStart(2, "0");
  document.querySelector("#countdown-hours").textContent = String(hours).padStart(2, "0");
  document.querySelector("#countdown-minutes").textContent = String(minutes).padStart(2, "0");
  document.querySelector("#countdown-seconds").textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);

const workshopDetails = {
  "AI Tools for Student Projects": {
    date: "12 Dec 2026 · 10:00 AM–12:30 PM",
    venue: "Innovation Lab 2"
  },
  "Web Design Fundamentals": {
    date: "16 Dec 2026 · 2:00–4:30 PM",
    venue: "Computer Centre A"
  },
  "Data Visualization with Python": {
    date: "20 Dec 2026 · 11:00 AM–1:30 PM",
    venue: "Analytics Lab"
  },
  "Java with AI": {
    date: "Date to be announced",
    venue: "Venue to be announced"
  },
  "AI Tools for Professional Editing": {
    date: "Date to be announced",
    venue: "Venue to be announced"
  }
};

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

function closeMenu() {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
  document.body.classList.remove("menu-open");
}

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  document.body.classList.toggle("menu-open", isOpen);
});

document.querySelectorAll(".main-nav a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

const workshopSelect = document.querySelector("#workshop");
const selectedName = document.querySelector("#selected-name");
const selectedDate = document.querySelector("#selected-date");
const selectedVenue = document.querySelector("#selected-venue");

function updateSelectedWorkshop(name) {
  const details = workshopDetails[name];
  if (!details) return;
  selectedName.textContent = name;
  selectedDate.textContent = details.date;
  selectedVenue.textContent = details.venue;
}

workshopSelect.addEventListener("change", (event) => updateSelectedWorkshop(event.target.value));

document.querySelectorAll(".choose-workshop").forEach((button) => {
  button.addEventListener("click", () => {
    workshopSelect.value = button.dataset.workshop;
    updateSelectedWorkshop(button.dataset.workshop);
    document.querySelector("#register").scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

function setFieldError(input, message) {
  const field = input.closest(".field");
  if (!field) return;
  const error = field.querySelector(".field-error");
  field.classList.toggle("invalid", Boolean(message));
  input.setAttribute("aria-invalid", message ? "true" : "false");
  if (error) error.textContent = message;
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

const registrationForm = document.querySelector("#registration-form");
registrationForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const fullName = registrationForm.elements.fullName;
  const email = registrationForm.elements.email;
  const department = registrationForm.elements.department;
  const workshop = registrationForm.elements.workshop;
  const consent = registrationForm.elements.consent;
  const status = document.querySelector("#registration-status");

  setFieldError(fullName, fullName.value.trim().length >= 2 ? "" : "Enter your full name.");
  setFieldError(email, isValidEmail(email.value) ? "" : "Enter a valid college email address.");
  setFieldError(department, department.value ? "" : "Choose a department.");
  setFieldError(workshop, workshop.value ? "" : "Choose a workshop.");

  const consentError = document.querySelector("#consent-error");
  consentError.textContent = consent.checked ? "" : "Please confirm your consent.";
  consent.setAttribute("aria-invalid", consent.checked ? "false" : "true");

  const valid = fullName.value.trim().length >= 2 && isValidEmail(email.value) && department.value && workshop.value && consent.checked;
  if (!valid) {
    status.style.color = "var(--danger)";
    status.textContent = "Please review the highlighted fields.";
    const firstInvalid = registrationForm.querySelector('[aria-invalid="true"]');
    if (firstInvalid) firstInvalid.focus();
    return;
  }

  status.style.color = "var(--success)";
  status.textContent = `Details validated locally for ${workshop.value}. No information was submitted or stored.`;
});

const contactForm = document.querySelector("#contact-form");
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = contactForm.elements.name;
  const email = contactForm.elements.email;
  const message = contactForm.elements.message;
  const status = document.querySelector("#contact-status");

  setFieldError(name, name.value.trim().length >= 2 ? "" : "Enter your name.");
  setFieldError(email, isValidEmail(email.value) ? "" : "Enter a valid email address.");
  setFieldError(message, message.value.trim().length >= 10 ? "" : "Enter at least 10 characters.");

  const valid = name.value.trim().length >= 2 && isValidEmail(email.value) && message.value.trim().length >= 10;
  if (!valid) {
    status.style.color = "var(--danger)";
    status.textContent = "Please review the highlighted fields.";
    const firstInvalid = contactForm.querySelector('[aria-invalid="true"]');
    if (firstInvalid) firstInvalid.focus();
    return;
  }

  status.style.color = "var(--success)";
  status.textContent = "Your message passed local validation. A backend or email service is required to send it.";
});

const navLinks = document.querySelectorAll(".nav-link");
const observedSections = document.querySelectorAll("main section[id]");

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navLinks.forEach((link) => {
      const active = link.getAttribute("href") === `#${entry.target.id}`;
      link.classList.toggle("active", active);
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  });
}, { rootMargin: "-30% 0px -60%", threshold: 0 });

observedSections.forEach((section) => sectionObserver.observe(section));

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("visible");
    observer.unobserve(entry.target);
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));
