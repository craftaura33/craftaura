"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/orders")
      .then((res) => res.json())
      .then((data) => setOrders(data.orders || []))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1 className="section-title">Orders</h1>
        <Link href="/admin" className="btn btn-outline">
          Back to Products
        </Link>
      </div>

      {loading && <p>Loading...</p>}

      {!loading && orders.length === 0 && (
        <div className="empty-state">No orders yet.</div>
      )}

      {!loading && orders.length > 0 && (
        <table className="admin-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Customer</th>
              <th>Phone</th>
              <th>City / State</th>
              <th>Total</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o._id}>
                <td>{new Date(o.createdAt).toLocaleString("en-IN")}</td>
                <td>{o.customer.name}</td>
                <td>{o.customer.phone}</td>
                <td>
                  {o.customer.city}, {o.customer.state}
                </td>
                <td>Rs. {o.total}</td>
                <td>
                  <span className={`status-badge status-${o.status}`}>{o.status}</span>
                </td>
                <td>
                  <Link href={`/admin/orders/${o._id}`} className="btn btn-small btn-outline">
                    View
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
