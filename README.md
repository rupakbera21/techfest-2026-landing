<div align="center">
  <video src="https://github.com/user-attachments/assets/a85a5d6f-cfda-49fa-bafa-549590a005fb" width="100%" controls autoplay muted loop>
    Your browser does not support the video tag.
  </video>
  <p><i>TechFest Landing Page v2</i></p>
</div>
# Techfest IIT Bombay 2026 - Landing Page

Welcome to the official landing page for **Techfest IIT Bombay 2026**, Asia's Largest Science & Technology Festival!

## 🚀 Overview

This repository contains the front-end code for the Techfest 2026 landing page. The design is a futuristic, highly interactive, and visually stunning web experience built to showcase the scale and prestige of the event.

### Features
- **Premium 3D "Shattering Tech Core":** A custom WebGL centerpiece using Three.js (a highly realistic glass and metal Torus Knot) that physically shatters into hundreds of floating shards as you scroll through the page.
- **Cinematic Apple-Style Scroll Depth:** Replaces standard 2D scrolling with GSAP-powered Z-axis camera zooms, making sections fly towards the user for a physical 3D tunnel sensation.
- **Glassmorphic UI:** Modern "glass" frosted card designs that blend beautifully with the cyberpunk/tech aesthetic.
- **Premium Magnetic 3D Interactions:** Buttons and interactive elements physically tilt and pull toward the cursor, mimicking high-end tvOS interfaces.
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
  - `cardTilt.js` - 3D hover effects.
  - `magnetic.js` - Premium magnetic button cursor interactions.
  - `init.js` - Master bootstrap and GSAP scroll triggers.
  - `sectionTransitions.js` - GSAP Z-axis scroll depth animations.
- `utils/` - JavaScript utilities and WebGL core.
  - `threeScene.js` - Master Three.js scene setup.
  - `threeTechCore.js` - The Shattering Tech Core WebGL implementation.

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
