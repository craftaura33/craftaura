import Link from "next/link";

export default function ProductCard({ product }) {
  return (
    <div className="product-card">
      <Link href={`/product/${product._id}`}>
        <img
          src={product.images?.[0] || "https://via.placeholder.com/300x300?text=No+Image"}
          alt={product.name}
        />
      </Link>
      <div className="body">
        <h3>{product.name}</h3>
        <div className="price">Rs. {product.price}</div>
        <Link href={`/product/${product._id}`} className="btn btn-small">
          View Product
        </Link>
      </div>
    </div>
  );
}
