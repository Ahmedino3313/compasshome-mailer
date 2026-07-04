import { render } from "@react-email/render";
import DocumentEmail from "@/emails/document-email";

type EmailProps = {
    customerName: string;
    documentTitle: string;
    message: string;
    documentUrl?: string;
};

export async function renderEmail(props: EmailProps) {
    return await render(DocumentEmail(props));
}