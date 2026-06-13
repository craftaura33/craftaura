"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";

const STATUSES = ["Pending", "Confirmed", "Shipped", "Delivered", "Cancelled"];

export default function AdminOrderDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch(`/api/orders/${id}`)
      .then((res) => res.json())
      .then((data) => setOrder(data.order))
      .finally(() => setLoading(false));
  }, [id]);

  async function handleStatusChange(e) {
    const newStatus = e.target.value;
    setSaving(true);
    const res = await fetch(`/api/orders/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: newStatus }),
    });
    const data = await res.json();
    if (res.ok) setOrder(data.order);
    setSaving(false);
  }

  if (loading) return <p>Loading...</p>;
  if (!order) return <p>Order not found.</p>;

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1 className="section-title">Order Details</h1>
        <Link href="/admin/orders" className="btn btn-outline">
          Back to Orders
        </Link>
      </div>

      <div className="card">
        <p>
          <b>Order ID:</b> {order._id}
        </p>
        <p>
          <b>Date:</b> {new Date(order.createdAt).toLocaleString("en-IN")}
        </p>
        <p>
          <b>Status:</b>{" "}
          <select value={order.status} onChange={handleStatusChange} disabled={saving} style={{ width: "auto" }}>
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </p>
      </div>

      <div className="card">
        <h3>Customer & Delivery</h3>
        <p>
          <b>Name:</b> {order.customer.name}<br />
          <b>Phone:</b> {order.customer.phone}<br />
          {order.customer.email && (
            <>
              <b>Email:</b> {order.customer.email}<br />
            </>
          )}
          <b>Address:</b> {order.customer.address1}
          {order.customer.address2 ? `, ${order.customer.address2}` : ""}<br />
          <b>City:</b> {order.customer.city}<br />
          <b>State:</b> {order.customer.state}<br />
          <b>Pincode:</b> {order.customer.pincode}
        </p>
      </div>

      <div className="card">
        <h3>Items</h3>
        <table className="admin-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Qty</th>
              <th>Price</th>
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            {order.items.map((item, idx) => (
              <tr key={idx}>
                <td>{item.name}</td>
                <td>{item.qty}</td>
                <td>Rs. {item.price}</td>
                <td>Rs. {item.price * item.qty}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="summary-row" style={{ marginTop: "10px" }}>
          <span>Subtotal</span>
          <span>Rs. {order.subtotal}</span>
        </div>
        <div className="summary-row">
          <span>Delivery Charge</span>
          <span>Rs. {order.deliveryCharge}</span>
        </div>
        <div className="summary-row total">
          <span>Total</span>
          <span>Rs. {order.total}</span>
        </div>
      </div>
    </div>
  );
}
