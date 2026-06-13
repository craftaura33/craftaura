import { NextResponse } from "next/server";
import { connectDB } from "../../../../lib/mongodb";
import Product from "../../../../models/Product";

function isAdmin(request) {
  const cookie = request.cookies.get("craftaura_admin")?.value;
  return cookie && cookie === process.env.ADMIN_SESSION_SECRET;
}

// GET /api/products/:id -> get single product (public)
export async function GET(request, { params }) {
  await connectDB();
  const product = await Product.findById(params.id);

  if (!product) {
    return NextResponse.json({ error: "Product not found" }, { status: 404 });
  }

  return NextResponse.json({ product });
}

// PUT /api/products/:id -> update product (admin only)
export async function PUT(request, { params }) {
  if (!isAdmin(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await connectDB();
  const data = await request.json();

  const product = await Product.findByIdAndUpdate(
    params.id,
    {
      name: data.name,
      description: data.description,
      price: data.price,
      images: data.images,
      stock: data.stock,
      category: data.category,
      active: data.active,
    },
    { new: true }
  );

  if (!product) {
    return NextResponse.json({ error: "Product not found" }, { status: 404 });
  }

  return NextResponse.json({ product });
}

// DELETE /api/products/:id -> delete product (admin only)
export async function DELETE(request, { params }) {
  if (!isAdmin(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await connectDB();
  await Product.findByIdAndDelete(params.id);

  return NextResponse.json({ success: true });
}
