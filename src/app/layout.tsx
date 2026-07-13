import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Hotel Rajwada Palace | Luxury Hotel & Banquet Hall in Chandrapur",
  description: "Experience royal comfort at Hotel Rajwada Palace, Chandrapur. Offering luxury rooms, elegant wedding banquets, fine dining, and seamless connectivity as the gateway to Tadoba Tiger Reserve. Book your stay today.",
  keywords: [
    "Hotel Rajwada Palace",
    "luxury hotel Chandrapur",
    "best banquet hall Chandrapur",
    "wedding venue Chandrapur",
    "Tadoba national park hotel",
    "Tadoba tourism gateway",
    "luxury rooms Urjanagar",
    "resort near Tadoba gate",
    "Rajwada Palace Chandrapur"
  ],
  authors: [{ name: "Hotel Rajwada Palace" }],
  openGraph: {
    title: "Hotel Rajwada Palace | Luxury Hotel & Banquet Hall in Chandrapur",
    description: "Indulge in royal comfort and exquisite dining. Perfect for corporate events, family vacations, and premium weddings. Near Tadoba Tourism gateway.",
    type: "website",
  },
};

// Hotel JSON-LD Structured Data
const hotelSchema = {
  "@context": "https://schema.org",
  "@type": "Hotel",
  "name": "Hotel Rajwada Palace",
  "image": "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1200",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Near Major Gate, Beside Sargam Petrol Pump, Durgapur Road, Tadoba Road, Tukum, Urjanagar",
    "addressLocality": "Chandrapur",
    "addressRegion": "Maharashtra",
    "postalCode": "442401",
    "addressCountry": "IN"
  },
  "telephone": "+91 99210 19664",
  "starRating": {
    "@type": "Rating",
    "ratingValue": "4.2",
    "bestRating": "5"
  },
  "priceRange": "$$$",
  "checkinTime": "12:00:00",
  "checkoutTime": "12:00:00",
  "description": "Premium luxury hotel and banquet services in the heart of Chandrapur, serving as the gateway to Tadoba Tiger Tourism."
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorantGaramond.variable} ${inter.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(hotelSchema) }}
        />
      </head>
      <body className="min-h-full bg-primary text-text-white font-sans overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
