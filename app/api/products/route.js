import { NextResponse } from "next/server";
import { connectDB } from "../../../lib/mongodb";
import Product from "../../../models/Product";

function isAdmin(request) {
  const cookie = request.cookies.get("craftaura_admin")?.value;
  return cookie && cookie === process.env.ADMIN_SESSION_SECRET;
}

// GET /api/products -> list all active products (public)
export async function GET(request) {
  await connectDB();

  const { searchParams } = new URL(request.url);
  const admin = isAdmin(request);

  const filter = admin ? {} : { active: true };
  const products = await Product.find(filter).sort({ createdAt: -1 });

  return NextResponse.json({ products });
}

// POST /api/products -> create a new product (admin only)
export async function POST(request) {
  if (!isAdmin(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await connectDB();
  const data = await request.json();

  if (!data.name || data.price === undefined) {
    return NextResponse.json(
      { error: "Name and price are required" },
      { status: 400 }
    );
  }

  const product = await Product.create({
    name: data.name,
    description: data.description || "",
    price: data.price,
    images: data.images || [],
    stock: data.stock ?? 0,
    category: data.category || "Keychains",
    active: data.active !== undefined ? data.active : true,
  });

  return NextResponse.json({ product }, { status: 201 });
}
