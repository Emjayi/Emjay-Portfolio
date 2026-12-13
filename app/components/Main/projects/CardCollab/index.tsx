"use client";
import Image from "next/image";
import styles from "./style.module.scss";
import { useRef, memo } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import SpotlightCard from "../../../ui/carddd";

const CardCollab = memo(({ title, src, link, i }: { title: string; src: string; link: string; i: number }) => {
	const reducedMotion = useReducedMotion()
	const container = useRef(null);

	const { scrollYProgress } = useScroll({
		target: container,
		layoutEffect: false,
		offset: ["start end", "start start"],
	});

	const imageScale = useTransform(scrollYProgress, [0, 1], [2, 1]);

	return (
		<div className={styles.cardContainer} ref={container}>
			<Link
				href={`${link}`}
				className={styles.card}
				style={{ top: `calc(-5vh + ${i * 25}px)` }}
			>
				<SpotlightCard
					className="custom-spotlight-card h-[60vh]"
					spotlightColor={"#e0e0e0e0"}
				>
					<h2 className=" text-zinc-200">{title}</h2>
					<div className={styles.body}>
						<div className={styles.imageContainer}>
							<motion.div
								style={reducedMotion ? {} : { scale: imageScale }}
								className={`${styles.inner} object-contain`}
							>
								<Image fill src={`/images/${src}`} alt="" sizes="(max-width: 768px) 90vw, 33vw" />
							</motion.div>
						</div>
					</div>
				</SpotlightCard>
			</Link>
		</div>
	);
});

CardCollab.displayName = "CardCollab";
export default CardCollab;
