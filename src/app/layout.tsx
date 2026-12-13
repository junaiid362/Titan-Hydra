import type { Metadata } from "next";
import { CartProvider } from "@/context/CartContext";
import "./globals.css";

export const metadata: Metadata = {
  title: "Labour Bottles — TITAN HYDRA Official Flagship Store",
  description:
    "Official flagship store of TITAN HYDRA by Labour Bottles. Explore 100 precision water bottles across Stanley-Style, Gym & Travel, Kids & School, and Home & Everyday in 5 matte finishes — with a complimentary Hero Tea Cup on every bottle order.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="relative min-h-screen bg-[#0B0B0C] text-[#F5F2EB] antialiased selection:bg-[#D4A853] selection:text-[#0B0B0C]">
        {/* Architectural Showroom Warm Ambient Light Behind Frosted Glass Layers */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
        >
          <div className="absolute -top-44 left-[14%] h-[580px] w-[580px] rounded-full bg-[#D4A853]/[0.12] blur-[160px]" />
          <div className="absolute top-[34%] -right-32 h-[540px] w-[540px] rounded-full bg-[#F5F2EB]/[0.075] blur-[155px]" />
          <div className="absolute bottom-[-130px] left-[22%] h-[520px] w-[520px] rounded-full bg-[#D4A853]/[0.09] blur-[160px]" />
        </div>

        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
