import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'A Postcard From Jaipur — Kiara Malhotra & Rohan Kapoor | 21 February 2027',
  description:
    'A royal celebration awaits in Jaipur. Join Kiara Malhotra & Rohan Kapoor on 21 February 2027 for The Royal Love Expedition.',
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
      <body className="bg-[#FFF5ED] text-[#354B3A] antialiased selection:bg-[#F4D9DC] selection:text-[#354B3A]">
        {/* Not metadata.alternates: trailingSlash would append "/" to the canonical */}
        <link rel="canonical" href="https://aaiyeji.in/to-kiara-rohan-jaipur-wedding" />
        {children}
      </body>
    </html>
  );
}
