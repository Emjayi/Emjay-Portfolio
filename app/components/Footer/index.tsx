"use client";
import Link from "next/link";
import { ArrowLeft, ArrowUpIcon, ArrowUpRight, Github, Linkedin, PhoneCall, Send } from "lucide-react";
import { usePathname } from "next/navigation";
import { ContactForm } from "../contact-panel";
import styles from "./footer.module.css";
import contact from "../contact-panel.module.css";
import Script from "next/script";
import { useLocale } from "@/app/components/locale-provider";
import { localPath, type Locale } from "@/lib/locale";

import { useSectionScroll } from "@/app/theme-provider";

const socials = [
	{
		icon: <Send size={16} aria-hidden />,
		href: "https://t.me/Emjayiii",
		handle: "Telegram",
		handleFa: "تلگرام",
	},
	{
		icon: <Linkedin size={16} aria-hidden />,
		href: "https://www.linkedin.com/in/emjayi/",
		handle: "LinkedIn",
		handleFa: "لینکدین",
	},
	{
		icon: <Github size={16} aria-hidden />,
		href: "https://github.com/Emjayi/",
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
			<div className={`${styles.reveal} py-6 sm:py-10`}>
				<div className={styles.content}>
					<Nav locale={locale} />
					<div className={styles.contactForm}>
						<ContactForm locale={locale} />
					</div>
				</div>
				<div className={`${styles.meta} relative mt-5 text-center text-sm text-zinc-400`}>
					<p className={styles.copyright}>
						{fa ? "تمام حقوق محفوظ است." : "All rights reserved."} <br /> <Link href={localPath("/", locale)} className="hover:text-zinc-100">{fa ? "محمدجواد سپاهی" : "Emjay Sepahi"}</Link> <bdi dir="ltr">©{copyrightYear}</bdi>
					</p>
					<div className={styles.back}>{back}</div>
				</div>
			</div>
		</footer>
	);
};

const Nav = ({ locale }: { locale: Locale }) => {
	const fa = locale === "fa";
	return (
		<section lang={locale} className={`${contact.surface} ${styles.channels}`} aria-labelledby="footer-channels-title">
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
      <div className={contact.heading}>
        <span className={contact.mark}><PhoneCall size={16} aria-hidden /></span>
        <h2 id="footer-channels-title">{fa ? "راه‌های ارتباطی" : "Get in touch"}</h2>
      </div>
      <a href="tel:+989332643163" className={styles.call}>
        <span><strong>{fa ? "محمدجواد سپاهی" : "Emjay Sepahi"}</strong><small>{fa ? "تماس تلفنی" : "Call me"}</small></span>
        <ArrowUpRight size={17} aria-hidden />
      </a>
      <div className={styles.socials}>
        {socials.map(({ icon, href, handle, handleFa }) => (
          <a key={href} href={href} target="_blank" rel="noopener noreferrer" className={styles.channel}>
            {icon}<span>{fa ? handleFa : handle}</span>
          </a>
        ))}
      </div>
    </section>
  );
};
