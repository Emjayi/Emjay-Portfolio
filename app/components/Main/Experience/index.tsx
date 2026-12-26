import type { Locale } from "@/lib/locale";

const exp = [
	{
		title: "Fidar",
		startDate: "2022-02",
		endDate: "2022-07",
		jobTitle: "WordPress Developer",
	},
	{
		title: "KherseBozorg",
		startDate: "2022-07",
		endDate: "2023-04",
		jobTitle: "Junior Front-End Developer",
	},
	{
		title: "Khatoon advertising agency",
		startDate: "2023-04",
		endDate: "2024-05",
		jobTitle: "Senior Front-End Developer",
	},
	{
		title: "Kerpino",
		startDate: "2025-01",
		endDate: "2026-04",
		jobTitle: "Full-Stack Developer",
	},
	{
		title: "Sol Studio",
		startDate: "2025-03",
		endDate: "2026-07",
		jobTitle: "Product Development",
	},
	{
		title: "Rayler",
		startDate: "2026-08",
		endDate: "2026-10",
		jobTitle: "Product Development",
	},
];
const std = [
	{
		title: "English TEFL (Bachelor degree)",
		issued: "Beheshti University",
		year: "2017-2021",
	},
	{
		title: "Frontend Developer Certificate",
		issued: "Coursera - Meta",
		year: "2021",
	},
	{
		title: "Complete Intro to CS",
		issued: "Udemy - Frontend Masters",
		year: "2021",
	},
	{
		title: "Complete Path To JS Mastery Certificate",
		issued: "Udemy - JS Mastery",
		year: "2022",
	},
	{
		title: "UX Designer Certificate",
		issued: "Coursera - Google",
		year: "2022",
	},
	{
		title: "React Course",
		issued: "Scrimba",
		year: "2022",
	},
	{
		title: "Next.js Course",
		issued: "Youtube - JS Mastery",
		year: "2022",
	},
	{
		title: "The Ultimate Three.js Certificate",
		issued: "Three.js Journey",
		year: "2023",
	},
];
const experienceFa = [
	["فیدار", "توسعه‌دهندهٔ وردپرس"],
	["خرس بزرگ", "توسعه‌دهندهٔ تازه‌کار فرانت‌اند"],
	["آژانس تبلیغاتی خاتون", "توسعه‌دهندهٔ ارشد فرانت‌اند"],
	["کرپینو", "توسعه‌دهندهٔ فول‌استک"],
	["سل استودیو", "توسعهٔ محصول"],
	["ریلر", "توسعهٔ محصول"],
];
const educationFa = [
	["کارشناسی آموزش زبان انگلیسی", "دانشگاه بهشتی"],
	["گواهی توسعهٔ فرانت‌اند", "کورسرا، متا"],
	["دورهٔ جامع مقدمات علوم کامپیوتر", "یودمی، فرانت‌اند مسترز"],
	["گواهی دورهٔ جامع جاوااسکریپت", "یودمی، JS Mastery"],
	["گواهی طراحی تجربهٔ کاربری", "کورسرا، گوگل"],
	["دورهٔ ری‌اکت", "اسکریمبا"],
	["دورهٔ نکست‌جی‌اس", "یوتیوب، JS Mastery"],
	["گواهی دورهٔ جامع Three.js", "Three.js Journey"],
];
const englishMonth = new Intl.DateTimeFormat("en-US", {
	timeZone: "UTC", month: "short", year: "numeric",
});
const persianMonth = new Intl.DateTimeFormat("fa-IR-u-ca-persian-nu-arabext", {
	timeZone: "UTC", month: "long", year: "numeric",
});
const persianYear = new Intl.DateTimeFormat("fa-IR-u-ca-persian-nu-arabext", {
	timeZone: "UTC", year: "numeric",
});

// A Gregorian month may span two solar months. Show both boundaries, without
// pretending an exact start/end day is known for the underlying experience.
function monthLabel(value: string, locale: Locale) {
	const [year, month] = value.split("-").map(Number);
	const start = new Date(Date.UTC(year, month - 1, 1));
	if (locale === "en") return englishMonth.format(start);
	const end = new Date(Date.UTC(year, month, 0));
	const readParts = (date: Date) => Object.fromEntries(
		persianMonth.formatToParts(date).map(({ type, value }) => [type, value]),
	);
	const first = readParts(start);
	const last = readParts(end);
	if (first.year !== last.year) return `${first.month} ${first.year}–${last.month} ${last.year}`;
	if (first.month !== last.month) return `${first.month}–${last.month} ${last.year}`;
	return `${last.month} ${last.year}`;
}

function yearLabel(value: string, locale: Locale) {
	if (locale === "en") return value;
	const [start, lastYear] = value.split("-").map(Number);
	const end = lastYear ?? start;
	const first = persianYear.format(new Date(Date.UTC(start, 0, 1)));
	const last = persianYear.format(new Date(Date.UTC(end, 11, 31)));
	return first === last ? first : `${first} تا ${last}`;
}

export default function Index({ locale }: { locale: Locale }) {
	const fa = locale === "fa";
	return (
		<div
			id="experiences"
			className="flex flex-col justify-center items-center w-full pt-24"
		>
			<h2 className="text-xl mb-5 self-start mt-12 px-[10%]">{fa ? "سوابق کاری" : "Experience"}</h2>
			{exp.map((e, index) => (
				<div
					key={e.title}
					className="grid grid-cols-2 md:grid-cols-[1fr_1fr_minmax(0,0.82fr)] gap-x-3 gap-y-2 border-t-2 mb-4 pt-2 w-full px-[10%]"
				>
					<p className="text-sm lg:text-2xl">{fa ? experienceFa[index][0] : e.title}</p>
					<p className="text-sm lg:text-2xl">{fa ? experienceFa[index][1] : e.jobTitle}</p>
					<div className="col-span-2 flex flex-wrap items-baseline gap-x-2 gap-y-1 text-xs text-zinc-300 md:col-span-1 md:justify-self-end md:justify-end md:text-end lg:text-base">
						{fa && <span className="sr-only">از</span>}
						<time dateTime={e.startDate} title={fa ? englishMonth.format(new Date(`${e.startDate}-01T00:00:00Z`)) : undefined}>{monthLabel(e.startDate, locale)}</time>
						<span>{fa ? "تا" : "–"}</span>
						{e.endDate ? (
							<time dateTime={e.endDate} title={fa ? englishMonth.format(new Date(`${e.endDate}-01T00:00:00Z`)) : undefined}>{monthLabel(e.endDate, locale)}</time>
						) : <span>{fa ? "اکنون" : "Present"}</span>}
					</div>
				</div>
			))}
			<h2 className="text-xl mb-5 self-start mt-12 px-[10%]">
				{fa ? "دوره‌ها و گواهی‌نامه‌ها" : "Certificates and Courses"}
			</h2>
			{std.map((e, index) => (
				<div
					key={100 + index}
					className="grid grid-cols-2 md:grid-cols-[1fr_1fr_minmax(0,0.82fr)] gap-x-3 gap-y-2 border-t-2 mb-4 pt-2 w-full px-[10%]"
				>
					<p className="text-sm lg:text-2xl">{fa ? educationFa[index][0] : e.title}</p>
					<p className="text-sm lg:text-2xl">{fa ? educationFa[index][1] : e.issued}</p>
					<p className="col-span-2 text-xs text-zinc-300 md:col-span-1 md:justify-self-end lg:text-base" title={fa ? e.year : undefined}>
						<bdi dir={fa ? "rtl" : "ltr"}>{yearLabel(e.year, locale)}</bdi>
					</p>
				</div>
			))}
		</div>
	);
}
