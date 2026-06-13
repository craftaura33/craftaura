"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useCart } from "../../context/CartContext";

export default function ProductDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    fetch(`/api/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data.product))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (!product) return <p>Product not found.</p>;

  const images =
    product.images && product.images.length > 0
      ? product.images
      : ["https://via.placeholder.com/500x500?text=No+Image"];

  function handleAddToCart() {
    addToCart(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  function handleBuyNow() {
    addToCart(product, qty);
    router.push("/cart");
  }

  return (
    <div className="card" style={{ display: "flex", gap: "30px", flexWrap: "wrap" }}>
      <div style={{ flex: "1 1 300px" }}>
        <img
          src={images[activeImage]}
          alt={product.name}
          style={{ width: "100%", borderRadius: "8px", objectFit: "cover", maxHeight: "400px" }}
        />
        {images.length > 1 && (
          <div style={{ display: "flex", gap: "8px", marginTop: "8px" }}>
            {images.map((img, idx) => (
              <img
                key={idx}
                src={img}
                alt=""
                onClick={() => setActiveImage(idx)}
                style={{
                  width: "60px",
                  height: "60px",
                  objectFit: "cover",
                  borderRadius: "4px",
                  cursor: "pointer",
                  border: idx === activeImage ? "2px solid #7a4a2c" : "1px solid #e2d8c8",
                }}
              />
            ))}
          </div>
        )}
      </div>

      <div style={{ flex: "1 1 300px" }}>
        <h1>{product.name}</h1>
        <div className="price" style={{ fontSize: "22px" }}>
          Rs. {product.price}
        </div>
        <p style={{ whiteSpace: "pre-wrap" }}>{product.description}</p>

        {product.stock <= 0 ? (
          <p className="error-msg">Out of stock</p>
        ) : (
          <>
            <div className="form-group" style={{ maxWidth: "120px" }}>
              <label>Quantity</label>
              <div className="qty-control">
                <button onClick={() => setQty((q) => Math.max(1, q - 1))}>-</button>
                <span>{qty}</span>
                <button onClick={() => setQty((q) => q + 1)}>+</button>
              </div>
            </div>

            <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
              <button className="btn" onClick={handleAddToCart}>
                {added ? "Added!" : "Add to Cart"}
              </button>
              <button className="btn btn-outline" onClick={handleBuyNow}>
                Buy Now
              </button>
            </div>
          </>
        )}

        <p style={{ marginTop: "20px", color: "#888", fontSize: "13px" }}>
          Delivery charges depend on your state and order amount. Orders above
          Rs. 399 get discounted delivery.
        </p>
      </div>
    </div>
  );
}
