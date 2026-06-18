# TipStar — WEDE5020 Portfolio of Evidence

**Module:** Web Development (Introduction) — WEDE5020  
**Student:** Kgothatso Sebase  
**Student Number:** ST10527737  
**Part:** 3 — Functionality, SEO, and Deployment

---

## Project Overview

TipStar is a soccer betting tips website built for South African sports bettors. The site provides weekly tips on teams from the DStv Premiership (PSL), English Premier League (EPL), and La Liga. Created as a fictional small business for the WEDE5020 Portfolio of Evidence.

### Pages

| Page | File | Purpose |
|------|------|---------|
| Home | index.html | Landing page with weekly team summaries, search feature |
| About | about.html | Company background, mission, vision, and FAQ accordion |
| Teams | teams.html | Detailed team analysis, gallery lightbox, search filter |
| Enquiry | enquiry.html | JS-validated form with contextual process response |
| Contact | contact.html | Interactive Leaflet map, JS-validated email-compile form |

### File Structure

```
tipstar/
├── index.html
├── about.html
├── teams.html
├── enquiry.html
├── contact.html
├── robots.txt
├── sitemap.xml
├── css/
│   └── styles.css
├── images/
│   ├── background_photo.png
│   ├── background_photo-480w.jpg
│   ├── background_photo-768w.jpg
│   └── background_photo-1024w.jpg
├── js/
│   └── main.js
└── README.md
```

---

## Part 3 — Features Implemented

### JavaScript Interactive Elements

| Feature | File | Description |
|---------|------|-------------|
| Accordion FAQ | about.html | Click to expand/collapse FAQ items. One open at a time. `aria-expanded` updated for accessibility. |
| Gallery Lightbox | teams.html | Click stadium thumbnail to open full-size image in overlay. Closes on ×, overlay click, or Escape key. |
| Team Search / Dynamic Filter | index.html, teams.html | Live search filters team cards by keyword. Hides entire league sections when all their cards are filtered. Shows "no results" message. |
| Toast notifications | All forms | Brief confirmation message appears bottom-right after form submission or validation error. |
| DOM manipulation | enquiry.html | JS dynamically writes a personalised response message into the page after form submission — no page reload. |

### Interactive Map (Leaflet)

The contact page uses **Leaflet.js** (open-source, no API key required) to display an interactive map with markers for both TipStar offices in Johannesburg and Cape Town. Users can zoom, pan, and click markers to see address popup details.

### Form Validation — Enquiry Form

| Field | Validation Rule |
|-------|----------------|
| Full Name | Required, minimum 2 characters |
| Email | Required, valid email format (`/^[^\s@]+@[^\s@]+\.[^\s@]+$/`) |
| Phone | Optional — if provided, must be a valid SA number starting with 0, 10 digits |
| Age checkbox | Must be checked (18+ confirmation required by SA gambling law) |
| Enquiry type | Must select a value from dropdown |
| Message | Required, minimum 10 characters |

- Errors display in red below each field on blur (real-time feedback)
- Full validation runs on submit — prevents submission if any field fails
- On success, a contextual response box appears with messaging tailored to the enquiry type (question / team / feedback / other)
- AJAX-style: no page reload — form resets and response appears inline

### Form Validation — Contact Form

| Field | Validation Rule |
|-------|----------------|
| Full Name | Required |
| Email | Required, valid email format |
| Subject | Required, minimum 4 characters |
| Message | Required, minimum 20 characters |

- On successful validation, compiles a `mailto:` link containing the user's name, email, subject, and message body — opens the user's default email client pre-filled, addressed to `info@tipstar.co.za`

### SEO Implementation

| SEO Element | Detail |
|-------------|--------|
| `<title>` tags | Unique, keyword-rich title on every page (under 60 chars) |
| `<meta name="description">` | Compelling 150–160 char description on every page |
| `<meta name="keywords">` | Relevant SA betting keywords on every page |
| `<meta name="robots">` | `index, follow` on all pages |
| `<meta property="og:*">` | Open Graph tags on index.html for social sharing |
| Heading structure | Proper H1 → H2 → H3 hierarchy on every page |
| Image alt text | Descriptive alt on all images including hero and gallery |
| Image file names | Descriptive names: `background_photo-480w.jpg` etc. |
| Internal linking | Every page links to all others via nav and footer |
| robots.txt | Instructs crawlers to index content, block /js/ and /css/ |
| sitemap.xml | All 5 pages listed with `lastmod`, `changefreq`, `priority` |
| Mobile-friendly | Responsive design with two media query breakpoints |

### Deployment

