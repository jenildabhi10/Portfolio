import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jenil Dabhi | Data Scientist",
  description: "MS Computer Science graduate (CSUSB, Dec 2026). Data scientist and ML engineer: forecasting, ML pipelines and LLM systems. Open to full-time roles.",
  keywords: ["Data Scientist", "Machine Learning", "Python", "NLP", "Generative AI", "Freelance", "Jenil Dabhi", "CSUSB"],
  authors: [{ name: "Jenil Dabhi" }],
  openGraph: {
    title: "Jenil Dabhi | Data Scientist",
    description: "MS CS graduate, CSUSB. Forecasting, ML pipelines and LLM systems. Open to full-time roles.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="noise" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
