import { Button, Img } from "react-email";
import { baseUrl } from "../utils/base-url";
import { theme } from "../utils/theme";

type PrimaryButtonProps = {
    href: string;
    buttonText: string;
};

export default function PrimaryButton({
    href,
    buttonText,
    }: PrimaryButtonProps) {
    return (
        <Button
        href={href}
            style={{
                    backgroundColor: theme.colors.primary,
                    color: theme.colors.white,
                    textDecoration: "none",
                    borderRadius: "8px",
                    padding: "14px 24px",
                    display: "inline-block",
                    }}
        >
        <table
            role="presentation"
            cellPadding={0}
            cellSpacing={0}
            border={0}
        >
            <tbody>
            <tr>
                <td style={{ paddingRight: "10px" }}>
                <Img
                    src={`${baseUrl}/static/download.png`}
                    alt="Download"
                    width="18"
                    height="18"
                />
                </td>

                <td
                style={{
                    color: theme.colors.white,
                    fontSize: "16px",
                    fontWeight: "600",
                    whiteSpace: "nowrap",
                }}
                >
                {buttonText}
                </td>
            </tr>
            </tbody>
        </table>
        </Button>
    );
}