import type { Metadata, Viewport } from "next";
import { DATA } from "@/data/resume";
import { StyledJsxRegistry } from "@/lib/styled-jsx-registry";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#0B0B0B",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(DATA.url),
  title: "Vivek Singh — Software Engineer",
  description:
    "Vivek Singh is a full-stack software engineer building reliable backend systems, microservices, and thoughtful products that scale.",
  openGraph: {
    title: "Vivek Singh — Software Engineer",
    description:
      "Full-Stack Engineer building reliable backend systems, microservices, and developer tools that scale.",
    url: DATA.url,
    siteName: "Vivek Singh",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vivek Singh — Software Engineer",
    description:
      "Full-Stack Engineer building reliable backend systems, microservices, and developer tools that scale.",
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var saved = localStorage.getItem('vivek-theme');
                  if (saved === 'light') {
                    document.documentElement.setAttribute('data-theme', 'light');
                  } else {
                    document.documentElement.removeAttribute('data-theme');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body>
        <StyledJsxRegistry>
          <div className="grain" aria-hidden="true" />
          {children}
        </StyledJsxRegistry>
      </body>
    </html>
  );
}
