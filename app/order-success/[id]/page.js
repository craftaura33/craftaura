"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";

export default function OrderSuccessPage() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    fetch(`/api/orders/${id}`)
      .then((res) => res.json())
      .then((data) => setOrder(data.order));
  }, [id]);

  return (
    <div className="card" style={{ textAlign: "center", padding: "40px" }}>
      <h1 style={{ color: "#2e7d32" }}>✅ Order Placed Successfully!</h1>
      <p>Thank you for shopping with CraftAura.</p>
      {order && (
        <>
          <p>
            <b>Order ID:</b> {order._id}
          </p>
          <p>
            <b>Total Amount:</b> Rs. {order.total}
          </p>
        </>
      )}
      <p style={{ color: "#888" }}>
        We've received your order and will contact you shortly to confirm
        delivery details.
      </p>
      <Link href="/" className="btn" style={{ marginTop: "10px" }}>
        Continue Shopping
      </Link>
    </div>
  );
}
