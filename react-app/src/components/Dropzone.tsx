import React, { useCallback, useState } from 'react';
import { UploadCloud } from 'lucide-react';
import toast from 'react-hot-toast';
import { ImageItem } from '../types';

interface DropzoneProps {
    onFilesAdded: (images: ImageItem[]) => void;
}

export default function Dropzone({ onFilesAdded }: DropzoneProps) {
    const [isDragActive, setIsDragActive] = useState(false);

    const processFiles = async (files: File[]) => {
        const validFiles = files.filter(f => f.type.startsWith('image/'));

        if (validFiles.length !== files.length) {
            toast.error('Some files were ignored because they are not images.');
        }

        if (validFiles.length === 0) return;

        const newImages: ImageItem[] = await Promise.all(
            validFiles.map(file => {
                return new Promise<ImageItem>((resolve) => {
                    const previewUrl = URL.createObjectURL(file);
                    const img = new Image();
                    img.src = previewUrl;
                    img.onload = () => {
                        resolve({
                            id: crypto.randomUUID(),
                            file,
                            previewUrl,
                            width: img.width,
                            height: img.height
                        });
                    };
                });
            })
        );

        onFilesAdded(newImages);
    };

    const handleDragEnter = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragActive(true);
    };

    const handleDragLeave = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragActive(false);
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragActive(false);

        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            processFiles(Array.from(e.dataTransfer.files));
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            processFiles(Array.from(e.target.files));
        }
        e.target.value = ''; // reset so same file can be selected again
    };

    return (
        <div
            onDragEnter={handleDragEnter}
            onDragOver={handleDragEnter}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`relative w-full rounded-3xl p-10 flex flex-col items-center justify-center min-h-[250px] transition-all duration-300 border-2 border-dashed cursor-pointer overflow-hidden
        ${isDragActive
                    ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 scale-[1.02]'
                    : 'border-slate-300 dark:border-slate-700 hover:border-blue-400 bg-white dark:bg-slate-800/80 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
        >
            <input
                type="file"
                multiple
                accept="image/*"
                onChange={handleChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                title="Click or drag files here"
            />

            <div className="bg-blue-100 dark:bg-slate-700/80 p-5 rounded-full mb-4 text-blue-600 dark:text-blue-400 transition-transform duration-300 group-hover:scale-110">
                <UploadCloud size={40} />
            </div>
            <h3 className="text-xl font-bold mb-2">Drag & Drop your images here</h3>
            <p className="text-slate-500 dark:text-slate-400 font-medium text-center">
                or click to browse files
                <br />
                <span className="text-xs font-normal mt-2 block">Supports JPG, PNG, WEBP and more</span>
            </p>
        </div>
    );
}
