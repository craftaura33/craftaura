"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function AdminDashboard() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    loadProducts();
  }, []);

  function loadProducts() {
    setLoading(true);
    fetch("/api/products")
      .then((res) => res.json())
      .then((data) => setProducts(data.products || []))
      .finally(() => setLoading(false));
  }

  async function handleDelete(id) {
    if (!confirm("Are you sure you want to delete this product?")) return;
    await fetch(`/api/products/${id}`, { method: "DELETE" });
    loadProducts();
  }

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
  }

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1 className="section-title">Admin - Products</h1>
        <div style={{ display: "flex", gap: "10px" }}>
          <Link href="/admin/orders" className="btn btn-outline">
            View Orders
          </Link>
          <Link href="/admin/products/new" className="btn">
            + Add Product
          </Link>
          <button className="btn btn-outline" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>

      {loading && <p>Loading...</p>}

      {!loading && products.length === 0 && (
        <div className="empty-state">
          No products yet. Click "Add Product" to create your first one.
        </div>
      )}

      {!loading && products.length > 0 && (
        <table className="admin-table">
          <thead>
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Category</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p._id}>
                <td>
                  <img
                    src={p.images?.[0] || "https://via.placeholder.com/50x50?text=N/A"}
                    alt={p.name}
                  />
                </td>
                <td>{p.name}</td>
                <td>Rs. {p.price}</td>
                <td>{p.stock}</td>
                <td>{p.category}</td>
                <td>{p.active ? "Active" : "Hidden"}</td>
                <td>
                  <div style={{ display: "flex", gap: "6px" }}>
                    <Link href={`/admin/products/${p._id}`} className="btn btn-small btn-outline">
                      Edit
                    </Link>
                    <button
                      className="btn btn-small btn-danger"
                      onClick={() => handleDelete(p._id)}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
