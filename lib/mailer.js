import nodemailer from "nodemailer";

let transporter;

function getTransporter() {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
      },
    });
  }
  return transporter;
}

export async function sendOrderEmail(order) {
  if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) {
    console.warn(
      "Email not sent: GMAIL_USER / GMAIL_APP_PASSWORD not configured."
    );
    return;
  }

  const itemsHtml = order.items
    .map(
      (item) =>
        `<tr>
          <td style="padding:6px 10px;border:1px solid #ddd;">${item.name}</td>
          <td style="padding:6px 10px;border:1px solid #ddd;text-align:center;">${item.qty}</td>
          <td style="padding:6px 10px;border:1px solid #ddd;text-align:right;">Rs. ${item.price}</td>
          <td style="padding:6px 10px;border:1px solid #ddd;text-align:right;">Rs. ${
            item.price * item.qty
          }</td>
        </tr>`
    )
    .join("");

  const html = `
    <div style="font-family:Arial,sans-serif;font-size:14px;color:#333;max-width:600px;">
      <h2 style="color:#7a4a2c;">New Order Received - CraftAura</h2>
      <p><b>Order ID:</b> ${order._id}</p>
      <p><b>Date:</b> ${new Date(order.createdAt).toLocaleString("en-IN")}</p>

      <h3>Customer Details</h3>
      <p>
        <b>Name:</b> ${order.customer.name}<br/>
        <b>Phone:</b> ${order.customer.phone}<br/>
        ${order.customer.email ? `<b>Email:</b> ${order.customer.email}<br/>` : ""}
        <b>Address:</b> ${order.customer.address1}, ${order.customer.address2 || ""}<br/>
        <b>City:</b> ${order.customer.city}<br/>
        <b>State:</b> ${order.customer.state}<br/>
        <b>Pincode:</b> ${order.customer.pincode}
      </p>

      <h3>Order Items</h3>
      <table style="border-collapse:collapse;width:100%;">
        <thead>
          <tr style="background:#f5f0e8;">
            <th style="padding:6px 10px;border:1px solid #ddd;text-align:left;">Product</th>
            <th style="padding:6px 10px;border:1px solid #ddd;">Qty</th>
            <th style="padding:6px 10px;border:1px solid #ddd;">Price</th>
            <th style="padding:6px 10px;border:1px solid #ddd;">Total</th>
          </tr>
        </thead>
        <tbody>
          ${itemsHtml}
        </tbody>
      </table>

      <table style="margin-top:10px;">
        <tr><td style="padding:4px 10px;">Subtotal:</td><td style="padding:4px 10px;">Rs. ${order.subtotal}</td></tr>
        <tr><td style="padding:4px 10px;">Delivery Charge:</td><td style="padding:4px 10px;">Rs. ${order.deliveryCharge}</td></tr>
        <tr><td style="padding:4px 10px;"><b>Total:</b></td><td style="padding:4px 10px;"><b>Rs. ${order.total}</b></td></tr>
      </table>

      <p style="margin-top:20px;color:#888;font-size:12px;">This email was generated automatically by your CraftAura website.</p>
    </div>
  `;

  await getTransporter().sendMail({
    from: `"CraftAura Orders" <${process.env.GMAIL_USER}>`,
    to: process.env.ORDER_NOTIFY_EMAIL || process.env.GMAIL_USER,
    subject: `New Order Received - ${order.customer.name} (Rs. ${order.total})`,
    html,
  });
}
