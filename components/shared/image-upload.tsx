"use client";

import {useState} from "react";
import {Upload, X} from "lucide-react";
import {Button} from "@/components/ui/button";
import {cn} from "@/lib/utils";

interface ImageUploadProps {
	value: string[];
	onChange: (value: string[]) => void;
	maxImages?: number;
	className?: string;
}

export function ImageUpload({
	value,
	onChange,
	maxImages = 5,
	className,
}: ImageUploadProps) {
	const [isDragging, setIsDragging] = useState(false);

	const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const files = Array.from(e.target.files || []);
		handleFiles(files);
	};

	const handleFiles = (files: File[]) => {
		// In production, upload to cloud storage (Cloudinary, S3, etc.)
		// For demo, we'll use placeholder URLs
		const newImages = files
			.slice(0, maxImages - value.length)
			.map((file, i) => {
				return `https://images.unsplash.com/photo-${Date.now()}-${i}?w=500&h=500`;
			});
		onChange([...value, ...newImages]);
	};

	const handleDragOver = (e: React.DragEvent) => {
		e.preventDefault();
		setIsDragging(true);
	};

	const handleDragLeave = () => {
		setIsDragging(false);
	};

	const handleDrop = (e: React.DragEvent) => {
		e.preventDefault();
		setIsDragging(false);
		const files = Array.from(e.dataTransfer.files);
		handleFiles(files);
	};

	const removeImage = (index: number) => {
		onChange(value.filter((_, i) => i !== index));
	};

	return (
		<div className={cn("space-y-4", className)}>
			{value.length > 0 && (
				<div className="grid grid-cols-2 md:grid-cols-4 gap-4">
					{value.map((url, index) => (
						<div key={index} className="relative group aspect-square">
							<img
								src={url}
								alt={`Upload ${index + 1}`}
								className="w-full h-full object-cover rounded-lg"
							/>
							<Button
								type="button"
								variant="destructive"
								size="icon"
								className="absolute top-2 right-2 h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
								onClick={() => removeImage(index)}
							>
								<X className="h-4 w-4" />
							</Button>
						</div>
					))}
				</div>
			)}

			{value.length < maxImages && (
				<div
					className={cn(
						"border-2 border-dashed rounded-lg p-8 text-center transition-colors",
						isDragging
							? "border-primary bg-primary/5"
							: "border-muted-foreground/25 hover:border-muted-foreground/50"
					)}
					onDragOver={handleDragOver}
					onDragLeave={handleDragLeave}
					onDrop={handleDrop}
				>
					<Upload className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
					<div className="space-y-2">
						<p className="text-sm text-muted-foreground">
							Drag and drop images here, or click to select
						</p>
						<p className="text-xs text-muted-foreground">
							{value.length} / {maxImages} images uploaded
						</p>
					</div>
					<input
						type="file"
						accept="image/*"
						multiple
						onChange={handleFileChange}
						className="hidden"
						id="image-upload"
					/>
					<label htmlFor="image-upload">
						<Button type="button" variant="outline" className="mt-4" asChild>
							<span>Select Images</span>
						</Button>
					</label>
				</div>
			)}
		</div>
	);
}
