import Image from "next/image"
import Link from "next/link"
import { ArrowDownToLine, ArrowUpRight, Braces, Layers3, Mail, Workflow } from "lucide-react"
import { PortfolioPage } from "@/app/components/Main/Hero"
import { getLocale } from "@/lib/locale-server"
import { localPath } from "@/lib/locale"
import { generateMetadata as seo } from "@/lib/seo-utils"
import { siteOrigin } from "@/lib/site"
import styles from "./about.module.css"

const portrait = "/images/about/emjay-portrait.webp"
const starPortrait = "/images/about/emjay-star-portrait.webp"
const name = { en: "Emjay Sepahi", fa: "محمدجواد سپاهی" }
const linkedin = "https://www.linkedin.com/in/emjayi/"
const github = "https://github.com/Emjayi"

export function generateMetadata() {
  const locale = getLocale()
  return seo({ locale, canonical: "/about", title: locale === "fa" ? "دربارهٔ من و رزومه" : "About & CV",
    description: locale === "fa"
      ? "با محمدجواد سپاهی، توسعه‌دهندهٔ فول‌استک و طراح محصول، آشنا شوید و رزومهٔ فارسی یا انگلیسی او را دریافت کنید."
      : "Meet Emjay Sepahi, a full-stack developer and product designer. Explore selected work and download his English or Persian CV.",
  })
}

