import "./globals.css";
import { CartProvider } from "./context/CartContext";
import Navbar from "../components/Navbar";

export const metadata = {
  title: "CraftAura - Handmade Keychains & Crafts",
  description: "Beautiful handmade keychains and crafts, made with love.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <Navbar />
          <main className="container">{children}</main>
          <footer>
            CraftAura — Handmade with ❤️ in India | Contact: craftaura33@gmail.com
          </footer>
        </CartProvider>
      </body>
    </html>
  );
}
