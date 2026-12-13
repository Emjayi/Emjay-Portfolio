"use client";

import { useToolLocale } from "../_components/tool-locale";
import { useState, useEffect } from "react";
import { Button } from "@/app/components/ui/button";

const PomodoroTimer = () => {
  const { t } = useToolLocale();
	const [time, setTime] = useState<number>(1500); // 25 minutes
	const [isActive, setIsActive] = useState<boolean>(false);

	useEffect(() => {
		let interval: any;
		if (isActive) {
			interval = setInterval(() => {
				setTime((prevTime) => prevTime - 1);
			}, 1000);
		} else if (!isActive && time !== 0) {
			clearInterval(interval);
		}
		return () => clearInterval(interval);
	}, [isActive, time]);

	const resetTimer = () => {
		setTime(1500);
		setIsActive(false);
	};

	const formatTime = (seconds: number) => {
		const m = Math.floor(seconds / 60)
			.toString()
			.padStart(2, "0");
		const s = (seconds % 60).toString().padStart(2, "0");
		return `${m}:${s}`;
	};

	return (
		<div className="p-6 text-center">
			<div className="text-6xl mb-4"><bdi dir="ltr">{formatTime(time)}</bdi></div>
			<Button onClick={() => setIsActive(!isActive)} className="me-2">
				{isActive ? t("Pause", "مکث") : t("Start", "شروع")}
			</Button>
			<Button onClick={resetTimer}>{t("Reset", "بازنشانی")}</Button>
		</div>
	);
};

export default PomodoroTimer;
