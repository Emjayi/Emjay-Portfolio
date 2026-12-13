"use client";

import { useToolLocale } from "../_components/tool-locale";
import { useState, useRef } from "react";
import QRCode from "qrcode.react";
import { Input } from "@/app/components/ui/input";
import { Button } from "@/app/components/ui/button";

const QRCodeGenerator = () => {
  const { t } = useToolLocale();
	const [text, setText] = useState<string>("");
	const canvasRef = useRef<HTMLDivElement | null>(null);

	const downloadQRCode = () => {
		if (!canvasRef.current) return;

		const canvas = canvasRef.current.querySelector("canvas");
		if (canvas) {
			const url = canvas.toDataURL("image/png");
			const link = document.createElement("a");
			link.href = url;
			link.download = "qrcode.png";
			link.click();
		}
	};

	return (
		<div className="p-6 w-full flex flex-col items-center justify-center">
			<Input
				type="text" dir="auto" aria-label={t("Text or link", "متن یا نشانی")}
				placeholder={t("Enter text", "متن یا نشانی را وارد کنید")}
				value={text}
				onChange={(e) => setText(e.target.value)}
				className="mb-4"
			/>
			{text && (
				<div ref={canvasRef}>
					<QRCode value={text} />
				</div>
			)}
			{text && (
				<Button onClick={downloadQRCode} className="mt-4">
					{t("Download QR Code", "دانلود کد QR")}
				</Button>
			)}
		</div>
	);
};

export default QRCodeGenerator;
