import { NextResponse } from "next/server";
import { connectDB } from "../../../lib/mongodb";
import Order from "../../../models/Order";
import { calculateDelivery } from "../../../lib/delivery";
import { sendOrderEmail } from "../../../lib/mailer";

function isAdmin(request) {
  const cookie = request.cookies.get("craftaura_admin")?.value;
  return cookie && cookie === process.env.ADMIN_SESSION_SECRET;
}

// GET /api/orders -> list all orders (admin only)
export async function GET(request) {
  if (!isAdmin(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await connectDB();
  const orders = await Order.find({}).sort({ createdAt: -1 });
  return NextResponse.json({ orders });
}

// POST /api/orders -> place a new order (public - from checkout page)
export async function POST(request) {
  await connectDB();
  const data = await request.json();

  const { items, customer } = data;

  if (!items || !Array.isArray(items) || items.length === 0) {
    return NextResponse.json({ error: "Cart is empty" }, { status: 400 });
  }

  if (
    !customer ||
    !customer.name ||
    !customer.phone ||
    !customer.address1 ||
    !customer.city ||
    !customer.state ||
    !customer.pincode
  ) {
    return NextResponse.json(
      { error: "Please fill in all required delivery details" },
      { status: 400 }
    );
  }

  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const deliveryCharge = calculateDelivery(subtotal, customer.state);
  const total = subtotal + deliveryCharge;

  const order = await Order.create({
    items,
    customer,
    subtotal,
    deliveryCharge,
    total,
    status: "Pending",
  });

  try {
    await sendOrderEmail(order);
  } catch (err) {
    console.error("Failed to send order email:", err);
    // Order is still created even if email fails
  }

  return NextResponse.json({ order }, { status: 201 });
}
