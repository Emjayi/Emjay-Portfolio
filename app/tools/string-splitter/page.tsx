"use client";

import { useToolLocale } from "../_components/tool-locale";
import { useState } from "react";
import { Input } from "@/app/components/ui/input";
import { Button } from "@/app/components/ui/button";
import { Textarea } from "@/app/components/ui/textarea";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/app/components/ui/select";

const StringSplitter = () => {
  const { t, fa } = useToolLocale();
	const [inputString, setInputString] = useState<string>("");
	const [delimiter, setDelimiter] = useState<string>(",");
	const [splitStrings, setSplitStrings] = useState<string[]>([]);

	const splitString = () => {
		const results = inputString.split(delimiter);
		setSplitStrings(results);
	};

	return (
		<div className="p-6 space-y-4">

			<Textarea dir="auto" aria-label={t("Input text", "متن ورودی")}
				value={inputString}
				onChange={(e) => setInputString(e.target.value)}
				placeholder={t("Enter your string here", "متن را اینجا وارد کنید")}
				className="w-full"
			/>

			<div className="flex items-center gap-2">
				<span>{t("Delimiter:", "جداکننده:")}</span>
				<Select
					value={delimiter}
					onValueChange={(value) => setDelimiter(value)}
				>
					<SelectTrigger className="w-[150px]" aria-label={t("Delimiter", "جداکننده")}>
						<SelectValue placeholder={t("Select delimiter", "انتخاب جداکننده")} />
					</SelectTrigger>
					<SelectContent>
						<SelectItem value=",">{t("Comma (,)", "ویرگول لاتین (,)")}</SelectItem>{fa && <SelectItem value="،">ویرگول فارسی (،)</SelectItem>}
						<SelectItem value=" ">{t("Space", "فاصله")}</SelectItem>
						<SelectItem value="|">{t("Pipe (|)", "خط عمودی (|)")}</SelectItem>
						<SelectItem value="-">{t("Dash (-)", "خط تیره (-)")}</SelectItem>
					</SelectContent>
				</Select>
			</div>

			<Button onClick={splitString} className="">
				{t("Split String", "جداسازی متن")}
			</Button>

			{splitStrings.length > 0 && (
				<div>
					<h2 className="text-xl font-bold mb-2">{t("Results", "نتیجه")}</h2>
					<ul className="list-disc ps-5">
						{splitStrings.map((str, index) => (
							<li key={index} dir="auto">{str}</li>
						))}
					</ul>
				</div>
			)}
		</div>
	);
};

export default StringSplitter;
