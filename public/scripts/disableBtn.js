const forms = document.querySelectorAll(".form, .modal__form");

forms.forEach((form) => {
  form.addEventListener("submit", () => {
    const submitBtn = form.querySelector("button[type='submit']");
    submitBtn.disabled = true;
  });
});

window.addEventListener("pageshow", (event) => {
  if (event.persisted) {
    document
      .querySelectorAll("button[type='submit']")
      .forEach((btn) => (btn.disabled = false));
  }
});
