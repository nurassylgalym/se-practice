// Page behaviour: the gallery (home preview and gallery.html) and the contact form (home page).
// Needs i18n.js first (window.i18n).
(function () {
  const { lang, t } = window.i18n;
  const EMAIL = "nurassylg123@gmail.com";

  // A text in the current language, or the English one if it is missing.
  const local = (texts) => texts?.[lang] || texts?.en || "";

  // ---------- Gallery ----------
  // <div id="gallery-grid" data-photos="a.jpg b.jpg"> shows only those photos, in that order (the home page);
  // without data-photos, all of them in time order. The number on a photo is its place in the whole list.
  function renderGallery() {
    const grid = document.getElementById("gallery-grid");
    if (!grid) return;

    const all = window.GALLERY || [];
    const picked = grid.dataset.photos ? grid.dataset.photos.split(" ") : null;
    const photos = picked ? picked.map((file) => all.find((p) => p.src.endsWith(`/${file}`))).filter(Boolean) : all;

    photos.forEach((photo) => {
      const figure = document.createElement("figure");
      figure.className = "frame";

      const box = document.createElement("div");
      box.className = "frame__photo";

      const badge = document.createElement("span");
      badge.className = "frame__number h";
      badge.textContent = String(all.indexOf(photo) + 1).padStart(2, "0");
      badge.setAttribute("aria-hidden", "true");

      const img = document.createElement("img");
      img.src = photo.src;
      if (photo.width) { img.width = photo.width; img.height = photo.height; } // reserves the space, no jumping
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
      box.append(img, badge);

      const caption = document.createElement("figcaption");
      caption.textContent = local(photo.caption);
      figure.append(box, caption);
      grid.append(figure);
    });

    const count = document.getElementById("gallery-count");
    if (count) count.textContent = `${all.length} ${t("gallery.photos")}`;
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

  // The message goes straight to my inbox through FormSubmit (free, no account, no key; my address is public anyway).
  const SEND_URL = `https://formsubmit.co/ajax/${EMAIL}`;

  async function send(name, email, message, trap) {
    const response = await fetch(SEND_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ name, email, message, _subject: t("contact.subject"), _template: "table", _captcha: "false", _honey: trap }),
    });
    const answer = await response.json();
    return response.ok && String(answer.success) === "true";
  }

  // If sending fails: the visitor's mail app (mailto:) or Gmail in the browser, with the message filled in.
  function buildLinks(name, email, message) {
    const subject = t("contact.subject");
    const body = `${message}\n\n— ${name} <${email}>`;
    const enc = encodeURIComponent;
    return {
      mailto: `mailto:${EMAIL}?subject=${enc(subject)}&body=${enc(body)}`,
      gmail: `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&su=${enc(subject)}&body=${enc(body)}`,
    };
  }

  function setupForm() {
    const form = document.getElementById("contact-form");
    if (!form) return;
    form.hidden = false; // JavaScript works, so the form can send the message.
    const status = document.getElementById("form-status");
    const choice = document.getElementById("send-choice");
    const button = form.querySelector('button[type="submit"]');
    const fields = [form.elements.name, form.elements.email, form.elements.message];

    const showStatus = (key, kind) => {
      status.textContent = t(key);
      status.className = `form__status form__status--${kind}`;
    };

    // Re-check a field when the visitor leaves it, once it has been marked.
    fields.forEach((field) => {
      field.addEventListener("blur", () => {
        if (field.getAttribute("aria-invalid") === "true") showError(field, validate(field.name, field.value));
      });
    });

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      choice.hidden = true;
      let firstInvalid = null;
      fields.forEach((field) => {
        const key = validate(field.name, field.value);
        showError(field, key);
        if (key && !firstInvalid) firstInvalid = field;
      });

      if (firstInvalid) {
        showStatus("contact.errSummary", "error");
        firstInvalid.focus();
        return;
      }

      const [name, email, message] = fields.map((field) => field.value.trim());
      button.disabled = true;
      showStatus("contact.sending", "ok");
      let sent = false;
      try { sent = await send(name, email, message, form.elements._honey.value); } catch (e) { /* offline or blocked */ }
      button.disabled = false;

      if (sent) {
        form.reset();
        showStatus("contact.ok", "ok");
        return;
      }
      const links = buildLinks(name, email, message);
      document.getElementById("send-mailto").href = links.mailto;
      document.getElementById("send-gmail").href = links.gmail;
      choice.hidden = false;
      showStatus("contact.fail", "error");
      document.getElementById("send-mailto").focus();
    });
  }

  renderGallery();
  setupForm();
})();
