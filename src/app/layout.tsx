import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import I18nProvider from "../components/I18nProvider";
import ChakraProviderWrapper from "../components/ChakraProviderWrapper";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "CityCatalyst Components Test",
  description: "Testing package for CityCatalyst text and module components",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ChakraProviderWrapper>
          <I18nProvider>{children}</I18nProvider>
        </ChakraProviderWrapper>
      </body>
    </html>
  );
}
