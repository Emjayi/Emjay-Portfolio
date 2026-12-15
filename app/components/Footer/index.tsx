"use client";
import { Card } from "../card";
import Link from "next/link";
import { ArrowLeft, ArrowUpIcon, Github, Linkedin, PhoneCall } from "lucide-react";
import { usePathname } from "next/navigation";
import { ContactForm } from "../contact-panel";
import styles from "./footer.module.css";
import Script from "next/script";
import { useLocale } from "@/app/components/locale-provider";
import { LanguageSwitcher } from "@/app/components/language-switcher";
import { localPath, type Locale } from "@/lib/locale";

import { useSectionScroll } from "@/app/theme-provider";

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
	const scrollToHome = useSectionScroll();
	const contextLocale = useLocale();
	const locale = requestedLocale ?? contextLocale;
	const fa = locale === "fa";
	const isHome = ["/", "/fa", "/fa/", "/en", "/en/"].includes(pathName);
	const copyrightYear = new Intl.DateTimeFormat(fa ? "fa-IR-u-ca-persian-nu-arabext" : "en-US", {
		year: "numeric", timeZone: "Asia/Tehran",
	}).format(new Date());
	const back = isHome ? (
		<a href="#home" onClick={scrollToHome} className="inline-flex items-center gap-2 transition-colors hover:text-zinc-200">
			<ArrowUpIcon width={22} height={22} aria-hidden />
			<span>{fa ? "بازگشت به بالا" : "Back to top"}</span>
		</a>
	) : (
		<Link href={localPath("/", locale)} className="inline-flex items-center gap-2 transition-colors hover:text-zinc-200">
			<ArrowLeft width={22} height={22} className="rtl:rotate-180" aria-hidden />
			<span>{fa ? "بازگشت به صفحهٔ اصلی" : "Back to home"}</span>
		</Link>
	);
	return (
		<footer id="contacts" tabIndex={-1} aria-label={fa ? "راه‌های تماس" : "Contact"} className={`${styles.footer} relative scroll-mt-4`}>
			<div className={`${styles.reveal} px-4 py-6 sm:px-12 sm:py-10`}>
				<div className={styles.content}>
					<div className={`${styles.mobileIntro} mb-3 text-center sm:hidden`}>
						<div className="mb-2 text-zinc-300">{back}</div>
						<h2>{fa ? "به توسعه‌دهندهٔ فول‌استک نیاز دارید؟" : "Need a full-stack developer?"}</h2>
						<p className="mt-1 text-sm text-zinc-400">{fa ? "با من تماس بگیرید." : "Give me a call."}</p>
					</div>
					<Nav locale={locale} />
					<div className={styles.contactForm}>
						<ContactForm locale={locale} />
					</div>
				</div>
				<div className={`${styles.meta} relative mt-5 text-center text-sm text-zinc-400`}>
					{!isHome && <LanguageSwitcher className={styles.footerLanguage} />}
					<p>
						{fa ? "تمام حقوق محفوظ است." : "All rights reserved."} <br /> <Link href={localPath("/", locale)} className="hover:text-zinc-100">{fa ? "محمدجواد سپاهی" : "Emjay Sepahi"}</Link> <bdi dir="ltr">©{copyrightYear}</bdi>
					</p>
					<div className="absolute bottom-0 end-0 hidden sm:block">{back}</div>
				</div>
			</div>
		</footer>
	);
};

const Nav = ({ locale }: { locale: Locale }) => {
	const fa = locale === "fa";
	return (
		<div className="min-w-0">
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
			<div className={styles.cards}>
				<div className={styles.primaryContacts}>
					<div className={styles.primaryCard}>
						<Card>
							<Link
								href="tel:+989332643163"
								target="_blank"
								className="p-4 relative flex flex-col h-auto sm:h-[150px] lg:w-auto items-center justify-center gap-2 duration-700 group lg:gap-2 lg:py-6  lg:pb-6  lg:p-7"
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
									<span className="mt-2 text-sm text-center duration-1000 dark:text-zinc-400 dark:group-hover:text-zinc-200">
										{fa ? "تماس تلفنی" : "Call me"}
									</span>
								</div>
							</Link>
						</Card>
					</div>
					<div className={`${styles.socials} grid grid-cols-3 gap-2 sm:gap-4`}>
						{socials.map((s, index) => (
							<Card key={index}>
								<Link
									href={s.href}
									target="_blank"
									className="px-2 py-4 relative flex flex-col items-center duration-700 group sm:px-4 lg:p-8"
								>
									{/* <span
									className="absolute w-px h-2/3 bg-gradient-to-b from-zinc-200 via-zinc-200/80 dark:from-zinc-500 dark:via-zinc-500/50 to-transparent"
									aria-hidden="true"
								/> */}
									<span className="relative z-10 flex items-center justify-center w-12 h-12 text-sm duration-1000 border rounded-full dark:text-zinc-200 text-zinc-800 dark:group-hover:text-white group-hover:text-black dark:group-hover:bg-zinc-900 dark:border-zinc-500 border-zinc-600 dark:bg-zinc-900 dark:group-hover:border-zinc-200 drop-shadow-orange">
										{s.icon}
									</span>
									<div className="z-10 flex flex-col items-center">
										<span className="lg:text-sm font-medium duration-150 mt-3 dark:text-zinc-200 dark:group-hover:text-white font-sans">
											{fa ? s.handleFa : s.handle}
										</span>
									</div>
								</Link>
							</Card>
						))}
					</div>
				</div>
				<div className={styles.secondaryContact}>
					<Card>
						<Link
							href="https://www.linkedin.com/in/emjayi/"
							rel="noopener noreferrer"
							target="_blank"
							className="p-4 relative flex flex-col w-auto md:w-full items-center justify-center gap-4 duration-700 group lg:gap-2 lg:py-24 lg:p-7"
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
								<span className="mt-2 text-sm text-center duration-1000 dark:text-zinc-400 dark:group-hover:text-zinc-200">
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
