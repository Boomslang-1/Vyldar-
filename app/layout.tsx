import "./globals.css";
import Link from "next/link";
import { CartProvider, CartButton, Drawer } from "@/components/Cart";

export const metadata = {
  title: "VYLDAR — Be the Wildcard",
  description: "Streetwear & formal for the night.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <nav>
            <Link href="/" className="logo">
              VYLDAR
            </Link>
            <div className="links">
              <Link href="/">Home</Link>
              <Link href="/#shop">Shop</Link>
              <Link href="/#new">New Arrivals</Link>
              <Link href="/#collections">Collections</Link>
              <Link href="/#about">About</Link>
              <CartButton />
            </div>
          </nav>

          <Drawer />
          {children}

          <footer style={{ padding: "5vw", opacity: 0.7, fontSize: 13 }}>
            VYLDAR · hello@vyldar.com · Instagram · TikTok · Shipping &amp; Returns · Privacy · Terms
          </footer>
        </CartProvider>
      </body>
    </html>
  );
}
