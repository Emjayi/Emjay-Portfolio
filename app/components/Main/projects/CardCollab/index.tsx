"use client";
import Image from "next/image";
import styles from "./style.module.scss";
import { memo, type CSSProperties } from "react";
import Link from "next/link";
import SpotlightCard from "../../../ui/carddd";

const CardCollab = memo(({ title, src, link, i }: { title: string; src: string; link: string; i: number }) => {
	return (
		<div className={styles.cardContainer} data-mobile-stack-item="" style={{ "--mobile-stack-step": `${Math.min(i, 5) * 12}px` } as CSSProperties}>
			<Link
				href={link}
				prefetch={false}
				data-depth-card="" data-mobile-stack-card="" className={styles.card}

			>
				<SpotlightCard
					className="custom-spotlight-card h-full"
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
