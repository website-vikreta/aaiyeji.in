import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Our Love, On Repeat — Kiara Malhotra & Rohan Kapoor | 21 February 2027',
  description:
    'A story written in the stars, played on repeat. Join Kiara Malhotra & Rohan Kapoor as they celebrate their wedding on 21 February 2027 in Udaipur.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Caveat:wght@400;500;600&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Plus+Jakarta+Sans:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#F8F1E8] text-[#304D3C] antialiased selection:bg-[#F5DDE2] selection:text-[#783F52]">
        {/* Not metadata.alternates: trailingSlash would append "/" to the canonical */}
        <link rel="canonical" href="https://aaiyeji.in/to-kiara-rohan-wedding" />
        {children}
      </body>
    </html>
  );
}
