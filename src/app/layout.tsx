
import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign in to X",
  description: "Login page clone",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
      
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, maximum-scale=1"
        />

        <meta name="theme-color" content="#000000" />

     
        <meta name="format-detection" content="telephone=no" />
      </head>

      <body>
        <div className="app-wrapper">{children}</div>
      </body>
    </html>
  );
}