"use client";
import { other_projects } from "@/content/data";
import { Button } from "../../components/ui/button";
import { Github } from "lucide-react";
import Link from "next/link";
import type React from "react";
import { usePathname } from "next/navigation";
import Footer from "@/app/components/Footer";
import { useLocale } from "@/app/components/locale-provider";
import { barePath, localPath } from "@/lib/locale";
import { LanguageSwitcher } from "@/app/components/language-switcher";

export default function Layout({ children }: { children: React.ReactNode }) {
	const pathname = usePathname();
	const locale = useLocale();
	const project = other_projects.find(({ link }) => link === barePath(pathname ?? ""));


	const git_link = project?.git_link;

	return (
		<>
			<section className="flex flex-col sm:block justify-stretch items-stretch w-full min-h-screen">

				{children}
				<div className="flex flex-wrap justify-center gap-5 py-4 md:hidden">
                    <LanguageSwitcher />
					<Button
						onClick={() => window.location.assign(localPath("/projects", locale))}
						className=" md:fixed z-50 start-4 top-4"
						variant="outline"
					>
						{locale === "fa" ? "بازگشت به پروژه‌ها" : "Back to projects"}
					</Button>
					{git_link && (
						<Link href={git_link}>
							<Button
								variant="outline"
								className="md:fixed z-50 end-4 top-4"
							>
								<Github className="me-2 h-4 w-4" />
								GitHub
							</Button>
						</Link>
					)}
				</div>
				<Button
					onClick={() => window.location.assign(localPath("/projects", locale))}
					className="hidden md:block md:fixed z-50 start-4 top-4"
					variant="outline"
				>
					{locale === "fa" ? "بازگشت به پروژه‌ها" : "Back to projects"}
				</Button>
				{git_link && (
					<Link href={git_link}>
						<Button
							variant="outline"
							className="hidden md:flex md:fixed z-50 end-4 top-4"
						>
							<Github className="me-2 h-4 w-4" />
							GitHub
						</Button>
					</Link>
				)}
				<div className="hidden justify-center pb-4 md:flex"><LanguageSwitcher /></div>
                <Footer />
			</section>
		</>
	);
}