export default function AboutPage() {
  const locale = getLocale()
  const t = (en: string, fa: string) => locale === "fa" ? fa : en
  const path = (p: string) => localPath(p, locale)
  const person = {"@context":"https://schema.org","@type":"ProfilePage",mainEntity:{"@type":"Person",name:name[locale],alternateName:name[locale==="en"?"fa":"en"],url:siteOrigin,image:new URL(portrait,siteOrigin).href,jobTitle:t("Full-stack developer and product designer","توسعه‌دهندهٔ فول‌استک و طراح محصول"),sameAs:[github,linkedin]}}
  const tracks = [
    { icon: Layers3, label:t("Product design","طراحی محصول"), detail:t("Clear interfaces for the steps people repeat, from finding an item to managing a storefront.","رابط‌هایی روشن برای کارهای روزمره، از پیدا کردن محصول تا مدیریت فروشگاه.") },
    { icon: Braces, label:t("Full-stack development","توسعهٔ فول‌استک"), detail:t("React and Next.js on the web, with Node.js, NestJS and PostgreSQL behind the interface.","رابط وب با React و Next.js و سرویس‌های پشت آن با Node.js، NestJS و PostgreSQL.") },
    { icon: Workflow, label:t("Connected workflows","فرایندهای متصل"), detail:t("Workflows that reach beyond the browser, like a QR print request handed off to a Windows operator.","فرایندهایی که به مرورگر محدود نیستند، مثل ارسال سفارش چاپ با QR به اپراتور ویندوز.") },
  ]
  const work = [
    ["torghabe-bazar",t("Torghabe Bazar","طرقبه بازار"),t("A marketplace with mobile shopping and practical seller tools.","بازار چندفروشنده با تجربهٔ خرید موبایل و ابزارهای مدیریت فروشنده.")],
    ["chapsense",t("ChapSense","چاپ‌سنس"),t("From a customer’s QR scan to a print order on Windows.","از اسکن QR توسط مشتری تا ثبت سفارش چاپ در ویندوز.")],
    ["rayler",t("Rayler","ریلر"),t("Distinct dashboard and storefront experiences for businesses.","داشبورد مدیریت و ویترین مجزا برای کسب‌وکارها.")],
  ]
  const cvs = locale === "fa" ? ["fa","en"] : ["en","fa"]
  return (
    <PortfolioPage locale={locale} section="about">
      <main className={styles.page}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(person).replace(/</g,"\\u003c")}} />
        <section className={styles.hero} aria-labelledby="about-title">
          <div className={styles.intro}>
            <p className={styles.kicker}>{t("About me","دربارهٔ من")}</p>
            <h1 id="about-title">{name[locale]}<span aria-hidden>.</span></h1>
            <h2>{t("Full-stack developer & product designer","توسعه‌دهندهٔ فول‌استک و طراح محصول")}</h2>
            <p className={styles.lead}>{t("I design and build digital products around the work people actually need to do. That might be a faster checkout, a seller dashboard, or a print job that starts on a phone and ends on Windows.","محصولات دیجیتال را بر اساس کاری که آدم‌ها واقعاً باید انجام بدهند طراحی و پیاده‌سازی می‌کنم؛ از خرید راحت‌تر و پنل فروشنده تا سفارشی که از گوشی شروع می‌شود و به چاپ در ویندوز می‌رسد.")}</p>
            <div className={styles.actions}>
              <a className={styles.primary} href="#cv">{t("Download CV","دریافت رزومه")}<ArrowDownToLine size={17} aria-hidden /></a>
              <Link className={styles.secondary} href={path("/projects")}>{t("Selected work","منتخب پروژه‌ها")}<ArrowUpRight size={17} aria-hidden /></Link>
            </div>
          </div>
          <figure className={styles.portrait}>
            <Image
              src={starPortrait}
              alt={t("Star-point portrait of Emjay Sepahi","پرترهٔ ستاره‌ای محمدجواد سپاهی")}
              width={900}
              height={900}
              sizes="(max-width: 760px) 96vw, (max-width: 1152px) 55vw, 640px"
              priority
            />
          </figure>
        </section>

        <section className={styles.section} aria-labelledby="practice">
          <p className={styles.kicker}>{t("Practice","حوزهٔ کار")}</p>
          <h2 id="practice">{t("What I build","چه می‌سازم")}</h2>
          <div className={styles.grid}>{tracks.map(({icon: Icon,label,detail}) => <article className={styles.card} key={label}>
            <Icon size={22} aria-hidden /><h3>{label}</h3><p>{detail}</p>
          </article>)}</div>
        </section>

        <section className={styles.section} aria-labelledby="examples">
          <p className={styles.kicker}>{t("In use","نمونه‌کار")}</p>
          <h2 id="examples">{t("Projects behind the profile","پروژه‌هایی که نمایندهٔ کار من‌اند")}</h2>
          <div className={styles.projectList}>{work.map(([slug,title,summary]) => <Link className={styles.project} href={path("/projects/"+slug)} key={slug} prefetch={false}>
            <span><strong>{title}</strong><small>{summary}</small></span><ArrowUpRight size={20} aria-hidden />
          </Link>)}</div>
        </section>

        <section className={styles.cv} id="cv" aria-labelledby="cv-title">
          <div><p className={styles.kicker}>{t("Résumé","سوابق حرفه‌ای")}</p>
            <h2 id="cv-title">{t("Download my CV","دانلود رزومه")}</h2>
            <p>{t("A one-page summary of my experience, projects and technical skills.","خلاصه‌ای یک‌صفحه‌ای از تجربه، پروژه‌ها و مهارت‌های فنی من.")}</p></div>
          <div className={styles.downloads}>{cvs.map(lang => <a href={`/cv/emjay-sepahi-cv-${lang}.pdf`} download key={lang} className={styles.secondary}>
            <span lang={lang}>{lang === "fa" ? "رزومهٔ فارسی" : "English CV"} <small dir="ltr">PDF</small></span><ArrowDownToLine size={17} aria-hidden />
          </a>)}</div>
        </section>
        <footer className={styles.footer}>
          <span>{name[locale]}</span><div><a href={github}>GitHub</a><a href={linkedin}>LinkedIn</a><Link href={path("/")+"#contacts"}><Mail size={16} aria-hidden />{t("Contact","تماس")}</Link></div>
        </footer>
      </main>
    </PortfolioPage>
  )
}
