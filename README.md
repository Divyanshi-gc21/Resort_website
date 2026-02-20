# Aurelia Resort Website

A luxury multi-page resort website with a light premium visual style, immersive imagery, and booking-focused user flow.

## Pages

- `index.html` - Home page with hero, highlights, trust section, gallery, and booking CTAs.
- `about.html` - Resort story, sustainability, architecture, hospitality philosophy, and scenic section.
- `accommodations.html` - Detailed room categories with multiple cards and `Select & Book` actions.
- `booking.html` - Booking form with selected-room details, live summary, and pricing calculation.
- `contact.html` - Contact form, resort details, social links, and map embed.

## Tech Stack

- HTML5
- Tailwind CSS (CDN)
- Custom CSS (`styles.css`)
- Vanilla JavaScript (`app.js`)
- GSAP + ScrollTrigger (CDN)

## Main Features

- Sticky transparent navbar with blur on scroll
- Page transition overlay and loader animation
- Scroll progress indicator
- Reveal animations and parallax effects
- Responsive design (mobile + desktop)
- Accommodation selection flow:
  - User selects a room in `accommodations.html`
  - Redirect to `booking.html?room=<room-id>`
  - Booking page auto-loads matching room name, description, features, and price
- Live booking summary:
  - Nights calculation from check-in/check-out
  - Dynamic total cost update

## Project Structure

- `index.html`
- `about.html`
- `contact.html`
- `accommodations.html`
- `booking.html`
- `styles.css`
- `app.js`

## How To Run

This is a static website. You can open `index.html` directly in a browser.

Recommended options:

1. Open folder in VS Code and use **Live Server**.
2. Or run any local static server and open the shown localhost URL.

## Notes

- Fonts and libraries are loaded via CDN, so internet is required for full visual rendering.
- Images are loaded from Unsplash URLs.
