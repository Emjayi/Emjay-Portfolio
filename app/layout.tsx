import "../global.css"
import type React from "react"
import LocalFont from "next/font/local"
import type { Metadata } from "next"
import { Analytics } from "@vercel/analytics/react"
import { SpeedInsights } from "@vercel/speed-insights/next"
import { Suspense } from "react"
import { ProjectNavigation } from "./components/project-navigation"

import { siteOrigin, siteName, siteDescription } from "@/lib/site"

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: { default: "Emjay Sepahi | Full-Stack Developer & Product Designer", template: "%s" },
  description: siteDescription,
  authors: [{ name: siteName, url: siteOrigin }],
  creator: siteName,
  openGraph: { title: siteName, description: siteDescription, siteName, images: ["/social-card.webp"], locale: "en_US", type: "website" },
  twitter: { card: "summary_large_image", title: siteName, description: siteDescription, images: ["/social-card.webp"] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION || "qK9kkMpPP9zoLU8fBKqoRDwZHakokHwuvYGASx_nGiA" },
}

const inter = LocalFont({
  src: "../public/fonts/Inter-latin.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
})

const calSans = LocalFont({
	src: "../public/fonts/CalSans-SemiBold.ttf",
	variable: "--font-calsans",
	display: "swap", // Add display swap for better font loading
})

const telSans = LocalFont({
	src: "../public/fonts/telemarinesbold1.ttf",
	variable: "--font-telsans",
	display: "swap", // Add display swap for better font loading
})

export default function RootLayout({
	children,
}: {
	children: React.ReactNode
}) {
	return (
		<html
			suppressHydrationWarning
			lang="en"
			className={`${[inter.variable, calSans.variable, telSans.variable].join(" ")} `}
		>
			<head>
				<link rel="icon" href="/favicon.ico" sizes="any" />
				<link rel="apple-touch-icon" href="/logo.png" />
				<link rel="manifest" href="/manifest.json" />
			</head>
			<body
				className={`max-w-screen bg-white dark:bg-black ${process.env.NODE_ENV === "development" ? "debug-screens" : undefined
					}`}
			>
				<Suspense>
					<ProjectNavigation>{children}</ProjectNavigation>
					<SpeedInsights />
					<Analytics />
				</Suspense>
			</body>
		</html>
	)
}
