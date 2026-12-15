# EduPravesh website

Single-page website for **EduPravesh**, an admission and career guidance service in Bengaluru, Karnataka.

Plain HTML, CSS and vanilla JavaScript. No frameworks and no build step. It is hosted on GitHub Pages.

## Files

| File | What it is |
|---|---|
| `index.html` | All page content and sections, plus SEO and Open Graph tags |
| `style.css` | Styles (light theme, mobile-first) |
| `script.js` | Mobile menu, fade-in on scroll, FAQ accordion, contact form to WhatsApp |
| `images/` | `favicon.svg`, `founder.jpg` (placeholder), `og-image.jpg` (link preview, 1200×630) |

## Run locally

Open `index.html` in a browser. That's it.

## Contact details and where they live

| Detail | Where |
|---|---|
| WhatsApp number | `WHATSAPP_NUMBER` at the top of `script.js` (digits with country code, e.g. `917411195079`) |
| Phone, email, office address, hours | Contact section of `index.html` |
| Site URL (`pavanchikkodikar.github.io/edupravesh`) | Canonical and Open Graph tags in the `<head>` of `index.html` |
| Founder photo | `images/founder.jpg` is still a placeholder: replace with a real square photo (600×600 or larger), same file name |

The testimonials are labelled **Sample testimonials**. Replace them with real reviews, and only then remove the "Sample" labels.

## Content rules

- Never promise guaranteed seats. Never mention paying for seats or capitation (illegal in Karnataka).
- MBBS/BDS management and NRI seats are allotted only through NEET counselling (KEA/MCC). We guide students through that process.
- College names are text only. No logos, and no claim of official partnership.
- Mentors are described as "mentors with experience at top tech companies". No company names or logos.
- The footer must keep: "We provide guidance only and do not sell seats or accept capitation fees."

## Deploying updates

Commit and push to the `main` branch. GitHub Pages republishes in about a minute.

After changing the preview image or text, WhatsApp may keep showing the old preview for a while because it caches link previews.
