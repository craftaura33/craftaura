"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "../context/CartContext";
import { calculateDelivery, INDIAN_STATES, FREE_DELIVERY_THRESHOLD } from "../../lib/delivery";

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    address1: "",
    address2: "",
    city: "",
    state: "",
    pincode: "",
  });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const deliveryCharge = useMemo(() => {
    if (!form.state) return null;
    return calculateDelivery(subtotal, form.state);
  }, [form.state, subtotal]);

  const total = subtotal + (deliveryCharge ?? 0);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (items.length === 0) {
      setError("Your cart is empty.");
      return;
    }

    if (!form.state) {
      setError("Please select a delivery state.");
      return;
    }

    setSubmitting(true);

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((i) => ({
            productId: i.productId,
            name: i.name,
            price: i.price,
            qty: i.qty,
            image: i.image,
          })),
          customer: form,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Something went wrong. Please try again.");
        setSubmitting(false);
        return;
      }

      clearCart();
      router.push(`/order-success/${data.order._id}`);
    } catch (err) {
      setError("Network error. Please try again.");
      setSubmitting(false);
    }
  }

  if (items.length === 0) {
    return (
      <div className="empty-state">
        <h2>Your cart is empty</h2>
        <p>Add some products before checking out.</p>
      </div>
    );
  }

  return (
    <div>
      <h1 className="section-title">Checkout</h1>

      <div style={{ display: "flex", gap: "30px", flexWrap: "wrap" }}>
        <div className="card" style={{ flex: "2 1 400px" }}>
          <h3>Delivery Details</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>Full Name *</label>
                <input name="name" value={form.name} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Phone Number *</label>
                <input name="phone" value={form.phone} onChange={handleChange} required />
              </div>
            </div>

            <div className="form-group">
              <label>Email (optional)</label>
              <input name="email" type="email" value={form.email} onChange={handleChange} />
            </div>

            <div className="form-group">
              <label>Address Line 1 *</label>
              <input name="address1" value={form.address1} onChange={handleChange} required />
            </div>

            <div className="form-group">
              <label>Address Line 2</label>
              <input name="address2" value={form.address2} onChange={handleChange} />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>City *</label>
                <input name="city" value={form.city} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Pincode *</label>
                <input name="pincode" value={form.pincode} onChange={handleChange} required />
              </div>
            </div>

            <div className="form-group">
              <label>State *</label>
              <select name="state" value={form.state} onChange={handleChange} required>
                <option value="">Select state</option>
                {INDIAN_STATES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            {error && <p className="error-msg">{error}</p>}

            <button className="btn" type="submit" disabled={submitting}>
              {submitting ? "Placing order..." : "Place Order"}
            </button>
          </form>
        </div>

        <div className="card" style={{ flex: "1 1 280px" }}>
          <h3>Order Summary</h3>
          {items.map((item) => (
            <div className="summary-row" key={item.productId}>
              <span>
                {item.name} x {item.qty}
              </span>
              <span>Rs. {item.price * item.qty}</span>
            </div>
          ))}

          <div className="summary-row">
            <span>Subtotal</span>
            <span>Rs. {subtotal}</span>
          </div>
          <div className="summary-row">
            <span>Delivery</span>
            <span>
              {deliveryCharge === null
                ? "Select state"
                : deliveryCharge === 0
                ? "Free"
                : `Rs. ${deliveryCharge}`}
            </span>
          </div>
          <div className="summary-row total">
            <span>Total</span>
            <span>Rs. {total}</span>
          </div>

          {subtotal < FREE_DELIVERY_THRESHOLD && (
            <p style={{ color: "#888", fontSize: "13px", marginTop: "10px" }}>
              Add items worth Rs. {FREE_DELIVERY_THRESHOLD - subtotal} more to
              get a lower delivery charge!
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
