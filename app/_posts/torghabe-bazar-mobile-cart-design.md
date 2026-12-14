---
title: "Designing a mobile cart bar for Torghabe Bazar"
description: "How Torghabe Bazar keeps the price, quantity, and add-to-cart action visible on mobile without turning product browsing into a checkout screen."
date: 2026-12-14
author: "Emjay Sepahi"
category: "Design"
tags: ["Mobile UX", "E-commerce", "Accessibility"]
image: "/images/case-studies/torghabe-bazar/product-mobile.webp"
---

A product page has two jobs: help someone decide, and let them act once they have decided. On a phone, putting the purchase controls at the end of a long page separates those jobs more than it should. Putting a full checkout panel over the photos solves one problem by causing another.

## Give each control a place

On Torghabe Bazar, I kept the price and the add-to-cart controls on opposite sides of the curved bottom navigation. The center still reads as navigation. The quantity control sits with the purchase action, and the cart count in the navigation reflects what the shopper already added. These two quantities mean different things: one is a choice for the current product, the other is cart state.

The free-shipping arc follows the curve and fills toward the store’s threshold. It uses the cart total rather than the price of the current product. It’s supplemental feedback: a shopper should still be able to read the important numbers and understand the controls without decoding the arc or relying on color alone.

## Check the awkward states first

An open bottom sheet changes which surfaces overlap, even when the rest of the layout looks unchanged. Check that the price and button remain readable and don’t cover the sheet’s actions. Then try a long product name, a discounted item, an empty cart, and the same screen with a device safe area. Add the first item and adjust its quantity; verify the controls describe what actually changed.

See the [Torghabe Bazar case study](/projects/torghabe-bazar#gallery-title) for the mobile bottom navigation and product-page screenshots.
