import { Section, Text } from "react-email";
import { theme } from "../utils/theme";

type HeroProps = {
    customerName: string;
    message?: string;
};

export default function Hero({
    customerName,
    message,
    }: HeroProps) {
    return (
        <Section
            style={{
                padding: "28px 32px 20px",
            }}
            >
            <Text
                style={{
                fontSize: "22px",
                fontWeight: "700",
                color: theme.colors.primary,
                marginBottom: "18px",
                }}
            >
                Hi {customerName},
            </Text>

            <Text
                style={{
                    fontSize: "18px",
                    lineHeight: "32px",
                    color: theme.colors.text,
                    marginBottom: "24px",
                    textAlign: "justify"
                }}
            >
                {(message ?? "").split("\n").map((line, index, array) => (
                    <span key={index}>
                        {line}
                        {index < array.length - 1 && <br />}
                    </span>
                ))}
            </Text>

            <Text
                style={{
                fontSize: "18px",
                color: theme.colors.text,
                marginBottom: "8px",
                }}
            >
                Best regards,
            </Text>

            <Text
                style={{
                fontSize: "20px",
                fontWeight: "700",
                color: theme.colors.primary,
                margin: 0,
                }}
            >
                The Compass Home Team
            </Text>
        </Section>
    );
}