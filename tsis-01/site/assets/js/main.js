// Page behaviour: the ticker pause button (every page), the gallery and the contact form (home page).
// Needs i18n.js first (window.i18n).
(function () {
  const { lang, t } = window.i18n;
  const EMAIL = "nurassylg123@gmail.com";

  // ---------- Ticker: a Pause / Play button (moving text must be stoppable) ----------
  function setupTicker() {
    const ticker = document.querySelector(".ticker");
    const button = document.querySelector(".ticker__toggle");
    if (!ticker || !button) return;
    button.addEventListener("click", () => {
      const paused = ticker.classList.toggle("ticker--paused");
      button.textContent = t(paused ? "ui.play" : "ui.pause");
    });
  }

  // A text in the current language, or the English one if it is missing.
  const local = (texts) => texts?.[lang] || texts?.en || "";

  // ---------- Gallery ----------
  function renderGallery() {
    const grid = document.getElementById("gallery-grid");
    if (!grid) return;

    const photos = window.GALLERY || [];
    photos.forEach((photo, index) => {
      const number = String(index + 1).padStart(2, "0");
      const figure = document.createElement("figure");
      figure.className = "frame";

      const box = document.createElement("div");
      box.className = "frame__photo";

      const badge = document.createElement("span");
      badge.className = "frame__number h";
      badge.textContent = number;
      badge.setAttribute("aria-hidden", "true");
      box.append(badge);

      if (photo.src) {
        const img = document.createElement("img");
        img.src = photo.src;
        img.alt = local(photo.alt);
        img.loading = "lazy";
        img.decoding = "async";
        // Broken image: keep the frame, say what happened.
        img.addEventListener("error", () => {
          img.remove();
          const note = document.createElement("span");
          note.className = "frame__note";
          note.textContent = t("gallery.broken");
          box.append(note);
        });
        box.append(img);

        const caption = document.createElement("figcaption");
        caption.textContent = local(photo.caption);
        figure.append(box, caption);
      } else {
        figure.setAttribute("aria-hidden", "true"); // empty frame: decoration only
        figure.append(box);
      }
      grid.append(figure);
    });

    const allAdded = photos.length > 0 && photos.every((p) => p.src);
    document.getElementById("gallery-pending").hidden = allAdded;
  }

  // ---------- Contact form ----------
  const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  // Returns the error key for a field, or "" when the value is fine.
  function validate(name, value) {
    const v = value.trim();
    if (name === "name") {
      if (!v) return "contact.errName";
      if (v.length > 80) return "contact.errNameLong";
    }
    if (name === "email" && !EMAIL_PATTERN.test(v)) return "contact.errEmail";
    if (name === "message") {
      if (v.length < 10) return "contact.errShort";
      if (v.length > 1000) return "contact.errLong";
    }
    return "";
  }

  function showError(field, key) {
    const error = document.getElementById(`${field.id}-error`);
    error.textContent = key ? t(key) : "";
    field.setAttribute("aria-invalid", key ? "true" : "false");
  }

  function buildMailto(name, email, message) {
    const subject = encodeURIComponent(t("contact.subject"));
    const body = encodeURIComponent(`${message}\n\n— ${name} <${email}>`);
    return `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  }

  function setupForm() {
    const form = document.getElementById("contact-form");
    if (!form) return;
    form.hidden = false; // JavaScript works, so the form can open the mail app.
    const status = document.getElementById("form-status");
    const fields = [form.elements.name, form.elements.email, form.elements.message];

    // Re-check a field when the visitor leaves it, once it has been marked.
    fields.forEach((field) => {
      field.addEventListener("blur", () => {
        if (field.getAttribute("aria-invalid") === "true") showError(field, validate(field.name, field.value));
      });
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      let firstInvalid = null;
      fields.forEach((field) => {
        const key = validate(field.name, field.value);
        showError(field, key);
        if (key && !firstInvalid) firstInvalid = field;
      });

      if (firstInvalid) {
        status.textContent = t("contact.errSummary");
        status.className = "form__status form__status--error";
        firstInvalid.focus();
        return;
      }

      const { name, email, message } = form.elements;
      status.textContent = t("contact.ok");
      status.className = "form__status form__status--ok";
      // "_self" opens the mail app from this tab, like a normal mailto: link.
      window.open(buildMailto(name.value.trim(), email.value.trim(), message.value.trim()), "_self");
    });
  }

  setupTicker();
  renderGallery();
  setupForm();
})();
