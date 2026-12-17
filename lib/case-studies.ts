export type CaseStudy = {
  summary: string
  challenge: string
  approach: string
  highlights: [string, string][]
  stack: string[]
  status: string
}
export const caseStudies: Record<string, CaseStudy> = {
  rakhtrooz: {
    summary: "A Persian RTL fashion storefront built for a single retailer, from seasonal campaigns through size selection and the shopping cart.",
    challenge: "An adaptable commerce starter needed to feel like a fashion brand without carrying over the navigation or seller workflows of a marketplace.",
    approach: "I paired original brand and campaign visuals with a narrow shopping flow. Categories, search and cart stay accessible on mobile, while sizing and the purchase action share the first view on product pages.",
    highlights: [["Seasonal collections", "Campaign imagery leads into clothing, shoes and accessories."], ["RTL navigation", "Desktop category menus and mobile sheets make subcategories, search and cart available without crowding the page."], ["Product decisions", "Photography, size selection and the cart action sit together. The public demo does not take real orders or payments."]],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"], status: "Interactive demo",
  },
  rayler: {
    summary: "A multi-tenant workspace that connects a small business’s public website with the tools it uses to run day to day.",
    challenge: "Small teams often manage their website, catalog and internal operations in separate systems. Rayler needed to bring those jobs together without making every business use the same workflow.",
    approach: "I organized the product around a shared workspace and separated the public experience from staff tools. Industry-specific modules sit on the same identity and data foundation, so a café can work differently from an appointment-led business.",
    highlights: [["Workspace and Studio", "Public product pages explain the difference between running the business and organizing creative work."], ["Menus and storefronts", "Digital menus and QR entry points give cafés a customer-facing experience separate from staff operations."], ["Industry modules", "Booking, retail and real estate each have their own entry point; their feature sets are at different stages."]],
    stack: ["Next.js", "TypeScript", "NestJS", "PostgreSQL", "Supabase", "Redis"], status: "Evolving platform",
  },
  petros: {
    summary: "A Persian-language product showcase and catalog for a food brand, with an interactive 3D brand story.",
    challenge: "The site needed to communicate a brand identity as well as help visitors distinguish similar products quickly.",
    approach: "I separated discovery, product details and the brand story. The About experience uses a real-time 3D scene rather than a video backdrop, while the catalog uses recognizable product photography and Persian labels.",
    highlights: [["Product details", "Dedicated pages make individual products easier to inspect."], ["Interactive About page", "A live 3D scene adds depth and movement to the brand story."], ["RTL browsing", "Navigation and product content follow the reading direction of the primary audience."]],
    stack: ["Next.js", "TypeScript", "Three.js", "React Three Fiber"], status: "Client project",
  },
  "torghabe-bazar": {
    summary: "A Persian, mobile-first marketplace for browsing local Torghabe shops and shopping across their catalogs.",
    challenge: "A local marketplace has to help buyers understand who sells an item, what it costs and how to add it without making the mobile experience feel crowded.",
    approach: "I brought sellers and product discovery into the same storefront. The curved bottom bar anchors the cart and product actions; prices, quantities and delivery progress sit close to the action without covering the item.",
    highlights: [["Mobile bottom navigation", "The cart count, product price and add-to-cart action are kept within reach. A progress indicator follows the curve for the free-delivery threshold."], ["Seller discovery", "Buyers can browse a seller directory as well as shop through categories."], ["Editorial content", "Dedicated article pages support local discovery without interrupting the shopping journey."]],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "AWS S3"], status: "Local marketplace",
  },
  "kerpino-mvp": {
    summary: "An architectural visualization MVP designed to bring interactive Unreal Engine interiors to the browser.",
    challenge: "A static floor plan communicates dimensions, but it cannot show how a room feels at eye level. A browser experience also needs to explain the workflow before asking people to start a session.",
    approach: "I built a web entry point for the product, with a public room planner and a clear separation between exploring the concept and signing into the workspace.",
    highlights: [["Room planning", "The public planner gives visitors an interactive starting point."], ["Streaming concept", "Unreal’s Pixel Streaming is the route to interactive, high-fidelity walkthroughs without a local editor install."], ["Theme support", "The public interface can be explored in both light and dark themes."]],
    stack: ["Next.js", "React", "Unreal Engine", "Pixel Streaming"], status: "MVP",
  },
  baroque: {
    summary: "An architecture-led company website for Baroque’s construction projects, services and team.",
    challenge: "The site needed to communicate engineering work with enough context without reducing the built projects to a generic list of thumbnails.",
    approach: "I used a photo-led opening and a horizontal exhibition-style sequence for projects. Detail pages give individual buildings space while keeping construction services, team and company information one step away.",
    highlights: [["Project exhibition", "A horizontal gallery lets visitors move between architecture projects."], ["Individual projects", "Dedicated pages place the original architecture photography at the center."], ["Company information", "Construction, Team and About each have a separate destination."]],
    stack: ["Next.js", "React", "CSS"], status: "Client project",
  },
  "my-portfolio": {
    summary: "My portfolio, built as a living record of product work, design decisions and the web utilities I use and ship.",
    challenge: "A portfolio should make it easy to judge the actual work, not make visitors decode an animation or follow a string of unrelated links.",
    approach: "I kept the expressive landing page and gave it a clearer second layer: a work index, detailed case studies and a separate, usable library of tools.",
    highlights: [["Case-study structure", "Each project separates context, decisions and screenshots."], ["Interface close-ups", "Annotated screenshots show UI decisions that are easy to miss in a full page capture."], ["Tools library", "Visitors can use focused utilities without leaving the portfolio."]],
    stack: ["Next.js", "React", "TypeScript", "Framer Motion", "Tailwind CSS"], status: "Personal website",
  },
  "guard-home": {
    summary: "An online storefront for a Mashhad retailer of phone screen protectors, camera protectors and accessories.",
    challenge: "Protection accessories are compatibility-sensitive. The storefront needs enough product context for customers to tell similar items apart.",
    approach: "The site gives the physical shop an online catalog with responsive browsing and dedicated product views. Its earlier portfolio screenshot is kept as an archive rather than presenting broken current product imagery.",
    highlights: [["Catalog discovery", "The assortment focuses on protective accessories rather than a general electronics inventory."], ["Retail continuity", "The online assortment represents an existing physical shop."]],
    stack: ["Next.js", "React"], status: "Archived capture",
  },
  chapsense: {
    summary: "A mobile-to-desktop printing workflow for internet cafés, from a customer’s phone to an operator’s Windows app.",
    challenge: "The common workaround of sending print files through a personal messenger makes it difficult to organize jobs and keep files out of personal chat history.",
    approach: "I separated the mobile submission experience from operator review and printing. Customers do not need an account to start a job; operators have their own sign-in and Windows software.",
    highlights: [["Customer submission", "A mobile web experience gives customers a direct entry point."], ["Operator desktop app", "The Windows download is separate from the customer’s web experience."], ["Setup and sign-in", "Public setup guides explain how to get started without exposing any real orders."]],
    stack: ["Next.js", "TypeScript", "Neon PostgreSQL", "Vercel Blob", "Electron", "React"], status: "Product",
  },
  "smart-cafe-menu": {
    summary: "A mobile-first café menu that makes it quick to browse categories, open item details and find café information.",
    challenge: "A menu opened at a table has seconds to become useful. Customers need categories, prices and item details without hunting through a PDF or zooming in.",
    approach: "I kept browsing in the web interface, with item details opening in a sheet so visitors can return to the same spot in the menu.",
    highlights: [["Category browsing", "Guests can move through the menu and review items without repeated page reloads."], ["Item sheet", "Focused product details sit above the catalog instead of sending visitors away from it."], ["Theme and café information", "The site supports light and dark themes and separates the information area from food and drink browsing."]],
    stack: ["Responsive web UI", "RTL design"], status: "Digital menu",
  },
  "alirezas-portfolio": {
    summary: "A photography portfolio for Alireza Refaei’s industrial, commercial and product photography.",
    challenge: "A commercial photography site has to communicate both the subject matter and the photographer’s approach without competing with the work.",
    approach: "Photography is the primary content: a restrained layout gives the images space, while project categories help prospective clients find relevant work.",
    highlights: [["Image-first presentation", "The portfolio treats photographs as the main content rather than supporting decoration."], ["Commercial focus", "Industrial, product and commercial photography have distinct uses and audiences."]],
    stack: ["Web design", "Responsive layout"], status: "Client portfolio",
  },
  takfazkala: {
    summary: "An e-commerce site for electrical components, equipment and tools.",
    challenge: "Electrical equipment needs to be presented in a way that helps shoppers compare related products without losing the category they were browsing.",
    approach: "The storefront organizes a specialist assortment into browsable categories and gives individual items their own space.",
    highlights: [["Specialist catalog", "The assortment includes electrical products and tools for professional and DIY use."], ["Product discovery", "Separate categories and listings fit the needs of a component-heavy catalog."]],
    stack: ["WordPress", "WooCommerce", "WoodMart", "Elementor"], status: "Client project",
  },
  "sol-studio": {
    summary: "An agency workspace for coordinating clients, deadlines and creative delivery.",
    challenge: "Agencies need to see the status of client work without mixing different teams’ roles, assignments and schedules.",
    approach: "I organized team and client tasks around independent workspace contexts and shared project structure. The public demo is not linked here.",
    highlights: [["Client contexts", "Work is grouped by client and project rather than one flat task list."], ["Delivery workflows", "Assignments, deadlines and roles give teams a common view of project status."]],
    stack: ["Next.js", "TypeScript", "Prisma"], status: "Private project",
  },
  "morph-architects": {
    summary: "A web presence for an architecture practice, centered on its projects and visual work.",
    challenge: "Visitors need to understand the studio’s range without a long introduction getting between them and the buildings.",
    approach: "The web experience gives project imagery and architectural visualization the lead. The live site credits Pejman Tayebi for web design; this entry is shown as a collaboration, not a solo design credit.",
    highlights: [["Architecture portfolio", "Projects introduce the studio through individual examples."]],
    stack: ["Architecture", "Web presentation"], status: "Collaboration",
  },
  pooladsazeh: {
    summary: "A company website for a construction and building services business.",
    challenge: "A prospective client has to understand which construction services the company offers before making contact.",
    approach: "The site puts company and service information in a public, browsable format.",
    highlights: [["Services", "Public service information is separate from the company introduction."]],
    stack: ["Corporate website"], status: "Collaboration",
  },
}