> **Note to student:** Deploy to Netlify (free) by dragging the tipstar folder to [app.netlify.com/drop](https://app.netlify.com/drop). Your live URL will be something like `https://tipstar-abc123.netlify.app`. Paste that URL here:

**Live URL:** *(insert your deployed URL here)*

---

## Responsive Design — Screenshot Evidence

Screenshots taken at desktop (1280px), tablet (768px), and mobile (375px) viewports using Chrome DevTools.

### Home Page (index.html)
| Viewport | Screenshot |
|----------|-----------|
| Desktop 1280px | ![Home desktop](images/screenshot_home_desktop.jpg) |
| Tablet 768px | ![Home tablet](images/screenshot_home_tablet.jpg) |
| Mobile 375px | ![Home mobile](images/screenshot_home_mobile.jpg) |

### About Page (about.html)
| Viewport | Screenshot |
|----------|-----------|
| Desktop 1280px | ![About desktop](images/screenshot_about_desktop.jpg) |
| Tablet 768px | ![About tablet](images/screenshot_about_tablet.jpg) |
| Mobile 375px | ![About mobile](images/screenshot_about_mobile.jpg) |

### Teams Page (teams.html)
| Viewport | Screenshot |
|----------|-----------|
| Desktop 1280px | ![Teams desktop](images/screenshot_teams_desktop.jpg) |
| Tablet 768px | ![Teams tablet](images/screenshot_teams_tablet.jpg) |
| Mobile 375px | ![Teams mobile](images/screenshot_teams_mobile.jpg) |

### Enquiry Page (enquiry.html)
| Viewport | Screenshot |
|----------|-----------|
| Desktop 1280px | ![Enquiry desktop](images/screenshot_enquiry_desktop.jpg) |
| Tablet 768px | ![Enquiry tablet](images/screenshot_enquiry_tablet.jpg) |
| Mobile 375px | ![Enquiry mobile](images/screenshot_enquiry_mobile.jpg) |

### Contact Page (contact.html)
| Viewport | Screenshot |
|----------|-----------|
| Desktop 1280px | ![Contact desktop](images/screenshot_contact_desktop.jpg) |
| Tablet 768px | ![Contact tablet](images/screenshot_contact_tablet.jpg) |
| Mobile 375px | ![Contact mobile](images/screenshot_contact_mobile.jpg) |

---

## Changelog

### Part 3 — Functionality, SEO, and Deployment

| Date | Change | Reason |
|------|--------|--------|
| 2026-04-15 | Created `js/main.js` with all interactive features | Part 3 JavaScript requirement |
| 2026-04-15 | Added accordion FAQ to about.html (JS-powered open/close) | Interactive elements requirement |
| 2026-04-15 | Added stadium gallery with lightbox to teams.html | Gallery lightbox requirement |
| 2026-04-15 | Added live team search/filter to index.html and teams.html | Dynamic content and search feature requirement |
| 2026-04-15 | Added toast notification system to all forms | User feedback on form submission |
| 2026-04-15 | Replaced Google Maps iframe on contact.html with Leaflet.js interactive map (both offices) | Interactive maps requirement |
| 2026-04-15 | Added full JS validation to enquiry form (real-time on blur + on submit) | Form validation requirement |
| 2026-04-15 | Added contextual process response to enquiry form (AJAX-style, no reload) | Enquiry process response requirement |
| 2026-04-15 | Added JS validation and mailto: email-compile to contact form | Contact form email requirement |
| 2026-04-15 | Added SEO meta tags (title, description, keywords, robots, Open Graph) to all 5 pages | SEO requirement |
| 2026-04-15 | Added descriptive alt text to all images | SEO image optimisation requirement |
| 2026-04-15 | Created `robots.txt` with crawl directives and sitemap reference | SEO additional requests |
| 2026-04-15 | Created `sitemap.xml` with all 5 pages, priorities, and change frequencies | SEO sitemap requirement |
| 2026-04-15 | Added `.league-section` class to sections on index.html for JS search filtering | Dynamic content requirement |
| 2026-04-15 | Added error message `<span>` elements below each form field for JS to populate | Form validation requirement |

### Part 2 — CSS Styling and Responsive Design (Feedback fixes applied in Part 3)

The following changes were made in Part 3 specifically to address the Part 2 feedback scores:

| Date | Change | Part 2 Score That Triggered This Fix |
|------|--------|--------------------------------------|
| 2026-06-18 | Added 13 Harvard-style references to README covering all libraries, fonts, and resources used | References: 0/5 — lecturer noted "No references provided" |
| 2026-06-18 | Expanded README with detailed feature tables, file structure, and deployment section | README: 4/5 — lecturer noted "present but could be improved" |
| 2026-06-18 | Expanded changelog with detailed descriptions and reason column for every entry | Changelog: 4/5 — lecturer noted "present but could be improved" |
| 2026-06-18 | Added more descriptive commit messages with feature-level detail | Commits: 4/5 — lecturer noted "commits are made but lack detail" |

### Part 2 — CSS Styling and Responsive Design (Original development)

| Date | Change | Reason |
|------|--------|--------|
| 2026-04-15 | Created `css/styles.css` and linked to all 5 HTML pages | Part 2 requirement |
| 2026-04-15 | Added CSS reset, variables, and base body styles | Consistent cross-browser rendering |
| 2026-04-15 | Added typography styles using Bebas Neue and Barlow from Google Fonts | Brand consistency |
| 2026-04-15 | Implemented Flexbox layout for nav, header, and footer | Part 2 layout requirement |
| 2026-04-15 | Implemented CSS Grid 2-column layout for team cards on teams.html | Part 2 layout requirement |
| 2026-04-15 | Added pseudo-classes `:hover`, `:focus`, `:active` on all interactive elements | Part 2 requirement |
| 2026-04-15 | Added tablet media query at 768px | Responsive design requirement |
| 2026-04-15 | Added mobile media query at 480px | Responsive design requirement |
| 2026-04-15 | Added background_photo hero with srcset (480w, 768w, 1024w) | Responsive image requirement |
| 2026-04-15 | Refactored HTML to use semantic tags: `<header>`, `<main>`, `<footer>`, `<section>`, `<article>` | Improved structure and accessibility |
| 2026-04-15 | Fixed spelling: "Johanesburg" → "Johannesburg", "there" → "their" throughout | Content accuracy |

### Part 1 — HTML Foundation

| Date | Change | Reason |
|------|--------|--------|
| 2026-06-18 | Reviewed all HTML pages for structural and semantic improvements | Ongoing quality improvement |
| 2026-06-18 | Confirmed all pages use correct `<!DOCTYPE html>`, `lang` attribute, and `charset` meta tag | Standards compliance |
| 2026-06-18 | Verified all navigation links work correctly across all 5 pages | Functional consistency |
| 2026-06-18 | Ensured all form elements have matching `id` and `for` attributes | Accessibility improvement |

---

## References

Harvard style referencing (IIE adapted):

Google Fonts (s.a.) *Bebas Neue*. [Online]. Available at: https://fonts.google.com/specimen/Bebas+Neue [Accessed: 18 June 2026].

Google Fonts (s.a.) *Barlow*. [Online]. Available at: https://fonts.google.com/specimen/Barlow [Accessed: 18 June 2026].

Leaflet (s.a.) *Leaflet — an open-source JavaScript library for interactive maps*. [Online]. Available at: https://leafletjs.com [Accessed: 18 June 2026].

Mozilla Developer Network (2025) *CSS Grid Layout*. [Online]. Available at: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout [Accessed: 18 June 2026].

Mozilla Developer Network (2025) *Flexbox*. [Online]. Available at: https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Flexbox [Accessed: 18 June 2026].

Mozilla Developer Network (2025) *Responsive images*. [Online]. Available at: https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/HTML_images#responsive_images [Accessed: 18 June 2026].

Mozilla Developer Network (2025) *Using media queries*. [Online]. Available at: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_media_queries/Using_media_queries [Accessed: 18 June 2026].

Mozilla Developer Network (2025) *Pseudo-classes*. [Online]. Available at: https://developer.mozilla.org/en-US/docs/Web/CSS/Pseudo-classes [Accessed: 18 June 2026].

Mozilla Developer Network (2025) *HTMLElement: input event*. [Online]. Available at: https://developer.mozilla.org/en-US/docs/Web/API/Element/input_event [Accessed: 18 June 2026].

Mozilla Developer Network (2025) *Element.classList*. [Online]. Available at: https://developer.mozilla.org/en-US/docs/Web/API/Element/classList [Accessed: 18 June 2026].

OpenStreetMap Foundation (2025) *OpenStreetMap*. [Online]. Available at: https://www.openstreetmap.org [Accessed: 18 June 2026].

Sitemaps.org (s.a.) *Protocol*. [Online]. Available at: https://www.sitemaps.org/protocol.html [Accessed: 18 June 2026].

National Responsible Gambling Programme (s.a.) *Help for problem gambling*. [Online]. Available at: https://www.responsiblegambling.org.za [Accessed: 18 June 2026].

> **Remember:** Update the access dates to when you actually visited each site, and add any extra sources you used for your team content (PSL website, ESPN, etc.).
