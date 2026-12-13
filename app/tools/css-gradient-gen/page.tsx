"use client";

import { useToolLocale } from "../_components/tool-locale";
import { useState } from "react";
import { Input } from "@/app/components/ui/input";
import { Button } from "@/app/components/ui/button";

const CSSGradientGen = () => {
  const { t } = useToolLocale();
	const [color1, setColor1] = useState<string>("#ff0000");
	const [color2, setColor2] = useState<string>("#0000ff");
	const [angle, setAngle] = useState<number>(90);
	const [gradient, setGradient] = useState<string>("");

	const generateGradient = () => {
		const gradientString = `linear-gradient(${angle}deg, ${color1}, ${color2})`;
		setGradient(gradientString);
	};

	return (
		<div className="p-6">
			<Input
				type="color" aria-label={t("First color", "رنگ اول")}
				value={color1}
				onChange={(e) => setColor1(e.target.value)}
				className="mb-4"
			/>
			<Input
				type="color" aria-label={t("Second color", "رنگ دوم")}
				value={color2}
				onChange={(e) => setColor2(e.target.value)}
				className="mb-4"
			/>
			<Input
				type="number" dir="ltr" aria-label={t("Angle in degrees", "زاویه به درجه")}
				value={angle}
				onChange={(e) => setAngle(Number(e.target.value))}
				className="mb-4"
			/>
			<Button className="mb-4" onClick={generateGradient}>
				{t("Generate Gradient", "ساخت گرادیان")}
			</Button>
			<div
				style={{ background: gradient, height: "200px", marginTop: "20px" }}
			/>
			<p dir="ltr">CSS: <code>{gradient}</code></p>
		</div>
	);
};

export default CSSGradientGen;
