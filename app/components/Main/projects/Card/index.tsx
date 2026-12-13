"use client"
import Image from "next/image"
import type React from "react"
import { localPath, type Locale } from "@/lib/locale"

import styles from "./style.module.scss"
import { useRef, memo } from "react"
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion"
import { ProjectLink } from "@/app/components/project-navigation"
import { projectSlug, projectCover } from "@/lib/solo-projects"
import SpotlightCard from "../../../ui/carddd"
import { Button } from "@/app/components/ui/button"
import { ExternalLink, Github } from "lucide-react"

type ProjectCardProps = { title: string; projectTitle: string; description: string; src: string; link: string | null; git_link: string | null; color: string; i: number; locale: Locale }

const Card = memo(({ title, projectTitle, description, src, link, git_link, color, i, locale }: ProjectCardProps) => {
	const fa = locale === "fa"
	const reducedMotion = useReducedMotion()
	const container = useRef(null)

	const { scrollYProgress } = useScroll({
		target: container,
		layoutEffect: false,
		offset: ["start end", "start start"],
	})

	const imageScale = useTransform(scrollYProgress, [0, 1], [2, 1])

	const handleButtonClick = (e: React.MouseEvent, url: string) => {
		e.preventDefault()
		e.stopPropagation()
		window.open(url, "_blank", "noopener,noreferrer")
	}

	return (
		<div style={{ top: `calc(-5vh + ${ i * 25}px)` }} className={styles.cardContainer} ref={container}>
			<div
				className={styles.card}
			>
				<SpotlightCard className="custom-spotlight-card h-full" spotlightColor={color}>
					<ProjectLink href={localPath(`/projects/${projectSlug(title)}`, locale)} className="absolute inset-0 z-10 rounded-3xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"><span className="sr-only">{fa ? `دیدن جزئیات پروژهٔ ${projectTitle}` : `View ${projectTitle} project details`}</span></ProjectLink>
					<h2 className="text-zinc-200">{projectTitle}</h2>
					<div className={styles.body}>
						<div className={styles.description}>
							<p className="text-zinc-200">{description}</p>
							<div className="relative z-20 mt-4 flex gap-3">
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
							<motion.div style={reducedMotion ? {} : { scale: imageScale }} className={`${styles.inner} object-contain`}>
								<Image fill src={projectCover(src)} sizes="(max-width: 768px) 100vw, 50vw" alt={fa ? `نمای وب‌سایت ${projectTitle}` : `${projectTitle} website preview`} />
							</motion.div>
						</div>
					</div>
				</SpotlightCard>
			</div>
		</div>
	)
})

Card.displayName = "Card"
export default Card
