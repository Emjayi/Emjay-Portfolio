"use client";
import Image from "next/image";
import styles from "./style.module.scss";
import { memo } from "react";
import Link from "next/link";
import SpotlightCard from "../../../ui/carddd";

const CardCollab = memo(({ title, src, link, i }: { title: string; src: string; link: string; i: number }) => {
	return (
		<div className={styles.cardContainer}>
			<Link
				href={link}
				prefetch={false}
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
							<div
								className={`${styles.inner} object-contain`}
							>
								<Image fill src={`/images/${src}`} alt="" sizes="(max-width: 768px) 90vw, 33vw" />
							</div>
						</div>
					</div>
				</SpotlightCard>
			</Link>
		</div>
	);
});

CardCollab.displayName = "CardCollab";
export default CardCollab;
