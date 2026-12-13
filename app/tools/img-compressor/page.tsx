"use client";

import { useToolLocale } from "../_components/tool-locale";
import { useState, useEffect } from "react";
import { Input } from "@/app/components/ui/input";
import { Button } from "@/app/components/ui/button";
import { Slider } from "@/app/components/ui/slider";
import Image from "next/image";
import imageCompression from "browser-image-compression";

const ImageCompressor = () => {
  const { t } = useToolLocale();
	const [selectedFile, setSelectedFile] = useState<File | null>(null);
	const [compressedFile, setCompressedFile] = useState<File | null>(null);
	const [compressionPercentage, setCompressionPercentage] =
		useState<number>(80); // Default compression percentage
	const [compressionOptions, setCompressionOptions] = useState({
		maxSizeMB: 2,
		maxWidthOrHeight: 2048,
	});

	// Update compression options based on percentage
	useEffect(() => {
		const newMaxSizeMB = (compressionPercentage / 100) * 5; // Scale max size MB from 0 to 5
		const newMaxWidthOrHeight = (compressionPercentage / 100) * 4096; // Scale max width/height from 0 to 4096

		setCompressionOptions({
			maxSizeMB: newMaxSizeMB,
			maxWidthOrHeight: newMaxWidthOrHeight,
		});
	}, [compressionPercentage]);

	const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		if (e.target.files && e.target.files.length > 0) {
			setSelectedFile(e.target.files[0]);
		}
	};

	const compressImage = async () => {
		if (selectedFile) {
			try {
				const quality = compressionPercentage / 100;

				const compressedImage = await imageCompression(selectedFile, {
					...compressionOptions,
					initialQuality: quality,
				});

				setCompressedFile(compressedImage);
			} catch (error) {
				console.error("Error compressing image:", error);
			}
		}
	};

	const downloadImage = () => {
		if (compressedFile) {
			const url = URL.createObjectURL(compressedFile);
			const a = document.createElement("a");
			a.href = url;
			a.download = compressedFile.name;
			a.click();
			URL.revokeObjectURL(url);
		}
	};

	return (
		<div className="p-6">
			<Input
				type="file" aria-label={t("Choose an image", "انتخاب تصویر")}
				accept="image/*"
				onChange={handleFileChange}
				className="mb-4"
			/>
			<div className="mt-6">
				<h2 className="text-lg font-bold mb-2">{t("Compression Options", "تنظیمات فشرده‌سازی")}</h2>
				<div className="mt-4">
					<span>{t("Compression Level:", "درجهٔ فشرده‌سازی:")} <bdi dir="ltr">{compressionPercentage}%</bdi></span>
					<Slider
						aria-label={t("Compression level", "درجهٔ فشرده‌سازی")} defaultValue={[compressionPercentage]}
						min={1}
						max={100}
						step={1}
						value={[compressionPercentage]}
						onValueChange={(value) => setCompressionPercentage(value[0])}
						className="w-full"
					/>
				</div>
				<div className="mt-4">
					<p>{t("Max File Size:", "حداکثر حجم فایل:")} <bdi dir="ltr">{compressionOptions.maxSizeMB.toFixed(2)} MB</bdi></p>
					<p>
						{t("Max Dimensions:", "حداکثر ابعاد:")} <bdi dir="ltr">{compressionOptions.maxWidthOrHeight.toFixed(0)} px</bdi>
					</p>
				</div>
				<Button onClick={compressImage} className="mb-4">
					{t("Compress Image", "فشرده‌کردن تصویر")}
				</Button>
				{compressedFile && (
					<div className="mt-4">
						<h2 className="text-xl font-bold mb-2">{t("Compressed Image", "تصویر فشرده‌شده")}</h2>
						<div className="relative w-64 h-64">
							<Image
								src={URL.createObjectURL(compressedFile)}
								alt={t("Compressed Image", "تصویر فشرده‌شده")}
								layout="fill"
								objectFit="cover"
							/>
						</div>
						<Button onClick={downloadImage} className="mt-4">
							{t("Download Compressed Image", "دانلود تصویر فشرده‌شده")}
						</Button>
					</div>
				)}
			</div>
		</div>
	);
};

export default ImageCompressor;
