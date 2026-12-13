"use client";

import { useToolLocale } from "../_components/tool-locale";
import { useState } from "react";
import ReactMarkdown from "react-markdown";
import { Textarea } from "@/app/components/ui/textarea";

const MarkdownPreviewer = () => {
  const { t } = useToolLocale();
	const [markdown, setMarkdown] = useState<string>("");

	return (
		<div className="w-full space-y-4">
			<Textarea dir="auto" aria-label={t("Markdown source", "متن مارک‌داون")}
				placeholder={t("Enter Markdown", "متن مارک‌داون را وارد کنید")}
				value={markdown}
				onChange={(e) => setMarkdown(e.target.value)}
				className="w-full h-40"
			/>
			<div dir="auto" className="border p-4 rounded" aria-label={t("Markdown preview", "پیش‌نمایش مارک‌داون")}>
				<ReactMarkdown>{markdown}</ReactMarkdown>
			</div>
		</div>
	);
};

export default MarkdownPreviewer;
