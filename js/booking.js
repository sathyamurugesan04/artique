/**
 * Artique — Workshop booking time slots & form
 */

(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", () => {
    const slots = document.querySelectorAll(".time-slot");
    slots.forEach((slot) => {
      slot.addEventListener("click", () => {
        slots.forEach((s) => s.classList.remove("selected"));
        slot.classList.add("selected");
      });
    });

    const form = document.getElementById("bookingForm");
    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        if (!form.checkValidity()) {
          form.classList.add("was-validated");
          return;
        }
        const selected = document.querySelector(".time-slot.selected");
        if (!selected) {
          window.Artique?.showToast("Please select a time slot", "error");
          return;
        }
        window.Artique?.showToast("Workshop booked successfully! We'll send a confirmation email.");
        form.reset();
        form.classList.remove("was-validated");
        slots.forEach((s) => s.classList.remove("selected"));
      });
    }
  });
})();
