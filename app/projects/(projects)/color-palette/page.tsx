"use client";

import { useLocale } from "@/app/components/locale-provider"

import { useState, useEffect, useCallback } from "react";
import { Lock, Unlock, Palette } from "lucide-react";
import { Button } from "@/app/components/ui/button";
import { cn } from "@/lib/utils";

export default function ColorPaletteBuilder() {
  const locale = useLocale()
  const tr = (en: string, fa: string) => locale === "fa" ? fa : en

	const [colors, setColors] = useState<string[]>([]);
	const [lockedColors, setLockedColors] = useState<boolean[]>([
		false,
		false,
		false,
		false,
		false,
	]);

	// Generate a random hex color
	const generateRandomColor = () => {
		return `#${Math.floor(Math.random() * 16777215)
			.toString(16)
			.padStart(6, "0")}`;
	};

	// Initialize with random colors
	useEffect(() => {
		const initialColors = Array(5)
			.fill(0)
			.map(() => generateRandomColor());
		setColors(initialColors);
	}, []);

	const randomize = useCallback(() => {
    setColors((currentColors) => currentColors.map((color, index) =>
      lockedColors[index] ? color : generateRandomColor(),
    ));
  }, [lockedColors]);

	// Handle spacebar press to change colors
	const handleKeyDown = useCallback(
		(event: KeyboardEvent) => {
			if (event.code === "Space" && !(event.target instanceof HTMLElement && event.target.closest("button, a, input, textarea, select, [contenteditable=true]"))) {
				event.preventDefault();

				randomize();
			}
		},
		[randomize],
	);

	// Add and remove event listener for spacebar
	useEffect(() => {
		window.addEventListener("keydown", handleKeyDown);
		return () => {
			window.removeEventListener("keydown", handleKeyDown);
		};
	}, [handleKeyDown]);

	// Update a specific color in the palette
	const updateColor = (index: number, color: string) => {
		const newColors = [...colors];
		newColors[index] = color;
		setColors(newColors);
	};

	// Toggle lock state for a color
	const toggleLock = (index: number) => {
		const newLockedColors = [...lockedColors];
		newLockedColors[index] = !newLockedColors[index];
		setLockedColors(newLockedColors);
	};

	// Calculate text color based on background for contrast
	const getTextColor = (hexColor: string) => {
		// Convert hex to RGB
		const r = Number.parseInt(hexColor.slice(1, 3), 16);
		const g = Number.parseInt(hexColor.slice(3, 5), 16);
		const b = Number.parseInt(hexColor.slice(5, 7), 16);

		// Calculate luminance
		const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

		return luminance > 0.5 ? "text-gray-800" : "text-gray-100";
	};

	return (
		<main className="w-full">
      <div className="p-3 sm:p-4 flex flex-wrap items-center justify-between gap-2 bg-zinc-900/80">
        <p className="text-sm text-zinc-300">{tr("Lock a color to keep it. Use Space to shuffle.", "برای نگه داشتن رنگ آن را قفل کنید. کلید فاصله رنگ‌ها را عوض می‌کند.")}</p>
        <Button type="button" onClick={randomize}>{tr("Shuffle colors", "چیدن رنگ‌های تازه")}</Button>
      </div>
      <div className="min-h-[28rem] md:min-h-[37rem] w-full flex flex-col md:flex-row overflow-hidden">
			{colors.map((color, index) => (
				<div
					key={index}
					className="group relative flex-1 flex min-h-24 flex-row items-center justify-between gap-3 px-5 py-3 md:flex-col md:justify-center md:px-2"
					style={{ backgroundColor: color }}
					role="region"
					aria-label={tr(`Color block: ${color}`, `نمونهٔ رنگ: ${color}`)}
				>
					{/* Color hex value display */}
					<div
						className={cn(
							"font-mono text-base md:text-lg font-bold md:mb-4",
							getTextColor(color),
						)}
					>
						<bdi dir="ltr">{color.toUpperCase()}</bdi>
					</div>

                    {/* Visible on touch, hover or keyboard focus. */}
                    <div className="flex flex-row md:flex-col gap-2 motion-safe:transition-opacity motion-safe:duration-200 md:opacity-0 md:group-hover:opacity-100 md:focus-within:opacity-100">
                        <label className="relative grid h-12 w-12 place-items-center rounded-full bg-zinc-900 text-white shadow-lg focus-within:ring-2 focus-within:ring-pink-300">
                            <Palette className="h-6 w-6" aria-hidden="true" />
                            <input
                                type="color"
                                value={color}
                                onChange={(e) => updateColor(index, e.target.value)}
                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                aria-label={tr("Color picker", "انتخاب‌گر رنگ")}
                            />
                        </label>

						{/* Lock/unlock button */}
						<Button
							variant="secondary"
							size="icon"
							className="rounded-full w-12 h-12 shadow-lg"
							onClick={() => toggleLock(index)}
							aria-label={lockedColors[index] ? tr("Unlock color", "باز کردن قفل رنگ") : tr("Lock color", "قفل کردن رنگ")}
							aria-pressed={lockedColors[index]}
						>
							{lockedColors[index] ? (
								<Lock className="h-6 w-6" />
							) : (
								<Unlock className="h-6 w-6" />
							)}
						</Button>
					</div>

				</div>
			))}
      </div>
		</main>
	);
}
