import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata = {
    title: {
        default: "TrackVentory - Inventory Management Solution",
        template: "%s | TrackVentory"
    },
    description: "Enterprise-grade inventory management with AI-powered insights and real-time tracking",
    canonical: "https://inventory-management.gizo.com.ng/",
    openGraph: {
        type: 'website',
        locale: 'en_US',
        url: 'https://inventory-management.gizo.com.ng/',
        title: 'TrackVentory - Inventory Management Solution',
        description: 'Enterprise-grade inventory management with AI-powered insights and real-time tracking',
        siteName: 'TrackVentory',
        images: [
            {
                url: 'https://inventory-management.gizo.com.ng/og-image.jpg',
                width: 1200,
                height: 630,
                alt: 'TrackVentory Dashboard',
            }
        ],
    },
    twitter: {
        card: 'summary_large_image',
        site: '@trackventory',
        creator: '@trackventory',
        title: 'TrackVentory - Inventory Management Solution',
        description: 'Enterprise-grade inventory management with AI-powered insights and real-time tracking',
        images: ['https://inventory-management.gizo.com.ng/og-image.jpg'],
    },
    themeColor: '#4F46E5',
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
        <body
            className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        >
        {children}
        </body>
        </html>
    );
}