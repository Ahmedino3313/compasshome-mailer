import { FiLoader, FiSend } from "react-icons/fi";

type SubmitButtonProps = {
    loading: boolean;
};

export default function SubmitButton({
    loading,
    }: SubmitButtonProps) {
    return (
        <button
        type="submit"
        disabled={loading}
        className="flex w-full items-center cursor-pointer justify-center gap-2 rounded-xl bg-[#0866FF] py-3 font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
        >
        {loading ? (
            <>
            <FiLoader className="animate-spin" />
            Sending...
            </>
        ) : (
            <>
            <FiSend />
            Send Email
            </>
        )}
        </button>
    );
}