<div align="center">
  <video src="https://github.com/user-attachments/assets/7e124c12-efec-4d01-8079-86afc5fd9631" width="100%" controls autoplay muted loop>
    Your browser does not support the video tag.
  </video>
  <p><i>TechFest Landing Page Version 1.</i></p>
</div>
# Techfest IIT Bombay 2026 - Landing Page

Welcome to the official landing page for **Techfest IIT Bombay 2026**, Asia's Largest Science & Technology Festival!

## 🚀 Overview

This repository contains the front-end code for the Techfest 2026 landing page. The design is a futuristic, highly interactive, and visually stunning web experience built to showcase the scale and prestige of the event.

### Features
- **Immersive Animations:** Features an interactive Matrix-style digital rain background spanning the entire page, dynamic hover glows, and smooth scroll-triggered reveals using GSAP.
- **Glassmorphic UI:** Modern "glass" frosted card designs that blend beautifully with the cyberpunk/tech aesthetic.
- **3D Card Tilting:** Interactive event and speaker cards that react to mouse movements for a premium feel.
- **Responsive Design:** Fully fluid layout adapting beautifully to desktop, tablet, and mobile screens.
- **No-Framework Vanilla Stack:** Pure HTML, CSS, and JS. Lightweight, fast, and optimized for performance without heavy framework overhead.

## 📁 Project Structure

- `index.html` - The main entry point containing the page structure and semantic markup.
- `styles/` - Modular CSS architecture.
  - `reset.css` - Baseline resets.
  - `variables.css` - Design tokens (colors, fonts, spacing).
  - `typography.css` - Font rules and text styles.
  - `animations.css` - CSS keyframes and motion classes.
  - `components.css` - Reusable UI elements (buttons, badges, cards).
  - `main.css` - Core layout and section-specific styling.
- `animations/` - Core interactive animation logic.
  - `digitalRain.js` - Global matrix rain canvas overlay.
  - `cardTilt.js` - 3D hover effects.
  - `magnetic.js` - Magnetic button cursor interactions.
  - `init.js` - Master bootstrap and GSAP scroll triggers.
- `hooks/` & `utils/` - JavaScript utilities and helpers for scroll observers, parallax, and data handling.

## 🛠️ How to Run Locally

Because the project relies on native JavaScript modules and `canvas` interactions, you should run it on a local web server to prevent browser CORS issues.

**Using npx (Node.js)**
1. Open your terminal in the project directory.
2. Run the following command:
   ```bash
   npx serve .
   ```
3. Open `http://localhost:3000` in your web browser.

**Using Python**
1. Open your terminal in the project directory.
2. Run the following command:
   ```bash
   python -m http.server
   ```
3. Open `http://localhost:8000` in your web browser.

## 🎨 Design System

- **Primary Colors:** Cyan (`#00f5ff`) and Magenta (`#ff00cc`).
- **Typography:** *Orbitron* for display headings and *Space Grotesk* for body text.
- **Theme:** Dark mode by default, featuring deep space backgrounds overlaid with vibrant neon accents and circuit board motifs.

---

*Designed and engineered for humanity. See you at Techfest 2026!*
