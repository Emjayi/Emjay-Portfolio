import type { Locale } from "@/lib/locale";

const exp = [
	{
		title: "Fidar",
		startDate: "Feb 2022",
		endDate: "Jul 2022",
		jobTitle: "WordPress Developer",
	},
	{
		title: "KherseBozorg",
		startDate: "Jul 2022",
		endDate: "Apr 2023",
		jobTitle: "Junior Front-End Developer",
	},
	{
		title: "Khatoon advertising agency",
		startDate: "Apr 2023",
		endDate: "May 2024",
		jobTitle: "Senior Front-End Developer",
	},
	{
		title: "Kerpino",
		startDate: "Jan 2025",
		endDate: "Now",
		jobTitle: "Full-Stack Developer",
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
const monthFa: Record<string, string> = {
	Feb: "فوریه", Jul: "ژوئیه", Apr: "آوریل", May: "مه", Jan: "ژانویه",
};
const persianNumbers = new Intl.NumberFormat("fa-IR", { useGrouping: false });

function localDate(value: string, locale: Locale) {
	if (locale === "en") return value;
	if (value === "Now") return "اکنون";
	return value.replace(/^[A-Za-z]+/, month => monthFa[month] ?? month)
		.replace(/[0-9]+/g, year => persianNumbers.format(Number(year)));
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
					key={index}
					className="grid grid-cols-5 gap-2 border-t-2 mb-4 pt-2 w-full px-[10%]"
				>
					<p className="text-sm lg:text-2xl col-span-2">{fa ? experienceFa[index][0] : e.title}</p>
					<p className="text-sm lg:text-2xl col-span-2">{fa ? experienceFa[index][1] : e.jobTitle}</p>
					<div className="justify-self-end text-sm lg:text-2xl flex flex-wrap justify-end gap-2 text-end">
						<p className="text-sm lg:text-2xl">{localDate(e.startDate, locale)}</p>
						<p className="text-sm lg:text-2xl">{localDate(e.endDate, locale)}</p>
					</div>
				</div>
			))}
			<h2 className="text-xl mb-5 self-start mt-12 px-[10%]">
				{fa ? "دوره‌ها و گواهی‌نامه‌ها" : "Certificates and Courses"}
			</h2>
			{std.map((e, index) => (
				<div
					key={100 + index}
					className="grid grid-cols-5 gap-2 border-t-2 mb-4 pt-2 w-full px-[10%]"
				>
					<p className="text-sm lg:text-2xl col-span-2">{fa ? educationFa[index][0] : e.title}</p>
					<p className="text-sm lg:text-2xl col-span-2">{fa ? educationFa[index][1] : e.issued}</p>
					<p className="text-sm lg:text-2xl justify-self-end flex justify-end">
						<bdi dir="ltr">{localDate(e.year, locale)}</bdi>
					</p>
				</div>
			))}
		</div>
	);
}
