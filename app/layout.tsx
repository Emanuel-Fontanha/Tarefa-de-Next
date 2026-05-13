import type { Metadata } from "next";
import "./globals.css";
import Header from "../components/header/Header";


export const metadata: Metadata = {
    title: "Adote um lobinho",
};


export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (

        <html lang="pt-BR">
            <body>

                <Header />
                {children}

            </body>
        </html>

    );
}
