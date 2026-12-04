# Changelog

## 2026-12-04 (branch `feat/new-top-bar`, not yet deployed)

New top navigation bar. Only `src/components/Navbar.jsx` changed in the app.

- Full-width dark bar, 64px high, that stays on screen. The old floating pill hid on scroll down.
- Name only (cyan dot removed), each letter solid white on top with a flowing cyan gradient below; still for reduced motion.
- Larger sentence-case links in Outfit: Work, About, Process, Try it live.
- "WhatsApp me" button with a prefilled message replaces "Let's talk" (which jumped to the contact section).
- Mobile: name plus a Menu button that opens a full-screen menu with the links and the WhatsApp button.
- Section jumps stop below the bar (`scroll-padding-top`).
- Removed the window scroll listener and the framer-motion use in the navbar.
- Review fixes: wheel scrolling over the open menu no longer moves the page behind it, and the menu never locks scrolling on wide screens.
- The mobile bottom tab bar is unchanged.

Checks: `npm run build` passes. Viewed at 1440, 1024, 768, 390 and 375px wide.

Run locally: `npm run dev`
