"use client";

import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/products")
      .then((res) => res.json())
      .then((data) => setProducts(data.products || []))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <h1 className="section-title">Handmade Keychains & Crafts</h1>
      <p>
        Welcome to CraftAura! Browse our collection of handmade keychains and
        craft items, made with love. Free / discounted delivery on orders
        above Rs. 399.
      </p>

      {loading && <p>Loading products...</p>}

      {!loading && products.length === 0 && (
        <div className="empty-state">
          No products available yet. Please check back soon!
        </div>
      )}

      <div className="product-grid">
        {products.map((p) => (
          <ProductCard key={p._id} product={p} />
        ))}
      </div>
    </div>
  );
}
