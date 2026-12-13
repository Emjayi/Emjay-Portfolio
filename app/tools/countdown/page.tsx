"use client";
// Import the necessary components and hooks
import { useToolLocale } from "../_components/tool-locale";
import { useState, useEffect } from "react";
import { Input } from "@/app/components/ui/input";
import { Button } from "@/app/components/ui/button";

const CountdownTimer = () => {
  const { t } = useToolLocale();
	// Define state for time, timer active status, and initial time setting
	const [time, setTime] = useState<number>(60);
	const [initialTime, setInitialTime] = useState<number>(60);
	const [isActive, setIsActive] = useState<boolean>(false);

	useEffect(() => {
		let interval: NodeJS.Timeout | null = null;
		if (isActive && time > 0) {
			interval = setInterval(() => {
				setTime((time) => time - 1);
			}, 1000);
		} else if (!isActive && time !== 0) {
			if (interval) clearInterval(interval);
		}
		if (time === 0 && isActive) {
			alert(t("Time is up!", "زمان تمام شد!"));
			setIsActive(false);
		}
		return () => {
			if (interval) clearInterval(interval);
		};
	}, [isActive, time, t]);

	// Handle timer reset
	const resetTimer = () => {
		setTime(initialTime);
		setIsActive(false);
	};

	// Handle setting the initial time
	const handleInitialTimeChange = (value: string) => {
		const numValue = parseInt(value, 10);
		setInitialTime(numValue);
		setTime(numValue);
	};

	return (
		<div className="p-6 flex flex-col gap-1 w-full items-center justify-center">
			<div className="text-xl font-semibold w-32 p-4 text-center bg-secondary rounded-lg mb-10">
				<bdi>{time}</bdi> {t("s", "ثانیه")}
			</div>
			<div className="flex gap-2 justify-center items-center">
				<Input
					type="number" dir="ltr" aria-label={t("Duration in seconds", "مدت‌زمان به ثانیه")}
					min="1"
					value={initialTime}
					onChange={(e) => handleInitialTimeChange(e.target.value)}
					className="w-20"
				/>
				<span>{t("seconds", "ثانیه")}</span>
			</div>

			<div className="flex gap-2 mt-1">
				<Button onClick={() => setIsActive(!isActive)}>
					{isActive ? t("Pause", "مکث") : t("Start", "شروع")}
				</Button>
				<Button
					onClick={resetTimer}
					className="bg-destructive hover:bg-destructive/80"
				>
					{t("Reset", "بازنشانی")}
				</Button>
			</div>
		</div>
	);
};

export default CountdownTimer;
