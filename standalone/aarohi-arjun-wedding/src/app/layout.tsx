import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Aarohi & Arjun — 11 October 2026 | Royal Heritage Wedding',
  description:
    'Together with their families, Aarohi & Arjun request the pleasure of your company at their royal heritage wedding celebration in Jaipur.',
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
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400;1,500&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Plus+Jakarta+Sans:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#291010] text-[#F5EAD5] antialiased selection:bg-[#C9A45C]/30 selection:text-[#F5EAD5]">
        {/* Not metadata.alternates: trailingSlash would append "/" to the canonical */}
        <link rel="canonical" href="https://aaiyeji.in/to-aarohi-arjun-wedding" />
        {children}
      </body>
    </html>
  );
}
