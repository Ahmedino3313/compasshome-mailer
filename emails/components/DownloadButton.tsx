import { Section } from "react-email";
import PrimaryButton from "./Button";

type DownloadButtonProps = {
    documentUrl?: string;
    buttonText: string;
};

export default function DownloadButton({
    documentUrl,
    buttonText,
    }: DownloadButtonProps) {
    // If no URL is provided, don't render the button.
    if (!documentUrl) {
        return null;
    }

    return (
        <Section
        style={{
            textAlign: "center",
            paddingBottom: "40px",
        }}
        >
        <PrimaryButton
            href={documentUrl}
            buttonText={buttonText}
        />
        </Section>
    );
}