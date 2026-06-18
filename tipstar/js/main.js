/* =============================================
   TipStar — js/main.js
   Part 3: Interactive Elements, Form Validation,
   Dynamic Content, and Search Functionality
   ============================================= */

'use strict';

/* ============================================
   1. ACCORDION (about.html)
   Toggles FAQ items open and closed using
   DOM manipulation and CSS class toggling.
   ============================================ */
function initAccordion() {
  const buttons = document.querySelectorAll('.accordion-btn');
  if (!buttons.length) return;

  buttons.forEach(btn => {
    btn.addEventListener('click', function () {
      const body = this.nextElementSibling;
      const isOpen = body.classList.contains('open');

      // Close all other open items first
      document.querySelectorAll('.accordion-body.open').forEach(b => {
        b.classList.remove('open');
        b.previousElementSibling.setAttribute('aria-expanded', 'false');
      });

      // Toggle the clicked item
      if (!isOpen) {
        body.classList.add('open');
        this.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

/* ============================================
   2. LIGHTBOX GALLERY (teams.html)
   Clicking a gallery thumbnail opens the image
   in a full-screen overlay.
   ============================================ */
function initLightbox() {
  const overlay = document.getElementById('lightbox-overlay');
  if (!overlay) return;

  const lightboxImg    = overlay.querySelector('.lightbox-img');
  const lightboxCaption = overlay.querySelector('.lightbox-caption');
  const closeBtn       = overlay.querySelector('.lightbox-close');
  const thumbs         = document.querySelectorAll('.gallery-thumb');

  // Open lightbox on thumbnail click
  thumbs.forEach(thumb => {
    thumb.addEventListener('click', function () {
      lightboxImg.src    = this.dataset.full || this.src;
      lightboxImg.alt    = this.alt;
      lightboxCaption.textContent = this.dataset.caption || this.alt;
      overlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  // Close on button click
  closeBtn.addEventListener('click', closeLightbox);

  // Close on overlay background click
  overlay.addEventListener('click', function (e) {
    if (e.target === overlay) closeLightbox();
  });

  // Close on Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeLightbox();
  });

  function closeLightbox() {
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }
}

/* ============================================
   3. TEAM SEARCH / DYNAMIC CONTENT FILTER
   (teams.html and index.html)
   Filters visible team cards by keyword.
   Shows a "no results" message when nothing matches.
   ============================================ */
function initSearch() {
  const searchInput = document.getElementById('team-search');
  if (!searchInput) return;

  const searchBtn    = document.getElementById('search-btn');
  const noResults    = document.getElementById('no-results');
  const teamCards    = document.querySelectorAll('.team-card');
  const leagueSections = document.querySelectorAll('.league-section');

  function runSearch() {
    const query = searchInput.value.toLowerCase().trim();
    let visibleCount = 0;

    teamCards.forEach(card => {
      const text = card.textContent.toLowerCase();
      const match = !query || text.includes(query);
      card.style.display = match ? '' : 'none';
      if (match) visibleCount++;
    });

    // Hide entire league section if all its cards are hidden
    leagueSections.forEach(section => {
      const cards = section.querySelectorAll('.team-card');
      const anyVisible = Array.from(cards).some(c => c.style.display !== 'none');
      section.style.display = anyVisible ? '' : 'none';
    });

    if (noResults) {
      noResults.style.display = visibleCount === 0 ? 'block' : 'none';
    }
  }

  // Search on button click
  if (searchBtn) searchBtn.addEventListener('click', runSearch);

  // Search on Enter key
  searchInput.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') { e.preventDefault(); runSearch(); }
  });

  // Live search on each keystroke
  searchInput.addEventListener('input', runSearch);
}

/* ============================================
   4. TOAST NOTIFICATION
   Shows a short message at the bottom-right of
   the screen, then fades it out automatically.
   ============================================ */
function showToast(message, duration = 3500) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), duration);
}

/* ============================================
   5. FORM VALIDATION HELPERS
   Reusable functions used by both forms.
   ============================================ */

// Show or hide an error message below a field
function setError(field, msgEl, message) {
  field.classList.add('invalid');
  field.classList.remove('valid');
  if (msgEl) {
    msgEl.textContent = message;
    msgEl.classList.add('visible');
  }
}

function clearError(field, msgEl) {
  field.classList.remove('invalid');
  field.classList.add('valid');
  if (msgEl) {
    msgEl.textContent = '';
    msgEl.classList.remove('visible');
  }
}

// Validate SA phone number: 10 digits, starts with 0
function isValidSAPhone(value) {
  return /^0\d{9}$/.test(value.replace(/[\s-]/g, ''));
}

// Validate email format
function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

/* ============================================
   6. ENQUIRY FORM VALIDATION & RESPONSE
   (enquiry.html)
   Validates all fields with JS, then shows a
   contextual response based on the enquiry type.
   ============================================ */
function initEnquiryForm() {
  const form = document.getElementById('enquiry-form');
  if (!form) return;

  const fields = {
    name:    { el: document.getElementById('name'),    msg: document.getElementById('name-error') },
    email:   { el: document.getElementById('email'),   msg: document.getElementById('email-error') },
    phone:   { el: document.getElementById('phone'),   msg: document.getElementById('phone-error') },
    age:     { el: document.getElementById('age'),     msg: document.getElementById('age-error') },
    type:    { el: document.getElementById('type'),    msg: document.getElementById('type-error') },
    message: { el: document.getElementById('message'), msg: document.getElementById('message-error') }
  };

  const responseBox = document.getElementById('enquiry-response');

  // Real-time validation on blur
  fields.name.el.addEventListener('blur', () => validateName());
  fields.email.el.addEventListener('blur', () => validateEmail());
  fields.phone.el.addEventListener('blur', () => validatePhone());
  fields.message.el.addEventListener('blur', () => validateMessage());
  fields.type.el.addEventListener('change', () => validateType());

  function validateName() {
    const val = fields.name.el.value.trim();
    if (!val) { setError(fields.name.el, fields.name.msg, 'Full name is required.'); return false; }
    if (val.length < 2) { setError(fields.name.el, fields.name.msg, 'Name must be at least 2 characters.'); return false; }
    clearError(fields.name.el, fields.name.msg); return true;
  }

  function validateEmail() {
    const val = fields.email.el.value.trim();
    if (!val) { setError(fields.email.el, fields.email.msg, 'Email address is required.'); return false; }
    if (!isValidEmail(val)) { setError(fields.email.el, fields.email.msg, 'Please enter a valid email address.'); return false; }
    clearError(fields.email.el, fields.email.msg); return true;
  }

  function validatePhone() {
    const val = fields.phone.el.value.trim();
    if (!val) { clearError(fields.phone.el, fields.phone.msg); return true; } // optional
    if (!isValidSAPhone(val)) { setError(fields.phone.el, fields.phone.msg, 'Enter a valid SA number (e.g. 082 123 4567).'); return false; }
    clearError(fields.phone.el, fields.phone.msg); return true;
  }

  function validateType() {
    const val = fields.type.el.value;
    if (!val) { setError(fields.type.el, fields.type.msg, 'Please select an enquiry type.'); return false; }
    clearError(fields.type.el, fields.type.msg); return true;
  }

  function validateMessage() {
    const val = fields.message.el.value.trim();
    if (!val) { setError(fields.message.el, fields.message.msg, 'Message is required.'); return false; }
    if (val.length < 10) { setError(fields.message.el, fields.message.msg, 'Message must be at least 10 characters.'); return false; }
    clearError(fields.message.el, fields.message.msg); return true;
  }

  function validateAge() {
    if (!fields.age.el.checked) {
      setError(fields.age.el, fields.age.msg, 'You must confirm you are 18 or older.');
      return false;
    }
    clearError(fields.age.el, fields.age.msg); return true;
  }

  // Build a contextual response based on enquiry type
  function buildResponse(type, name) {
    const responses = {
      question: {
        title: 'Thanks for your question, ' + name + '!',
        body:  'Our team will review your question and get back to you within 1–2 business days. You can also browse our <a href="teams.html">Teams page</a> for the latest tips.'
      },
      team: {
        title: 'Team Enquiry Received, ' + name + '!',
        body:  'We will research your requested team and send you a detailed breakdown within 2–3 business days. Check our <a href="teams.html">Teams page</a> to see if they are already featured this week.'
      },
      feedback: {
        title: 'Thank you for your feedback, ' + name + '!',
        body:  'We really appreciate you taking the time to share your thoughts. Your feedback helps us improve TipStar for every user.'
      },
      other: {
        title: 'Message received, ' + name + '!',
        body:  'We have received your enquiry and will get back to you as soon as possible. Typical response time is 1–2 business days.'
      }
    };
    return responses[type] || responses.other;
  }

  // Form submit handler — AJAX-style (no page reload)
  form.addEventListener('submit', function (e) {
    e.preventDefault();

    // Run all validators
    const valid = [
      validateName(),
      validateEmail(),
      validatePhone(),
      validateAge(),
      validateType(),
      validateMessage()
    ].every(Boolean);

    if (!valid) {
      showToast('Please fix the errors highlighted in red.');
      return;
    }

    // Simulate AJAX submission with a short delay
    const submitBtn = form.querySelector('input[type="submit"]');
    submitBtn.value = 'Sending…';
    submitBtn.disabled = true;

    setTimeout(() => {
      const name     = fields.name.el.value.trim().split(' ')[0];
      const type     = fields.type.el.value;
      const response = buildResponse(type, name);

      // Show response box
      if (responseBox) {
        responseBox.querySelector('h3').textContent = response.title;
        responseBox.querySelector('p').innerHTML    = response.body;
        responseBox.style.display = 'block';
        responseBox.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }

      form.reset();
      // Clear all valid/invalid states after reset
      Object.values(fields).forEach(f => {
        f.el.classList.remove('valid', 'invalid');
      });

      submitBtn.value    = 'Send Enquiry';
      submitBtn.disabled = false;
      showToast('Enquiry sent successfully!');
    }, 900);
  });
}

/* ============================================
   7. CONTACT FORM VALIDATION & EMAIL COMPILE
   (contact.html)
   Validates input, then compiles a mailto: link
   so the user can send an email in their
   default mail client.
   ============================================ */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const fields = {
    name:    { el: document.getElementById('contact-name'),    msg: document.getElementById('cname-error') },
    email:   { el: document.getElementById('contact-email'),   msg: document.getElementById('cemail-error') },
    subject: { el: document.getElementById('contact-subject'), msg: document.getElementById('csubject-error') },
    message: { el: document.getElementById('contact-message'), msg: document.getElementById('cmessage-error') }
  };

  // Real-time validation on blur
  fields.name.el.addEventListener('blur',    () => validateCName());
  fields.email.el.addEventListener('blur',   () => validateCEmail());
  fields.subject.el.addEventListener('blur', () => validateCSubject());
  fields.message.el.addEventListener('blur', () => validateCMessage());

  function validateCName() {
    const val = fields.name.el.value.trim();
    if (!val) { setError(fields.name.el, fields.name.msg, 'Your name is required.'); return false; }
    clearError(fields.name.el, fields.name.msg); return true;
  }

  function validateCEmail() {
    const val = fields.email.el.value.trim();
    if (!val) { setError(fields.email.el, fields.email.msg, 'Email address is required.'); return false; }
    if (!isValidEmail(val)) { setError(fields.email.el, fields.email.msg, 'Please enter a valid email address.'); return false; }
    clearError(fields.email.el, fields.email.msg); return true;
  }

  function validateCSubject() {
    const val = fields.subject.el.value.trim();
    if (!val) { setError(fields.subject.el, fields.subject.msg, 'Subject is required.'); return false; }
    if (val.length < 4) { setError(fields.subject.el, fields.subject.msg, 'Subject must be at least 4 characters.'); return false; }
    clearError(fields.subject.el, fields.subject.msg); return true;
  }

  function validateCMessage() {
    const val = fields.message.el.value.trim();
    if (!val) { setError(fields.message.el, fields.message.msg, 'Message is required.'); return false; }
    if (val.length < 20) { setError(fields.message.el, fields.message.msg, 'Message must be at least 20 characters.'); return false; }
    clearError(fields.message.el, fields.message.msg); return true;
  }

  // On submit — compile mailto: link and open user's email client
  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const valid = [
      validateCName(),
      validateCEmail(),
      validateCSubject(),
      validateCMessage()
    ].every(Boolean);

    if (!valid) {
      showToast('Please fix the errors highlighted in red.');
      return;
    }

    const to      = 'info@tipstar.co.za';
    const from    = fields.name.el.value.trim();
    const email   = fields.email.el.value.trim();
    const subject = encodeURIComponent(fields.subject.el.value.trim());
    const body    = encodeURIComponent(
      'From: ' + from + ' <' + email + '>\n\n' +
      fields.message.el.value.trim()
    );

    // Open the user's email client with the compiled message
    window.location.href = 'mailto:' + to + '?subject=' + subject + '&body=' + body;

    showToast('Opening your email client…');
    form.reset();
    Object.values(fields).forEach(f => f.el.classList.remove('valid', 'invalid'));
  });
}

/* ============================================
   8. INITIALISE ALL FEATURES ON DOM READY
   ============================================ */
document.addEventListener('DOMContentLoaded', function () {
  initAccordion();
  initLightbox();
  initSearch();
  initEnquiryForm();
  initContactForm();
});
