# Biber (BikeAI) — Front-End Web Concept

An early static web prototype for **Biber (BikeAI)**, a smart electric bike and campus mobility concept inspired by student mobility around Suez Canal University in Ismailia, Egypt. Built with plain HTML, CSS, JavaScript, and a local JSON catalog to showcase a landing page, bike listings, a detail view, and a browser-persisted cart.

## Pages & Features

- **`biber.html` (`stylebib.css`, `script.js`):** Single-page layout featuring a sticky navigation bar (`logo.png`), hero image (`te.jpg`), smooth scroll helpers (`scrollToHome`, `scrollToBikes`, `scrollToContact`, `scrollToabout`), an overview section with an animated visual (`gi.gif`), a dynamically rendered shop grid (`#bike-list`), a client-side contact form (`#contactForm`), and an info/about section (`Belall.jpg`).
- **`bike1d.html` (`bik.css`):** Dynamic bike details page reading `bikeIndex` from the URL query string (`?bikeIndex=...`), loading item details from `bikes.json`, and saving selected bikes to `localStorage` under `'cart'`.
- **`cart.html` (`cart.css`):** Shopping cart view that reads `'cart'` from `localStorage`, renders saved items with a **Remove** button, and updates storage on removal.
- **`bikes.json`:** JSON dataset of 20 bicycle and e-bike entries (including *Trinx M100*, *Giant Talon*, *Turbo Vado*, *Trek Marlin 7*, *Cannondale Trail*, and more) with descriptions, three bulleted features each, and prices.

## Tech Stack

- **Markup & Styling:** HTML5, CSS3 (`stylebib.css`, `bik.css`, `cart.css`, plus inline styles)
- **Scripting & Data:** Vanilla JavaScript (`fetch`, `localStorage`, DOM manipulation), `bikes.json`
- **Media Assets:** `logo.png`, `te.jpg`, `gi.gif`, `Belall.jpg`, `mn.jpeg`

## Notes from an Earlier Build

This repository is an archived early front-end prototype and is not wired to a backend server or payment system:
- Contact form submissions currently log to the browser console and show a confirmation alert rather than sending data to an API.
- Bike card, detail, and cart image paths point to `/photos/bike<n>.jpeg` (and `bike1d.html` has a fallback `src="bike1.jpeg"`), while the root folder currently includes `te.jpg`, `gi.gif`, `logo.png`, `mn.jpeg`, and `Belall.jpg`.
- There are a few minor HTML/CSS quirks left over from early iteration (such as two CSS files for bike details—`bik.css` linked in `bike1d.html` and `.bike-details` rules in `stylebib.css`, inline `<style>` in `cart.html`, and a stray `a` tag after `.bike` in `stylebib.css`).

## How to Run Locally

Because `script.js` and `bike1d.html` use `fetch('bikes.json')`, serve the project folder through a local static web server (such as the VS Code Live Server extension or `python -m http.server`) and open `biber.html` in a browser.
