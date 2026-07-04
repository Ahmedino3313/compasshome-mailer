import { Img, Link, Section, Text } from "react-email";
import { baseUrl } from "../utils/base-url";
import { config } from "../utils/config";
import { theme } from "../utils/theme";

export default function SupportCard() {
    return (
        <Section
        style={{
            backgroundColor: theme.colors.white,
            borderTop: `1px solid ${theme.colors.border}`,
            borderBottom: `1px solid ${theme.colors.border}`,
            padding: "24px 32px",
        }}
        >
        <table
            role="presentation"
            cellPadding={0}
            cellSpacing={0}
            width="100%"
        >
            <tbody>
            <tr>
                <td
                width="70"
                valign="top"
                style={{
                    paddingRight: theme.spacing.md,
                }}
                >
                <Img
                    src={`${baseUrl}/static/mail.png`}
                    width="40"
                    height="24"
                    alt="Mail"
                />
                </td>

                <td valign="top">
                <Text
                    style={{
                    fontSize: theme.fonts.heading,
                    fontWeight: "700",
                    color: theme.colors.primary,
                    margin: `0 0 ${theme.spacing.sm} 0`,
                    }}
                >
                    Need assistance?
                </Text>

                <Text
                    style={{
                    fontSize: theme.fonts.body,
                    color: theme.colors.text,
                    margin: `0 0 ${theme.spacing.sm} 0`,
                    lineHeight: "30px",
                    }}
                >
                    Simply reply to this email and our team will be happy to help.
                </Text>

                <Link
                    href={`mailto:${config.email}`}
                    style={{
                    color: theme.colors.accent,
                    fontSize: theme.fonts.body,
                    fontWeight: "600",
                    textDecoration: "none",
                    }}
                >
                    {config.email}
                </Link>
                </td>
            </tr>
            </tbody>
        </table>
        </Section>
    );
}