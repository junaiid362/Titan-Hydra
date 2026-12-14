import type { Metadata, Viewport } from "next";
import { CartProvider } from "@/context/CartContext";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: "#08080A",
};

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
      <body className="relative min-h-screen w-full overflow-x-clip bg-[#08080A] text-white antialiased selection:bg-[#E62429] selection:text-white">
        {/* Cinematic Architectural Showroom Light Behind Smoked Frosted Glass */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
        >
          <div className="absolute -top-40 left-0 h-[360px] w-[360px] rounded-full bg-[#E62429]/[0.14] blur-[120px] sm:left-[10%] sm:h-[580px] sm:w-[580px] sm:blur-[165px]" />
          <div className="absolute top-[30%] right-0 h-[340px] w-[340px] rounded-full bg-white/[0.08] blur-[120px] sm:-right-32 sm:h-[560px] sm:w-[560px] sm:blur-[160px]" />
          <div className="absolute bottom-[-100px] left-[15%] h-[340px] w-[340px] rounded-full bg-[#E62429]/[0.1] blur-[130px] sm:h-[520px] sm:w-[520px] sm:blur-[165px]" />
        </div>

        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
