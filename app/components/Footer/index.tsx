"use client";
import React from "react";
import { Card } from "../card";
import Link from "next/link";
import { ArrowLeft, ArrowUpIcon, Github, Linkedin, PhoneCall } from "lucide-react";
import { usePathname } from "next/navigation";
import { useInView } from "framer-motion";
import BackForFooter from "./back";
import Script from "next/script";
import { useLocale } from "@/app/components/locale-provider";
import { LanguageSwitcher } from "@/app/components/language-switcher";
import { localPath, type Locale } from "@/lib/locale";

// Only an explicit anchor click eases. History restoration must jump directly
// to the position the browser saved for that page.
function scrollToHome(event: React.MouseEvent<HTMLAnchorElement>) {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey ||
      matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  event.preventDefault();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

const socials = [
	{
		icon: <PhoneCall size={20} />,
		href: "https://t.me/Emjayiii",
		label: "",
		handle: "Telegram",
		handleFa: "تلگرام",
	},
	{
		icon: <Linkedin size={20} />,
		href: "https://www.linkedin.com/in/emjayi/",
		label: "",
		handle: "LinkedIn",
		handleFa: "لینکدین",
	},
	{
		icon: <Github size={20} />,
		href: "https://github.com/Emjayi/",
		label: "",
		handle: "GitHub",
		handleFa: "گیت‌هاب",
	},
];


export default function Footer({ locale: requestedLocale }: { locale?: Locale } = {}) {
	const pathName = usePathname();
	const contextLocale = useLocale();
	const locale = requestedLocale ?? contextLocale;
	const fa = locale === "fa";
	const isHome = ["/", "/fa", "/fa/", "/en", "/en/"].includes(pathName);
	const ref = React.useRef(null);
	const inView = useInView(ref, { margin: "15% 0px" });
	return (
		<footer
			id="contacts"
			aria-label={fa ? "راه‌های تماس" : "Contact"}
			ref={ref}
			className="relative h-screen "
			style={{ clipPath: "polygon(0% 0, 100% 0%, 100% 100%, 0 100%)" }}
		>
			<h2 className="sr-only">{fa ? "تماس با من" : "Get in touch"}</h2>
			{inView && <BackForFooter locale={locale} />}
			<div className="relative h-[calc(100vh+100vh)] -top-[100vh]">
				<div className="h-[800px] sticky top-[calc(100vh-95vh)]">
					<div className=" bg-gradient-to-tl from-zinc-900/0 via-zinc-300/20 dark:via-zinc-900/80 to-zinc-900/50 dark:to-zinc-900/0 py-8 sm:px-12 h-full w-full flex flex-col justify-between items-center">
						<Section1 locale={locale} isHome={isHome} />
						{isHome && (
							<a
								href="#home" onClick={scrollToHome}
								className="absolute hidden lg:flex items-center gap-2 bottom-16 end-16 cursor-pointer text-xl duration-500 p-2 text-zinc-600 text-zinc-500 hover:text-zinc-300"
							>
								<ArrowUpIcon width={22} height={22} />
								<p>{fa ? "بازگشت به بالا" : "Back to top"}</p>
							</a>
						)}
						{!isHome && (
							<>
								<Link
									href={localPath("/", locale)}
									className="absolute hidden lg:flex items-center gap-2 bottom-16 lg:end-16 cursor-pointer text-xl duration-500 p-2 text-zinc-600 text-zinc-500 hover:text-zinc-300"
								>
									<ArrowLeft width={22} height={22} className="rtl:rotate-180" />
									<p>{fa ? "بازگشت به صفحهٔ اصلی" : "Back to home"}</p>
								</Link>
							</>
						)}

					</div>
				</div>
			</div>
		</footer>
	);
}

const Section1 = ({ locale, isHome }: { locale: Locale; isHome: boolean }) => {
	const fa = locale === "fa";
	const copyrightYear = new Intl.DateTimeFormat(fa ? "fa-IR-u-ca-persian-nu-arabext" : "en-US", {
		year: "numeric", timeZone: "Asia/Tehran",
	}).format(new Date());
	return (
		<div className="flex flex-col sm:h-screen sm:justify-center justify-between items-center">
			{isHome && (
				<a
					href="#home" onClick={scrollToHome}
					className="absolute flex gap-2 justify-center sm:hidden w-[100vw] text-center right-0 top-32"
				>
					<ArrowUpIcon width={22} height={22} />
					<p>{fa ? "بازگشت به بالا" : "Back to top"}</p>
				</a>
			)}
			{!isHome && (
				<>
					<Link
						href={localPath("/", locale)}
						className="absolute flex gap-2 justify-center sm:hidden w-[100dvw] text-center right-0 top-32"
					>
						<ArrowLeft width={22} height={22} className="rtl:rotate-180" />
						<p>{fa ? "بازگشت به صفحهٔ اصلی" : "Back to home"}</p>
					</Link>
				</>
			)}
			<h2 className="absolute block sm:hidden w-[100vw] text-center right-0 top-48">
				{fa ? "به توسعه‌دهندهٔ فول‌استک نیاز دارید؟" : "Need a full-stack developer?"}
			</h2>
			<p className="absolute block sm:hidden w-[100vw] text-zinc-400 text-sm text-center right-0 top-56">
				{fa ? "با من تماس بگیرید." : "Give me a call."}
			</p>
			<Nav locale={locale} />
			<div className=" -mt-6 sm:absolute sm:bottom-8 w-full text-zinc-400  text-sm text-center mx-auto">
				{!isHome && <LanguageSwitcher />}
				<p className="hidden sm:block">
					{fa ? "تمام حقوق محفوظ است." : "All rights reserved."} <br className="hidden sm:block" /> <Link href={localPath("/", locale)} className="hover:text-zinc-100">{fa ? "محمدجواد سپاهی" : "Emjay Sepahi"}</Link> <bdi dir="ltr">©{copyrightYear}</bdi>
				</p>
			</div>
		</div>
	);
};


const Nav = ({ locale }: { locale: Locale }) => {
	const fa = locale === "fa";
	return (
		<div className="flex shrink-0 gap-20 mt-32">
			<Script
				id="structured-data-organization"
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: JSON.stringify({
						"@context": "https://schema.org",
						"@type": "Organization",
						name: "Emjay Sepahi",
						url: "https://www.emjayi.ir",
						logo: "https://www.emjayi.ir/logo.png",
						sameAs: [
							"https://github.com/Emjayi/",
							"https://www.linkedin.com/in/emjayi/",
							"https://x.com/emjayi_/",
							"https://www.instagram.com/emjayi_/",
							"https://discordapp.com/users/652215998476320787/",
						],
					}),
				}}
			/>
			<div className="flex flex-col lg:flex-row w-full sm:items-stretch justify-start gap-2 mt-32 mb-12 sm:mb-0 sm:mt-0 lg:gap-2">
				<div className="flex flex-col lg:w-[40vw] gap-2 ">
					<div className="">
						<Card>
							<Link
								href="tel:+989332643163"
								target="_blank"
								className="p-4 relative flex flex-col h-auto xl:h-[249px] lg:w-auto items-center justify-center gap-2 duration-700 group lg:gap-2 lg:py-6  lg:pb-6  lg:p-16"
							>
								{/* <span
									className="absolute w-px h-2/3 bg-gradient-to-b from-zinc-200 via-zinc-200/80 dark:from-zinc-500 dark:via-zinc-500/50 to-transparent"
									aria-hidden="true"
								/> */}
								<span className="relative z-10 flex items-center justify-center w-12 h-12 text-sm duration-1000 border rounded-full dark:text-zinc-200 text-zinc-800 dark:group-hover:text-white group-hover:text-black dark:group-hover:bg-zinc-900 dark:border-zinc-500 border-zinc-600 dark:bg-zinc-900 dark:group-hover:border-zinc-200 drop-shadow-orange">
									<PhoneCall size={20} />
								</span>{" "}
								<div className="z-10 flex flex-col items-center">
									<span className="lg:text-xl font-medium duration-150 xl:text-3xl dark:text-zinc-200 dark:group-hover:text-white">
										{fa ? "محمدجواد سپاهی" : "Emjay Sepahi"}
									</span>
									<span className="mt-4 text-sm text-center duration-1000 dark:text-zinc-400 dark:group-hover:text-zinc-200">
										{fa ? "تماس تلفنی" : "Call me"}
									</span>
								</div>
							</Link>
						</Card>
					</div>
					<div className="grid grid-cols-3 gap-4">
						{socials.map((s, index) => (
							<Card key={index}>
								<Link
									href={s.href}
									target="_blank"
									className="p-4 relative flex flex-col  items-center  duration-700 group lg:p-8"
								>
									{/* <span
									className="absolute w-px h-2/3 bg-gradient-to-b from-zinc-200 via-zinc-200/80 dark:from-zinc-500 dark:via-zinc-500/50 to-transparent"
									aria-hidden="true"
								/> */}
									<span className="relative z-10 flex items-center justify-center w-12 h-12 text-sm duration-1000 border rounded-full dark:text-zinc-200 text-zinc-800 dark:group-hover:text-white group-hover:text-black dark:group-hover:bg-zinc-900 dark:border-zinc-500 border-zinc-600 dark:bg-zinc-900 dark:group-hover:border-zinc-200 drop-shadow-orange">
										{s.icon}
									</span>
									<div className="z-10 flex flex-col items-center">
										<span className="lg:text-sm font-medium duration-150 mt-6 dark:text-zinc-200 dark:group-hover:text-white font-sans">
											{fa ? s.handleFa : s.handle}
										</span>
									</div>
								</Link>
							</Card>
						))}
					</div>
				</div>
				<div className="flex flex-col gap-2">
					<Card>
						<Link
							href="https://www.linkedin.com/in/emjayi/"
							rel="noopener noreferrer"
							target="_blank"
							className="p-4 relative flex flex-col w-auto md:w-full items-center justify-center gap-4 duration-700 group lg:gap-2 lg:py-36 lg:p-16"
						>
							{/* <span
									className="absolute w-px h-2/3 bg-gradient-to-b from-zinc-200 via-zinc-200/80 dark:from-zinc-500 dark:via-zinc-500/50 to-transparent"
									aria-hidden="true"
								/> */}
							<span className="relative z-10 flex items-center justify-center w-12 h-12 text-sm duration-1000 border rounded-full dark:text-zinc-200 text-zinc-800 dark:group-hover:text-white group-hover:text-black dark:group-hover:bg-zinc-900 dark:border-zinc-500 border-zinc-600 dark:bg-zinc-900 dark:group-hover:border-zinc-200 drop-shadow-orange">
								<Linkedin size={20} />
							</span>{" "}
							<div className="z-10 flex flex-col items-center">
								<span className="lg:text-xl font-medium duration-150 xl:text-3xl dark:text-zinc-200 dark:group-hover:text-white">
									{fa ? "لینکدین" : "LinkedIn"}
								</span>
								<span className="mt-4 text-sm text-center duration-1000 dark:text-zinc-400 dark:group-hover:text-zinc-200">
									{fa ? "گفت‌وگو در لینکدین" : "Let’s talk"}
								</span>
							</div>
						</Link>
					</Card>
				</div>
			</div>
		</div>
	);
};
