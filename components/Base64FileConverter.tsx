"use client";

import { FileKey, Copy, Upload, Trash2 } from "lucide-react";
import { useState, useRef } from "react";

export default function Base64FileConverter() {
    const [fileBase64, setFileBase64] = useState<string>("");
    const [fileName, setFileName] = useState<string>("");
    const [fileSize, setFileSize] = useState<string>("");
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setFileName(file.name);
        setFileSize((file.size / 1024).toFixed(2) + " KB");

        const reader = new FileReader();
        reader.onloadend = () => {
            if (typeof reader.result === 'string') {
                setFileBase64(reader.result);
            }
        };
        reader.readAsDataURL(file);
    };

    const clearFile = () => {
        setFileBase64("");
        setFileName("");
        setFileSize("");
        if (fileInputRef.current) fileInputRef.current.value = "";
    };

    return (
        <div className="mx-auto max-w-4xl pt-8">
            <div className="mb-10 text-center sm:text-left animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-500 to-pink-600 drop-shadow-sm mb-3">
                    Base64 file converter
                </h1>
                <p className="text-zinc-500 dark:text-zinc-400 font-medium">
                    Convert any file to a Base64 encoded string
                </p>
            </div>

            <div className="flex flex-col gap-6">
                {!fileBase64 ? (
                    <div
                        onClick={() => fileInputRef.current?.click()}
                        className="w-full flex-col h-48 border-2 border-dashed border-fuchsia-300 dark:border-fuchsia-500/30 hover:border-fuchsia-500 dark:hover:border-fuchsia-400 bg-fuchsia-50/50 dark:bg-fuchsia-500/5 hover:bg-fuchsia-50 dark:hover:bg-fuchsia-500/10 rounded-none flex items-center justify-center cursor-pointer transition-all group"
                    >
                        <input
                            type="file"
                            className="hidden"
                            onChange={handleFileUpload}
                            ref={fileInputRef}
                        />
                        <div className="p-4 bg-white dark:bg-zinc-800 rounded-full shadow-sm group-hover:shadow-md transition-all mb-4 group-hover:-translate-y-1">
                            <Upload className="h-6 w-6 text-fuchsia-500" />
                        </div>
                        <p className="font-semibold text-zinc-700 dark:text-zinc-300">Click to select a file</p>
                        <p className="text-sm text-zinc-500 mt-1">or drag and drop here</p>
                    </div>
                ) : (
                    <div className="flex flex-col gap-4 animate-in fade-in duration-300">
                        <div className="flex items-center justify-between p-4 rounded-none bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm">
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-fuchsia-50 dark:bg-fuchsia-500/10 rounded-none">
                                    <FileKey className="h-6 w-6 text-fuchsia-500" />
                                </div>
                                <div>
                                    <p className="font-semibold text-zinc-900 dark:text-zinc-100">{fileName}</p>
                                    <p className="text-sm text-zinc-500">{fileSize}</p>
                                </div>
                            </div>
                            <button
                                onClick={clearFile}
                                className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-none transition-colors"
                            >
                                <Trash2 className="h-5 w-5" />
                            </button>
                        </div>

                        <div className="flex items-center justify-between mt-2">
                            <span className="font-semibold text-zinc-700 dark:text-zinc-300">
                                Base64 Output
                            </span>
                            <button
                                onClick={() => navigator.clipboard.writeText(fileBase64)}
                                className="flex items-center gap-2 text-sm text-zinc-500 hover:text-fuchsia-600 dark:text-zinc-400 dark:hover:text-fuchsia-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 px-3 py-1.5 rounded-none transition-colors"
                            >
                                <Copy className="h-4 w-4" /> Copy Data URI
                            </button>
                        </div>

                        <div className="w-full h-64 overflow-y-auto rounded-none border-2 border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#151515] p-4 text-xs font-mono break-all text-zinc-800 dark:text-zinc-200">
                            {fileBase64}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
