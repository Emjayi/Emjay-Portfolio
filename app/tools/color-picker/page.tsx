"use client";

import { useToolLocale } from "../_components/tool-locale";
import { useState } from "react";
import { Input } from "@/app/components/ui/input";

const ColorPicker = () => {
  const { t } = useToolLocale();
	const [color, setColor] = useState<string>("#c41717");

	return (
		<div className="p-6 flex flex-col gap-3 w-full items-center justify-center">
			<div className="flex gap-2 justify-center items-center">
				<label htmlFor="chosen-color">{t("Choose color", "انتخاب رنگ")}</label>
				<Input
					id="chosen-color" type="color"
					value={color}
					onChange={(e) => setColor(e.target.value)}
					className="mb-4 p-1 h-16 w-16"
				/>
			</div>

			<p className="text-center">
				{t("Selected color:", "رنگ انتخاب‌شده:")} <bdi dir="ltr" style={{ color }}>{color}</bdi>
			</p>
		</div>
	);
};

export default ColorPicker;
