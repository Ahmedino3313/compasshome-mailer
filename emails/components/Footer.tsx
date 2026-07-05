import { Img, Link, Section, Text } from "react-email";
import { baseUrl } from "../utils/base-url";
import { config } from "../utils/config";
import { theme } from "../utils/theme";

export default function Footer() {
    return (
        <Section
        style={{
            borderTop: `1px solid ${theme.colors.border}`,
            padding: "24px 32px",
            textAlign: "center",
            backgroundColor: theme.colors.white,
        }}
        >
        {/* Address Icon */}
        <Img
            src={`${baseUrl}/static/map.png`}
            width="24"
            height="24"
            alt="Location"
            style={{
            margin: "0 auto 12px",
            display: "block",
            }}
        />

        {/* Address */}
        <Text
            style={{
            margin: "0 0 24px",
            fontSize: "15px",
            lineHeight: "24px",
            color: theme.colors.text,
            textAlign: "center",
            }}
        >
            90 5th Ave, New York, NY 10011
        </Text>

        {/* Social Icons */}
        <Link href={config.social.facebook} style={iconLink}>
            <Img
            src={`${baseUrl}/static/facebook.png`}
            width="24"
            height="24"
            alt="Facebook"
            />
        </Link>

        <Link href={config.social.instagram} style={iconLink}>
            <Img
            src={`${baseUrl}/static/instagram.png`}
            width="24"
            height="24"
            alt="Instagram"
            />
        </Link>

        <Link href={config.social.linkedin} style={iconLink}>
            <Img
            src={`${baseUrl}/static/linkedin.png`}
            width="24"
            height="24"
            alt="LinkedIn"
            />
        </Link>

        <Link href={config.social.x} style={iconLink}>
            <Img
            src={`${baseUrl}/static/x.png`}
            width="24"
            height="24"
            alt="X"
            />
        </Link>

        {/* Website */}
        <Text
            style={{
            margin: "24px 0 10px",
            }}
        >
            <Link
            href={config.website}
            style={{
                color: theme.colors.primary,
                textDecoration: "none",
                fontWeight: "500",
                fontSize: "12px",
            }}
            >
            {config.website.replace("https://", "")}
            </Link>
        </Text>

        {/* Copyright */}
        <Text
            style={{
            fontSize: "13px",
            color: theme.colors.textLight,
            margin: 0,
            }}
        >
            &copy; {new Date().getFullYear()} {config.companyName}. All rights reserved.
        </Text>
        </Section>
    );
}

const iconLink = {
    display: "inline-block",
    margin: "0 8px",
};