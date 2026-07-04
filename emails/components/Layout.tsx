import {
  Body,
  Container,
  Head,
  Html,
  Preview,
} from "react-email";
import type { ReactNode } from "react";
import { theme } from "../utils/theme";

type LayoutProps = {
  children: ReactNode;
};

export default function Layout({ children }: LayoutProps) {
  return (
    <Html>
      <Head />

      <Preview>
        Compass Home - Your document is ready
      </Preview>

      <Body style={body}>
        <Container style={container}>
          {children}
        </Container>
      </Body>
    </Html>
  );
}

const body = {
  backgroundColor: theme.colors.background,
  margin: "0",
  padding: "32px 16px",
  fontFamily: theme.fonts.family,
};

const container = {
  backgroundColor: theme.container.background,
  width: theme.container.width,
  maxWidth: "100%",
  margin: "0 auto",
  borderRadius: theme.radius.lg,
  overflow: "hidden" as const,
  boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
};