"use client";

import { useToolLocale } from "../_components/tool-locale";
import { useState } from "react";
import { Textarea } from "@/app/components/ui/textarea";
import { Button } from "@/app/components/ui/button";

const JSONFormatter = () => {
  const { t } = useToolLocale();
	const [input, setInput] = useState<string>("");
	const [output, setOutput] = useState<string>("");

	const formatJSON = () => {
		try {
			const formattedJSON = JSON.stringify(JSON.parse(input), null, 2);
			setOutput(formattedJSON);
		} catch {
			setOutput(t("Invalid JSON", "JSON نامعتبر است"));
		}
	};

	return (
		<div className="p-6 w-full">
			<Textarea dir="ltr" aria-label={t("Input JSON", "ورودی JSON")}
				placeholder={t("Enter JSON", "JSON را وارد کنید")}
				value={input}
				onChange={(e) => setInput(e.target.value)}
				className="w-full h-40 mb-4"
			/>
			<Button onClick={formatJSON} className="mb-4">
				{t("Format JSON", "قالب‌بندی JSON")}
			</Button>
			<pre dir="ltr" aria-live="polite" className="border p-4 rounded">{output}</pre>
		</div>
	);
};

export default JSONFormatter;
