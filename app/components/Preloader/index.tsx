"use client";
import styles from "./style.module.css";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import type { Locale } from "@/lib/locale";
import { opacity, slideUp } from "./anim";

const wordsEn = [
	"I am",
	"A Full Stack",
	"A JavaScript",
	"A React",
	"A Next js",
	"A Node js",
	"A TypeScript",
	"Developer",
];

export default function Index({ locale }: { locale: Locale }) {
	const words = locale === "fa" ? ["من…", "فول‌استک", "جاوااسکریپت", "ری‌اکت", "نکست‌جی‌اس", "نود‌جی‌اس", "تایپ‌اسکریپت", "توسعه‌دهنده‌ام"] : wordsEn;
	const [index, setIndex] = useState(0);
	const [dimension, setDimension] = useState({ width: 0, height: 0 });

	useEffect(() => {
		setDimension({ width: window.innerWidth, height: window.innerHeight });
	}, []);

	useEffect(() => {
		if (index === words.length - 1) return;
		const timer = setTimeout(
			() => {
				setIndex(index + 1);
			},
			index === 0 ? 1000 : 150,
		);
		return () => clearTimeout(timer);
	}, [index, words.length]);

	const initialPath = `M0 0 L${dimension.width} 0 L${dimension.width} ${
		dimension.height
	} Q${dimension.width / 2} ${dimension.height + 300} 0 ${
		dimension.height
	}  L0 0`;
	const targetPath = `M0 0 L${dimension.width} 0 L${dimension.width} ${
		dimension.height
	} Q${dimension.width / 2} ${dimension.height} 0 ${dimension.height}  L0 0`;

	const curve = {
		initial: {
			d: initialPath,
			transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1] },
		},
		exit: {
			d: targetPath,
			transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1], delay: 0.3 },
		},
	};

	return (
		<motion.div
			variants={slideUp}
			initial="initial"
			exit="exit"
			className={styles.introduction}
			aria-hidden="true"
		>
			{dimension.width > 0 && (
				<>
					<motion.p
						variants={opacity}
						initial="initial"
						animate="enter"
						className="text-4xl "
					>
						{words[index]}
					</motion.p>
					<svg>
						<motion.path variants={curve} initial="initial" exit="exit" />
					</svg>
				</>
			)}
		</motion.div>
	);
}
