"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function ProductForm({ initialData, productId }) {
  const router = useRouter();
  const isEdit = !!productId;

  const [form, setForm] = useState({
    name: initialData?.name || "",
    description: initialData?.description || "",
    price: initialData?.price ?? "",
    stock: initialData?.stock ?? 0,
    category: initialData?.category || "Keychains",
    active: initialData?.active !== undefined ? initialData.active : true,
    imagesText: (initialData?.images || []).join("\n"),
  });
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!form.name || form.price === "") {
      setError("Name and price are required.");
      return;
    }

    setSaving(true);

    const images = form.imagesText
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);

    const payload = {
      name: form.name,
      description: form.description,
      price: Number(form.price),
      stock: Number(form.stock),
      category: form.category,
      active: form.active,
      images,
    };

    const url = isEdit ? `/api/products/${productId}` : "/api/products";
    const method = isEdit ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    setSaving(false);

    if (!res.ok) {
      const data = await res.json();
      setError(data.error || "Failed to save product");
      return;
    }

    router.push("/admin");
  }

  return (
    <div className="card" style={{ maxWidth: "600px" }}>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Product Name *</label>
          <input name="name" value={form.name} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            rows={4}
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Price (Rs.) *</label>
            <input
              type="number"
              name="price"
              value={form.price}
              onChange={handleChange}
              min="0"
              step="0.01"
              required
            />
          </div>
          <div className="form-group">
            <label>Stock Quantity</label>
            <input
              type="number"
              name="stock"
              value={form.stock}
              onChange={handleChange}
              min="0"
            />
          </div>
        </div>

        <div className="form-group">
          <label>Category</label>
          <input name="category" value={form.category} onChange={handleChange} />
        </div>

        <div className="form-group">
          <label>Image URLs (one per line)</label>
          <textarea
            name="imagesText"
            value={form.imagesText}
            onChange={handleChange}
            rows={4}
            placeholder={"https://example.com/image1.jpg\nhttps://example.com/image2.jpg"}
          />
          <p style={{ fontSize: "12px", color: "#888", marginTop: "4px" }}>
            Upload your photos to a free image host (e.g. imgur.com or
            postimages.org), then paste the direct image links here, one per
            line. The first link is used as the main product image.
          </p>
        </div>

        <div className="form-group">
          <label>
            <input
              type="checkbox"
              name="active"
              checked={form.active}
              onChange={handleChange}
              style={{ width: "auto", marginRight: "8px" }}
            />
            Visible to customers
          </label>
        </div>

        {error && <p className="error-msg">{error}</p>}

        <div style={{ display: "flex", gap: "10px" }}>
          <button className="btn" type="submit" disabled={saving}>
            {saving ? "Saving..." : isEdit ? "Update Product" : "Add Product"}
          </button>
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => router.push("/admin")}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
