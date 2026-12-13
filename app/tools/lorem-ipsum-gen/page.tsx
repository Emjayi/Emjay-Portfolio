"use client";

import { useToolLocale } from "../_components/tool-locale";
import { useState } from "react";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Textarea } from "@/app/components/ui/textarea";

const LoremIpsumGenerator = () => {
  const { t } = useToolLocale();
	const [paragraphs, setParagraphs] = useState<number>(1);
	const [loremIpsum, setLoremIpsum] = useState<string>("");

	const generateLoremIpsum = () => {
		const loremText = `Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
    Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, 
    quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. 
    Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. 
    Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.`;
		const paragraph = t(loremText, "این یک متن آزمایشی برای بررسی چیدمان و خوانایی طرح شماست. با جای‌گذاری این نوشته می‌توانید فاصلهٔ خطوط، عرض ستون و اندازهٔ قلم را پیش از آماده شدن محتوای اصلی بررسی کنید.");
		setLoremIpsum(Array(Math.max(1, Math.min(100, Math.floor(paragraphs) || 1))).fill(paragraph).join("\n\n"));
	};

	return (
		<div className="p-6">
			<Input
				type="number" min={1} max={100} dir="ltr" aria-label={t("Number of paragraphs", "تعداد بندها")}
				className="mb-4"
				value={paragraphs}
				onChange={(e) => setParagraphs(Number(e.target.value))}
			/>
			<Button onClick={generateLoremIpsum} className="mb-4">
				{t("Generate", "ساخت متن نمونه")}
			</Button>
			<Textarea dir="auto" aria-label={t("Generated sample text", "متن نمونهٔ ساخته‌شده")} rows={10} value={loremIpsum} readOnly className="w-full p-2" />
		</div>
	);
};

export default LoremIpsumGenerator;
