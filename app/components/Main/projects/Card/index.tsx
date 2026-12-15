"use client"
import Image from "next/image"
import type React from "react"
import { localPath, type Locale } from "@/lib/locale"

import styles from "./style.module.scss"
import { ProjectMotionPoster, ProjectMotionPreview } from "@/app/components/project-motion-preview"
import { projectPreview } from "@/lib/project-previews"
import { memo } from "react"
import { ProjectLink } from "@/app/components/project-navigation"
import { projectSlug, projectCover } from "@/lib/solo-projects"
import SpotlightCard from "../../../ui/carddd"
import { Button } from "@/app/components/ui/button"
import { ExternalLink, Github } from "lucide-react"

type ProjectCardProps = { title: string; projectTitle: string; description: string; src: string; link: string | null; git_link: string | null; color: string; i: number; locale: Locale }

const Card = memo(({ title, projectTitle, description, src, link, git_link, color, i, locale }: ProjectCardProps) => {
	const fa = locale === "fa"
	const clip = projectPreview(projectSlug(title))
	const handleButtonClick = (e: React.MouseEvent, url: string) => {
		e.preventDefault()
		e.stopPropagation()
		window.open(url, "_blank", "noopener,noreferrer")
	}

	return (
		<div style={{ "--card-stack-step": `${Math.min(i, 6) * 17}px`, "--mobile-stack-step": `${Math.min(i, 5) * 12}px` } as React.CSSProperties} data-mobile-stack-item="" className={styles.cardContainer}>
			<div
				className={styles.card} data-mobile-stack-card=""
			>
				<SpotlightCard className="custom-spotlight-card h-full" spotlightColor={color}>
					<ProjectLink href={localPath(`/projects/${projectSlug(title)}`, locale)} className="absolute inset-0 z-10 rounded-3xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"><span className="sr-only">{fa ? `دیدن جزئیات پروژهٔ ${projectTitle}` : `View ${projectTitle} project details`}</span></ProjectLink>
					<h3 className={styles.title}>{projectTitle}</h3>
					<div className={styles.body}>
						<div className={styles.description}>
							<p lang={locale} className="text-zinc-200">{description}</p>
							<div className="relative z-20 mt-4 flex flex-wrap gap-3 w-fit">
								{link && link !== "#" && (
									<Button
										variant="outline"
										size="sm"
										className="bg-transparent border-zinc-700 text-zinc-200 hover:text-white hover:bg-zinc-800"
										onClick={(e) => handleButtonClick(e, link)}
									>
										<ExternalLink className="me-2 h-4 w-4" />
										{fa ? "دیدن وب‌سایت" : "Visit website"}
									</Button>
								)}
								{git_link && (
									<Button
										variant="outline"
										size="sm"
										className="bg-transparent border-zinc-700 text-zinc-200 hover:text-white hover:bg-zinc-800"
										onClick={(e) => handleButtonClick(e, git_link)}
									>
										<Github className="me-2 h-4 w-4" />
										GitHub
									</Button>
								)}
							</div>
						</div>

						<div className={styles.imageContainer} data-project-media={projectSlug(title)} style={{ viewTransitionName: `project-${projectSlug(title)}` } as React.CSSProperties}>
							<div className={`${styles.inner} object-contain`}>
								{clip ? <>
									<ProjectMotionPoster clip={clip} alt="" />
									<ProjectMotionPreview clip={clip} />
								</> : <Image fill src={projectCover(src)} sizes="(max-width: 768px) 100vw, 50vw" alt={fa ? `نمای وب‌سایت ${projectTitle}` : `${projectTitle} website preview`} />}
							</div>
						</div>
					</div>
				</SpotlightCard>
			</div>
		</div>
	)
})

Card.displayName = "Card"
export default Card
