"use client";

import { FiFileText, FiTrash2, FiUploadCloud } from "react-icons/fi";

type FileUploaderProps = {
    file: File | null;
    onChange: (file: File | null) => void;
};

export default function FileUploader({
    file,
    onChange,
    }: FileUploaderProps) {
    return (
        <div>
        <label className="mb-2 block font-medium text-slate-700">
            Upload PDF
        </label>

        {!file ? (
            <label
            htmlFor="pdf"
            className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 p-8 transition hover:border-[#0866FF] hover:bg-blue-50"
            >
            <FiUploadCloud
                size={42}
                className="mb-3 text-[#0866FF]"
            />

            <p className="font-semibold text-slate-700">
                Click to upload a PDF
            </p>

            <p className="mt-1 text-sm text-slate-500">
                PDF documents only
            </p>

            <input
                id="pdf"
                type="file"
                accept="application/pdf"
                hidden
                onChange={(e) => {
                    const selected = e.target.files?.[0];

                    if (!selected) return;

                    if (selected.type !== "application/pdf") {
                        alert("Please upload a PDF document.");
                        return;
                    }

                    onChange(selected);
                }}
            />
            </label>
        ) : (
            <div className="flex items-center justify-between rounded-xl border border-green-200 bg-green-50 p-4">
            <div className="flex items-center gap-3">
                <FiFileText
                size={28}
                className="text-[#0866FF]"
                />

                <div>
                <p className="font-medium text-slate-800">
                    {file.name}
                </p>

                <p className="text-sm text-slate-500">
                    {(file.size / 1024 / 1024).toFixed(2)} MB
                </p>
                </div>
            </div>

            <button
                type="button"
                onClick={() => onChange(null)}
                className="rounded-lg p-2 text-red-500 transition hover:bg-red-100"
            >
                <FiTrash2 size={20} />
            </button>
            </div>
        )}
        </div>
    );
}