# Hero Couple Scroll Animation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a responsive, decorative bride-and-groom hero animation that brings their hands together when the invitation hero enters view.

**Architecture:** Implement a self-contained SVG `WeddingCouple` component and mount it in the existing hero. A React state driven by `IntersectionObserver` adds a `couple-met` class when the hero is visible; CSS controls the entrance and hand-clasp motion.

**Tech Stack:** React 19, inline SVG, CSS animations, IntersectionObserver.

**Spec:** User request in this conversation: code-native Indian wedding attire characters, animated on scroll, holding hands.

## Global Constraints

- Preserve the existing mobile layout and honor `prefers-reduced-motion`.
- Do not add image or animation dependencies.

## Review Focus

- Reduced-motion users: the characters render statically without travel animation.
- Narrow screens: couple artwork never causes horizontal overflow.
- Repeated scroll: meeting state remains stable after the first intersection.

---

### Task 1: Add the decorative animated couple

**Files:**
- Modify: `src/components/Artwork.jsx`
- Modify: `src/App.jsx`
- Modify: `src/styles.css`
- Test: `test/cover-layout.test.mjs`

**Interfaces:**
- Produces: `WeddingCouple({ met: boolean })` SVG component.
- Consumes: hero intersection state in `App`.

- [ ] Write a failing test for `WeddingCouple`, hero mounting, the met state, and reduced-motion CSS.
- [ ] Run `npm test` and verify the new assertion fails.
- [ ] Add the `WeddingCouple` SVG, hero intersection state, and scroll-ready styles.
- [ ] Run `npm test` and verify it passes.
- [ ] Run `npm run build` and verify the production build succeeds.
