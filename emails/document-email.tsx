import Layout from "./components/Layout";
import Header from "./components/Header";
import Hero from "./components/Hero";
import DownloadButton from "./components/DownloadButton";
import SupportCard from "./components/SupportCard";
import Footer from "./components/Footer";
import { baseUrl } from "./utils/base-url";

type DocumentEmailProps = {
    customerName: string;
    documentTitle: string;
    message: string;
    documentUrl?: string;
};

export default function DocumentEmail({
    customerName,
    documentTitle,
    message,
    documentUrl,
    }: DocumentEmailProps) {
    return (
        <Layout>
        <Header title={documentTitle} />

        <Hero
            customerName={customerName}
            message={message}
        />

        <DownloadButton
            documentUrl={documentUrl}
            buttonText={`Download ${documentTitle}`}
        />

        <SupportCard />

        <Footer />
        </Layout>
    );
}

DocumentEmail.PreviewProps = {
    customerName: "Bass",
    documentTitle: "Rental Application",
    message:
        "Attached is the rental application. Kindly complete and return the attached document for review.",

    documentUrl: `${baseUrl}/static/rental-application.pdf`,
};