---
title: "Fixing scroll lag after Back in a Next.js portfolio"
description: "A practical debugging walkthrough for slow Back navigation: preserve browser scroll restoration, avoid replaying entrance motion, and pause offscreen work."
date: 2026-12-14
author: "Emjay Sepahi"
category: "Development"
tags: ["Next.js", "Scroll performance", "Web animation"]
image: "/images/case-studies/my-portfolio/projects-desktop.webp"
---

The easiest way to miss a scroll regression is to test only the first visit. On this portfolio, a better test was to scroll down, open a project, and press Back. The homepage returned to the old position with an animated scroll, and the hero entrance replayed. Both made Back feel heavier than opening a fresh page.

## Make Back behave like Back

Back should return the visitor to the list they were reading. The fix let the browser restore the previous position immediately rather than running a smooth scroll from the top. I kept the homepage loader for the initial visit but stopped it and the hero entrance from replaying on Back. That kept the original first impression without making a returning visitor sit through it again.

## Keep background animation on a short leash

The hero canvas also doesn’t need to redraw while its section is outside the viewport or the tab is hidden. Pausing that work lets the project list scroll without competing with an animation nobody can see. Touch devices and reduced-motion preferences deserve their own check; a desktop preview doesn’t tell you whether either experience is comfortable.

## A quick regression test

1. Start on a project card below the fold and record the scroll position.
2. Open the project and press Back. Confirm the position returns without a visible scroll or replayed intro.
3. Repeat the round trip several times and check whether background work accumulates.
4. Run the sequence on a phone, then test reduced motion separately.

The [portfolio case study](/projects/my-portfolio#gallery-title) shows the homepage and the project views used in that round trip.
