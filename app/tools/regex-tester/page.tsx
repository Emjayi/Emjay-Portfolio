"use client";

import { useToolLocale } from "../_components/tool-locale";
import { useState } from "react";
import { Input } from "@/app/components/ui/input";
import { Textarea } from "@/app/components/ui/textarea";
import { Button } from "@/app/components/ui/button";

const RegexTester = () => {
  const { t } = useToolLocale();
	const [pattern, setPattern] = useState<string>("");
	const [text, setText] = useState<string>("");
	const [matches, setMatches] = useState<string[]>([]);

	const testRegex = () => {
		try {
			const regex = new RegExp(pattern, "g");
			const result = text.match(regex) || [];
			setMatches(result);
		} catch (e) {
			setMatches([t("Invalid Regular Expression", "عبارت منظم نامعتبر است")]);
		}
	};

	return (
		<div className="p-6">
			<Input
				type="text" dir="ltr" aria-label={t("Regular expression pattern", "الگوی عبارت منظم")}
				placeholder={t("Enter Regex Pattern", "الگوی عبارت منظم را وارد کنید")}
				value={pattern}
				onChange={(e) => setPattern(e.target.value)}
				className="mb-4"
			/>
			<Textarea dir="auto" aria-label={t("Sample text", "متن نمونه")}
				rows={5}
				placeholder={t("Enter Text", "متن آزمایشی را وارد کنید")}
				value={text}
				onChange={(e) => setText(e.target.value)}
				className="mb-4"
			/>
			<Button className="mb-4" onClick={testRegex}>
				{t("Test", "آزمایش")}
			</Button>
			<div>
				<h2 className="font-bold">{t("Matches", "موارد منطبق")}</h2>
				<ul>
					{matches.map((match, index) => (
						<li key={index} dir="auto">{match}</li>
					))}
				</ul>
			</div>
		</div>
	);
};

export default RegexTester;
