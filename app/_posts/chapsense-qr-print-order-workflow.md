---
title: "Designing a QR print-order workflow for ChapSense"
description: "A product-design breakdown of ChapSense: customers start from a QR code on their phones, while the print shop reviews orders in a Windows app."
date: 2026-12-14
author: "Emjay Sepahi"
category: "Design"
tags: ["QR codes", "Print workflow", "Product design"]
image: "/images/case-studies/chapsense/home-desktop.webp"
---

At a print shop, sending a file is not the same as agreeing on what to print. A filename doesn’t tell the operator the number of copies, and a second message can make it hard to tell which file the instructions belong to. ChapSense gives those details one home: a print order.

## Start at the counter, finish at the printer

The customer scans the shop’s QR code and starts the order on their phone. The customer-facing flow is separate from the Windows app used by the operator. The web flow collects the file and its print choices; the desktop flow gives the shop a place to review the request before printing. The split matters: someone sending a file shouldn’t have to understand the shop’s printer settings, and the operator shouldn’t have to infer the customer’s intent from a filename.

## Treat receipt and completion as different events

A file upload finishing isn’t proof a sheet of paper came out. Operator review gives the shop a chance to catch the wrong file or an unexpected number of pages before committing paper. It also gives the interface a clear way to talk about the handoff: the customer submitted a request; the shop still needs to process it.

For a pilot, I’d use a harmless two-page PDF, specify the expected copy count, and follow that job from QR to paper. Then repeat with a deliberately wrong selection to see whether the operator can spot it before printing. A smooth upload matters, but the handoff is what I’d test.

The [ChapSense case study](/projects/chapsense#gallery-title) shows the mobile QR guide and desktop-side screens.
