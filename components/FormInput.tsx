import { InputHTMLAttributes } from "react";
import { FieldError, UseFormRegisterReturn } from "react-hook-form";

type FormInputProps = {
    label: string;
    icon?: React.ReactNode;
    error?: FieldError;
    registration: UseFormRegisterReturn;
    } & InputHTMLAttributes<HTMLInputElement>;

export default function FormInput({
    label,
    icon,
    error,
    registration,
    ...props
    }: FormInputProps) {
    return (
        <div>
        <label className="mb-2 flex items-center gap-2 font-medium text-slate-700">
            {icon}
            {label}
        </label>

        <input
            {...registration}
            {...props}
            className="w-full rounded-lg border border-slate-300 px-4 py-3 transition focus:border-[#0866FF] focus:outline-none"
        />

        {error && (
            <p className="mt-1 text-sm text-red-500">
            {error.message}
            </p>
        )}
        </div>
    );
}