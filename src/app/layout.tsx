import type { Metadata } from "next";
import Header from "@/components/layouts/Header";
import Footer from "@/components/layouts/Footer";
import "./globals.css";

const appName = process.env.APP_NAME ?? "TechBlogPage";

export const metadata: Metadata = {
    title: {
        default: appName,
        template: `%s | ${appName}`,
    },
    description: "ZackeyLab",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="ja">
            <body className="min-h-dvh flex flex-col bg-primary-bg text-primary">
                <Header />

                <main className="w-full max-w-7xl mx-auto flex-1 p-4">
                    {children}
                </main>

                <Footer />
            </body>
        </html>
    );
}