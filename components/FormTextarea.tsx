import { TextareaHTMLAttributes } from "react";
import { FieldError, UseFormRegisterReturn } from "react-hook-form";

type FormTextareaProps = {
    label: string;
    error?: FieldError;
    registration: UseFormRegisterReturn;
} & TextareaHTMLAttributes<HTMLTextAreaElement>;

export default function FormTextarea({
    label,
    error,
    registration,
    ...props
    }: FormTextareaProps) {
    return (
        <div>
        <label className="mb-2 block font-medium text-slate-700">
            {label}
        </label>

        <textarea
            {...registration}
            {...props}
            className="w-full resize-none rounded-lg border border-slate-300 px-4 py-3 transition focus:border-[#0866FF] focus:outline-none"
        />

        {error && (
            <p className="mt-1 text-sm text-red-500">
            {error.message}
            </p>
        )}
        </div>
    );
}