import "./style.css";

const yearEl = document.querySelector("#year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

const navLinks = document.querySelectorAll(".nav a");
navLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetId = link.getAttribute("href");
    if (!targetId || !targetId.startsWith("#")) {
      return;
    }
    const target = document.querySelector(targetId);
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

const modal = document.querySelector("#booking-modal");
const openBookingBtn = document.querySelector("#open-booking");
const openBookingHeroBtn = document.querySelector("#open-booking-hero");
const bookingForm = document.querySelector("#booking-form");
const bookingStatus = document.querySelector("#booking-status");

function openModal() {
  if (!modal) {
    return;
  }
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  bookingStatus.textContent = "";
}

function closeModal() {
  if (!modal) {
    return;
  }
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
}

[openBookingBtn, openBookingHeroBtn].forEach((btn) => {
  if (btn) {
    btn.addEventListener("click", openModal);
  }
});

if (modal) {
  modal.addEventListener("click", (event) => {
    const target = event.target;
    if (target instanceof HTMLElement && target.dataset.close === "modal") {
      closeModal();
    }
  });
}

if (bookingForm) {
  bookingForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const formData = new FormData(bookingForm);
    const payload = Object.fromEntries(formData.entries());

    bookingStatus.textContent = "Sending...";
    bookingStatus.style.color = "#eaf2ff";

    try {
      const response = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error("Запрос не выполнен");
      }

      bookingStatus.textContent = "Request sent. We'll contact you shortly.";
      bookingStatus.style.color = "#72d1ff";
      bookingForm.reset();
      setTimeout(closeModal, 1500);
    } catch {
      bookingStatus.textContent = "Failed to send request. Please try again.";
      bookingStatus.style.color = "#ff9b9b";
    }
  });
}
