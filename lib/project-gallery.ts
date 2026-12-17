import { curatedShowcases, showcaseAsset } from "./showcase-curation"

export type ProjectShot = { src: string; caption: string; alt: string; width: number; height: number; kind?: "detail" | "mobile" | "desktop" }
export const projectGalleries: Record<string, ProjectShot[]> = {
  rakhtrooz: [
    { src: "/images/case-studies/rakhtrooz/home-desktop.webp", caption: "Seasonal campaign and storefront navigation.", alt: "Seasonal campaign and storefront navigation.", width: 1440, height: 900, kind: "desktop" },
    { src: "/images/case-studies/rakhtrooz/shop-desktop.webp", caption: "Fashion catalog and product filters.", alt: "Fashion catalog and product filters.", width: 1440, height: 900, kind: "desktop" },
    { src: "/images/case-studies/rakhtrooz/home-mobile.webp", caption: "Mobile storefront and compact navigation.", alt: "Mobile storefront and compact navigation.", width: 390, height: 844, kind: "mobile" },
    { src: "/images/case-studies/rakhtrooz/product-mobile.webp", caption: "Mobile product view with sizing and cart controls.", alt: "Mobile product view with sizing and cart controls.", width: 390, height: 844, kind: "mobile" },
  ],
  "torghabe-bazar": [
    {
      "src": "/images/case-studies/torghabe-bazar/home-desktop.webp",
      "caption": "Torghabe Bazar storefront with its seasonal hero and shopping categories.",
      "alt": "Torghabe Bazar storefront with its seasonal hero and shopping categories.",
      "width": 1360,
      "height": 850,
      "kind": "desktop"
    },
    {
      "src": "/images/case-studies/torghabe-bazar/shop-desktop.webp",
      "caption": "Desktop catalog with product grid, prices, and the filtering sidebar.",
      "alt": "Desktop catalog with product grid, prices, and the filtering sidebar.",
      "width": 1360,
      "height": 850,
      "kind": "desktop"
    },
    {
      "src": "/images/case-studies/torghabe-bazar/home-mobile.webp",
      "caption": "Responsive storefront with quick categories, product cards, and the floating bottom navigation.",
      "alt": "Responsive storefront with quick categories, product cards, and the floating bottom navigation.",
      "width": 416,
      "height": 824,
      "kind": "mobile"
    },
    {
      "src": "/images/case-studies/torghabe-bazar/product-mobile.webp",
      "caption": "Product page with product imagery and a persistent purchase bar.",
      "alt": "Product page with product imagery and a persistent purchase bar.",
      "width": 416,
      "height": 824,
      "kind": "mobile"
    },
    {
      "src": "/images/case-studies/torghabe-bazar/seller-desktop.webp",
      "caption": "The Namazi seller’s storefront and product selection.",
      "alt": "The Namazi seller’s storefront and product selection.",
      "width": 1360,
      "height": 850,
      "kind": "desktop"
    },
    {
      "src": "/images/case-studies/torghabe-bazar/blog-desktop.webp",
      "caption": "Editorial archive with illustrated shopping guides.",
      "alt": "Editorial archive with illustrated shopping guides.",
      "width": 1360,
      "height": 850,
      "kind": "desktop"
    },
    {
      "src": "/images/case-studies/torghabe-bazar/bottom-nav-closeup.webp",
      "caption": "Close-up of the curved mobile navigation and persistent purchase controls, including free-shipping progress.",
      "alt": "Close-up of the curved mobile navigation and persistent purchase controls, including free-shipping progress.",
      "width": 832,
      "height": 280,
      "kind": "detail"
    }
  ],
  "sol-studio": [
    { src: "/images/case-studies/sol-studio/landing-desktop.webp", width: 1360, height: 850, kind: "desktop",
      caption: "Archived public desktop landing page for Sol Studio, with the brand story and service guide.",
      alt: "Dark Sol Studio desktop landing page with orange accents and a service guide." },
    { src: "/images/case-studies/sol-studio/landing-mobile.webp", width: 416, height: 824, kind: "mobile",
      caption: "Archived public mobile landing page, showing the responsive navigation and call to action.",
      alt: "Sol Studio mobile landing page with Persian typography and a prominent call to action." },
  ],
  "my-portfolio": [
    {
      "src": "/images/case-studies/my-portfolio/home-desktop.webp",
      "caption": "Emjay’s desktop portfolio landing with its animated wordmark.",
      "alt": "Emjay’s desktop portfolio landing with its animated wordmark.",
      "width": 1360,
      "height": 850,
      "kind": "desktop"
    },
    {
      "src": "/images/case-studies/my-portfolio/about-desktop.webp",
      "caption": "The current About page with a portrait and a résumé download section.",
      "alt": "Dark portfolio About page with Emjay’s portrait.",
      "width": 1360,
      "height": 850,
      "kind": "desktop"
    },
    {
      "src": "/images/case-studies/my-portfolio/projects-desktop.webp",
      "caption": "Archived: Case-study cards before the dark portfolio redesign.",
      "alt": "Archived: Case-study cards before the dark portfolio redesign.",
      "width": 1360,
      "height": 850,
      "kind": "desktop"
    },
    {
      "src": "/images/case-studies/my-portfolio/case-study-mobile.webp",
      "caption": "Archived: The Baroque case study in the earlier mobile layout.",
      "alt": "Archived: The Baroque case study in the earlier mobile layout.",
      "width": 416,
      "height": 824,
      "kind": "mobile"
    },
    {
      "src": "/images/case-studies/my-portfolio/tools-desktop.webp",
      "caption": "The catalog of lightweight interactive tools.",
      "alt": "The catalog of lightweight interactive tools.",
      "width": 1360,
      "height": 850,
      "kind": "desktop"
    },
    {
      "src": "/images/case-studies/my-portfolio/blog-dark-desktop.webp",
      "caption": "The portfolio blog’s index in dark mode.",
      "alt": "The portfolio blog’s index in dark mode.",
      "width": 1360,
      "height": 850,
      "kind": "desktop"
    }
  ],
  "petros": [
    {
      "src": "/images/case-studies/petros/home-desktop.webp",
      "caption": "Petros’s red editorial homepage and record-player composition.",
      "alt": "Petros’s red editorial homepage and record-player composition.",
      "width": 1160,
      "height": 725,
      "kind": "desktop"
    },
    {
      "src": "/images/case-studies/petros/product-mobile.webp",
      "caption": "Mobile product detail with a layered composition and product description.",
      "alt": "Mobile product detail with a layered composition and product description.",
      "width": 416,
      "height": 824,
      "kind": "mobile"
    },
    {
      "src": "/images/case-studies/petros/gallery-desktop.webp",
      "caption": "The brand’s food photography gallery.",
      "alt": "The brand’s food photography gallery.",
      "width": 1360,
      "height": 850,
      "kind": "desktop"
    },
    {
      "src": "/images/case-studies/petros/about-3d-desktop.webp",
      "caption": "Interactive 3D models on the Petros About page, shown on desktop.",
      "alt": "Interactive 3D models on the Petros About page, shown on desktop.",
      "width": 1120,
      "height": 700,
      "kind": "desktop"
    },
    {
      "src": "/images/case-studies/petros/about-3d-mobile.webp",
      "caption": "Interactive 3D models on the Petros About page, shown on mobile.",
      "alt": "Interactive 3D models on the Petros About page, shown on mobile.",
      "width": 416,
      "height": 824,
      "kind": "mobile"
    }
  ],
  "kerpino-mvp": [
    {
      "src": "/images/case-studies/kerpino-mvp/home-desktop.webp",
      "caption": "Kerpino’s light landing page introducing its room-planning workflow.",
      "alt": "Kerpino’s light landing page introducing its room-planning workflow.",
      "width": 1360,
      "height": 850,
      "kind": "desktop"
    },
    {
      "src": "/images/case-studies/kerpino-mvp/room-planner-mobile.webp",
      "caption": "Mobile room planner with dimension fields in dark mode.",
      "alt": "Mobile room planner with dimension fields in dark mode.",
      "width": 416,
      "height": 824,
      "kind": "mobile"
    },
    {
      "src": "/images/case-studies/kerpino-mvp/home-dark-desktop.webp",
      "caption": "Kerpino’s dark theme on its public landing page.",
      "alt": "Kerpino’s dark theme on its public landing page.",
      "width": 1360,
      "height": 850,
      "kind": "desktop"
    },
    {
      "src": "/images/case-studies/kerpino-mvp/faq-mobile.webp",
      "caption": "Responsive FAQ and policy page, with the FAQ accordion visible.",
      "alt": "Responsive FAQ and policy page, with the FAQ accordion visible.",
      "width": 416,
      "height": 824,
      "kind": "mobile"
    }
  ],
  "chapsense": [
    {
      "src": "/images/case-studies/chapsense/home-desktop.webp",
      "caption": "ChapSense landing page for print-order management.",
      "alt": "ChapSense landing page for print-order management.",
      "width": 1360,
      "height": 850,
      "kind": "desktop"
    },
    {
      "src": "/images/case-studies/chapsense/home-mobile.webp",
      "caption": "The mobile marketing page and customer-facing print-order preview.",
      "alt": "The mobile marketing page and customer-facing print-order preview.",
      "width": 416,
      "height": 824,
      "kind": "mobile"
    },
    {
      "src": "/images/case-studies/chapsense/pos-desktop.webp",
      "caption": "Public card-reader integration overview.",
      "alt": "Public card-reader integration overview.",
      "width": 1360,
      "height": 850,
      "kind": "desktop"
    },
    {
      "src": "/images/case-studies/chapsense/qr-guide-mobile.webp",
      "caption": "The public QR guide for collecting customer files.",
      "alt": "The public QR guide for collecting customer files.",
      "width": 416,
      "height": 824,
      "kind": "mobile"
    },
    {
      "src": "/images/case-studies/chapsense/download-mobile.webp",
      "caption": "The public Windows operator-app download page.",
      "alt": "The public Windows operator-app download page.",
      "width": 416,
      "height": 824,
      "kind": "mobile"
    }
  ],
  "baroque": [
    {
      "src": "/images/case-studies/baroque/projects-desktop.webp",
      "caption": "Baroque’s architecture projects gallery and its image-led browsing layout.",
      "alt": "Baroque’s architecture projects gallery and its image-led browsing layout.",
      "width": 1360,
      "height": 850,
      "kind": "desktop"
    },
    {
      "src": "/images/case-studies/baroque/project-detail-desktop.webp",
      "caption": "An architectural project page with photography and project metadata.",
      "alt": "An architectural project page with photography and project metadata.",
      "width": 1360,
      "height": 850,
      "kind": "desktop"
    },
    {
      "src": "/images/case-studies/baroque/project-detail-mobile.webp",
      "caption": "A mobile project page with full-width architecture photography.",
      "alt": "A mobile project page with full-width architecture photography.",
      "width": 416,
      "height": 824,
      "kind": "mobile"
    },
    {
      "src": "/images/case-studies/baroque/construction-desktop.webp",
      "caption": "The horizontal construction-progress gallery.",
      "alt": "The horizontal construction-progress gallery.",
      "width": 1360,
      "height": 850,
      "kind": "desktop"
    }
  ],
  "smart-cafe-menu": [
    {
      "src": "/images/case-studies/ramouz/home-desktop.webp",
      "caption": "Ramouz’s café landing page and featured menu items.",
      "alt": "Ramouz’s café landing page and featured menu items.",
      "width": 1360,
      "height": 850,
      "kind": "desktop"
    },
    {
      "src": "/images/case-studies/ramouz/menu-mobile.webp",
      "caption": "Responsive menu with photographic category cards.",
      "alt": "Responsive menu with photographic category cards.",
      "width": 416,
      "height": 824,
      "kind": "mobile"
    },
    {
      "src": "/images/case-studies/ramouz/menu-dark-desktop.webp",
      "caption": "Full-width café menu category browsing in dark mode.",
      "alt": "Full-width café menu category browsing in dark mode.",
      "width": 1360,
      "height": 850,
      "kind": "desktop"
    },
    {
      "src": "/images/case-studies/ramouz/item-detail-mobile.webp",
      "caption": "The product detail sheet for a selected croissant.",
      "alt": "The product detail sheet for a selected croissant.",
      "width": 416,
      "height": 824,
      "kind": "mobile"
    },
    {
      "src": "/images/case-studies/ramouz/game-center-mobile.webp",
      "caption": "The Game Box view in the public mobile menu.",
      "alt": "The Game Box view in the public mobile menu.",
      "width": 416,
      "height": 824,
      "kind": "mobile"
    }
  ],
  "rayler": [
    {
      "src": "/images/case-studies/rayler/home-desktop.webp",
      "caption": "Rayler’s public landing page with its violet-wave hero.",
      "alt": "Rayler’s public landing page with its violet-wave hero.",
      "width": 1360,
      "height": 852,
      "kind": "desktop"
    },
    {
      "src": "/images/case-studies/rayler/home-mobile.webp",
      "caption": "Rayler’s mobile overview, including the floating navigation.",
      "alt": "Rayler’s mobile overview, including the floating navigation.",
      "width": 430,
      "height": 824,
      "kind": "mobile"
    },
    {
      "src": "/images/case-studies/rayler/studio-desktop.webp",
      "caption": "The public Studio product overview.",
      "alt": "The public Studio product overview.",
      "width": 1360,
      "height": 852,
      "kind": "desktop"
    },
    {
      "src": "/images/case-studies/rayler/shop-desktop.webp",
      "caption": "The public storefront’s product cards.",
      "alt": "The public storefront’s product cards.",
      "width": 1360,
      "height": 852,
      "kind": "desktop"
    },
    {
      "src": "/images/case-studies/rayler/booking-mobile.webp",
      "caption": "Rayler’s public booking-product page in its mobile layout.",
      "alt": "Rayler’s public booking-product page in its mobile layout.",
      "width": 430,
      "height": 824,
      "kind": "mobile"
    }
  ],
  "alirezas-portfolio": [
    {
      "src": "/images/case-studies/alirezas-portfolio/home-desktop.webp",
      "caption": "Alireza Refaei’s full-screen photography portfolio, with a featured studio photograph.",
      "alt": "Alireza Refaei’s full-screen photography portfolio, with a featured studio photograph.",
      "width": 1440,
      "height": 900,
      "kind": "desktop"
    },
    {
      "src": "/images/case-studies/alirezas-portfolio/works-desktop.webp",
      "caption": "Photography work categories and a full-bleed studio image in the Works gallery.",
      "alt": "Photography work categories and a full-bleed studio image in the Works gallery.",
      "width": 1440,
      "height": 900,
      "kind": "desktop"
    }
  ],
  "takfazkala": [
    {
      "src": "/images/case-studies/takfazkala/product-grid-desktop.webp",
      "caption": "Takfazkala displaying electrical products with catalog cards, pricing, and section accents.",
      "alt": "Takfazkala displaying electrical products with catalog cards, pricing, and section accents.",
      "width": 1440,
      "height": 900,
      "kind": "desktop"
    }
  ],
  "morph-architects": [
    {
      "src": "/images/case-studies/morph-architects/entrance-desktop.webp",
      "caption": "Morph Architects’ monochrome entrance with an aerial architectural project.",
      "alt": "Morph Architects’ monochrome entrance with an aerial architectural project.",
      "width": 1440,
      "height": 900,
      "kind": "desktop"
    },
    {
      "src": "/images/case-studies/morph-architects/work-gallery-desktop.webp",
      "caption": "Morph Architects’ compact monochrome navigation gallery of architecture projects.",
      "alt": "Morph Architects’ compact monochrome navigation gallery of architecture projects.",
      "width": 1440,
      "height": 900,
      "kind": "desktop"
    },
    {
      "src": "/images/case-studies/morph-architects/cafe-morph-project-desktop.webp",
      "caption": "The Café Morph project page, using an architectural image and vertical edge navigation.",
      "alt": "The Café Morph project page, using an architectural image and vertical edge navigation.",
      "width": 1440,
      "height": 900,
      "kind": "desktop"
    }
  ],
  "pooladsazeh": [
    {
      "src": "/images/case-studies/pooladsazeh/entrance-desktop.webp",
      "caption": "Poolad Sazeh’s bilingual public entrance and red geometric identity.",
      "alt": "Poolad Sazeh’s bilingual public entrance and red geometric identity.",
      "width": 1440,
      "height": 900,
      "kind": "desktop"
    }
  ]
}


for (const [slug, selection] of Object.entries(curatedShowcases)) {
  const front: ProjectShot[] = [], support: ProjectShot[] = []
  for (const side of ["desktop", "mobile"] as const) {
    const item = selection[side]
    if (!item) continue
    const shot: ProjectShot = {
      src: showcaseAsset(slug, side), caption: item.en, alt: item.en, kind: side,
      width: side === "mobile" ? 400 : 1280, height: 800,
    }
    if (item.leading) front.push(shot)
    else support.push(shot)
  }
  projectGalleries[slug] = [...front, ...(projectGalleries[slug] ?? []), ...support]
}
