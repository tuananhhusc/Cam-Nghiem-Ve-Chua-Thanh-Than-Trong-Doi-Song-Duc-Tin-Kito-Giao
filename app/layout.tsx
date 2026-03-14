import type { Metadata } from "next";
import { Be_Vietnam_Pro, Noto_Serif } from "next/font/google";
import "./globals.css";

const uiSans = Be_Vietnam_Pro({
 subsets: ["latin", "latin-ext", "vietnamese"],
 weight: ["400", "500", "600", "700"],
 variable: "--font-ui",
 display: "swap"
});

const bodySerif = Noto_Serif({
 subsets: ["latin", "latin-ext", "vietnamese"],
 variable: "--font-body",
 display: "swap"
});

export const metadata: Metadata = {
 title: "Cảm nghiệm Chúa Thánh Thần",
 description:
 'Báo cáo nghiên cứu thần học và linh đạo: "Cảm nghiệm Chúa Thánh Thần" trong đời sống đức tin Kitô giáo.'
};

export default function RootLayout({
 children
}: {
 children: React.ReactNode;
}) {
 return (
 <html lang="vi" className="scroll-smooth">
 <body
 className={`${uiSans.variable} ${bodySerif.variable} bg-cream text-slate-900 antialiased`}
 >
 <a href="#main-content" className="skip-link">
 Bỏ qua mục lục và chuyển đến nội dung chính
 </a>
 {children}
 </body>
 </html>
 );
}
