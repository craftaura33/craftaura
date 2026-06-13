"use client";

import Link from "next/link";
import { useCart } from "../app/context/CartContext";

export default function Navbar() {
  const { itemCount } = useCart();

  return (
    <header className="navbar">
      <div className="container">
        <Link href="/" className="logo">
          CraftAura 🧵
        </Link>
        <nav className="links">
          <Link href="/">Shop</Link>
          <Link href="/cart">
            Cart
            <span className="cart-badge">{itemCount}</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
