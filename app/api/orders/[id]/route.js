import { NextResponse } from "next/server";
import { connectDB } from "../../../../lib/mongodb";
import Order from "../../../../models/Order";

function isAdmin(request) {
  const cookie = request.cookies.get("craftaura_admin")?.value;
  return cookie && cookie === process.env.ADMIN_SESSION_SECRET;
}

// GET /api/orders/:id
export async function GET(request, { params }) {
  await connectDB();
  const order = await Order.findById(params.id);

  if (!order) {
    return NextResponse.json({ error: "Order not found" }, { status: 404 });
  }

  return NextResponse.json({ order });
}

// PUT /api/orders/:id -> update order status (admin only)
export async function PUT(request, { params }) {
  if (!isAdmin(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await connectDB();
  const data = await request.json();

  const order = await Order.findByIdAndUpdate(
    params.id,
    { status: data.status },
    { new: true }
  );

  if (!order) {
    return NextResponse.json({ error: "Order not found" }, { status: 404 });
  }

  return NextResponse.json({ order });
}
