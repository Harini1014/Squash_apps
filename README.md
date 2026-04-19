# Squash

## Project Overview
Squash is a modern single-page marketing experience built with Next.js (App Router), React, and TypeScript. The current implementation delivers a premium landing page concept for a digital brand named Nexora, with an emphasis on visual hierarchy, motion, and responsive behavior across desktop and mobile.

## What Has Been Implemented
- App Router setup with a clean entry point and component-based page composition.
- Reusable page sections: Navbar, Hero, and Brands marquee.
- Interactive spotlight effect that follows cursor movement.
- Animated mobile navigation panel with a custom GSAP-powered flowing menu.
- Hero section with image-led layout, animated reveal text treatment, and primary CTA.
- Continuous brand ticker at the bottom with pause-on-hover behavior.
- Responsive layout and typography tuning across multiple breakpoints.
- Motion accessibility support using reduced-motion media query handling.

## Tech Stack
- Framework: Next.js 16
- UI: React 19
- Language: TypeScript
- Styling: Global CSS with utility classes from Bootstrap where useful
- Animation: GSAP (custom marquee and interaction effects)
- Quality: ESLint with Next.js configuration

## Project Structure
- src/app: App Router entry files and global styles
- src/components: Reusable UI components for page sections and interactions
- public: Static assets directory

## Run Locally
1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Open the app in your browser:

http://localhost:3000

## Available Scripts
- npm run dev: Start local development server
- npm run build: Create production build
- npm run start: Run production build locally
- npm run lint: Run lint checks

## Current Status
The foundational UI experience is complete and functional. Core interactive elements, responsive behavior, and animation systems are already in place. The project is ready for next-phase enhancements such as linking navigation routes, wiring backend integrations, and adding production analytics.
