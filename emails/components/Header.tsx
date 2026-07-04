import { Img, Section, Text } from "react-email";
import { baseUrl } from "../utils/base-url";
import { theme } from "../utils/theme";

type HeaderProps = {
    title: string;
    };

    export default function Header({ title }: HeaderProps) {
    return (
        <>
        {/* Logo */}
        <Section
            style={{
            textAlign: "center",
            padding: "28px 32px 18px",
            }}
        >
            <Img
            src={`${baseUrl}/static/logo.png`}
            alt="Compass Home"
            width="170"
            style={{
                margin: "0 auto",
            }}
            />
        </Section>

        {/* Title Banner */}
        <Section
            style={{
            backgroundColor: theme.colors.primary,
            textAlign: "center",
            padding: "18px 24px",
            }}
        >
            <Text
            style={{
                color: theme.colors.white,
                fontSize: "28px",
                fontWeight: "700",
                margin: 0,
                textTransform: "uppercase",
                letterSpacing: "1px",
            }}
            >
            {title}
            </Text>
        </Section>
        </>
    );
}