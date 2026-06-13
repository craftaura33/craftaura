"use client";

import Link from "next/link";
import { useCart } from "../context/CartContext";

export default function CartPage() {
  const { items, updateQty, removeFromCart, subtotal } = useCart();

  if (items.length === 0) {
    return (
      <div className="empty-state">
        <h2>Your cart is empty</h2>
        <p>Browse our products and add something you love!</p>
        <Link href="/" className="btn">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h1 className="section-title">Your Cart</h1>

      <div className="card">
        {items.map((item) => (
          <div className="cart-row" key={item.productId}>
            <img
              src={item.image || "https://via.placeholder.com/70x70?text=No+Image"}
              alt={item.name}
            />
            <div className="info">
              <div>{item.name}</div>
              <div className="price">Rs. {item.price}</div>
            </div>
            <div className="qty-control">
              <button onClick={() => updateQty(item.productId, item.qty - 1)}>-</button>
              <span>{item.qty}</span>
              <button onClick={() => updateQty(item.productId, item.qty + 1)}>+</button>
            </div>
            <div style={{ width: "80px", textAlign: "right" }}>
              Rs. {item.price * item.qty}
            </div>
            <button
              className="btn btn-danger btn-small"
              onClick={() => removeFromCart(item.productId)}
            >
              Remove
            </button>
          </div>
        ))}

        <div className="summary-row total">
          <span>Subtotal</span>
          <span>Rs. {subtotal}</span>
        </div>
        <p style={{ color: "#888", fontSize: "13px" }}>
          Delivery charges will be calculated at checkout based on your
          delivery state and order amount.
        </p>

        <div style={{ marginTop: "16px", display: "flex", gap: "10px" }}>
          <Link href="/" className="btn btn-outline">
            Continue Shopping
          </Link>
          <Link href="/checkout" className="btn">
            Proceed to Checkout
          </Link>
        </div>
      </div>
    </div>
  );
}
