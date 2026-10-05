import { notFound, redirect } from "next/navigation";
import { getOrder } from "@/lib/store";
import { ManualPaymentForm } from "./manual-payment-form";

export const dynamic = "force-dynamic";

export default async function PaymentPage({
  params,
  searchParams
}: {
  params: Promise<{ orderId: string }>;
  searchParams: Promise<{ token?: string }>;
}) {
  const { orderId } = await params;
  const { token } = await searchParams;
  
  const order = getOrder(orderId);

  if (!order || !token || order.secureToken !== token) {
    notFound();
  }

  if (order.paymentStatus === "PAID") {
    redirect(`/order/${order.id}?token=${token}`);
  }

  const hasSubmittedPayment = order.paymentStatus === "PAYMENT_REVIEW";

  return (
    <div style={{ background: "var(--cream)", minHeight: "100vh", paddingTop: "80px", paddingBottom: "60px" }}>
      <div className="container" style={{ maxWidth: "900px" }}>
        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          <span className="eyebrow">TO''LOV</span>
          <h1 className="serif" style={{ fontSize: "clamp(2rem, 5vw, 2.5rem)", margin: "15px 0 10px" }}>
            {order.templateName}
          </h1>
          <p style={{ 
            fontSize: "2.5rem", 
            fontWeight: "bold", 
            color: "var(--gold-dark)",
            margin: "10px 0",
            fontFamily: "Georgia, serif"
          }}>
            {new Intl.NumberFormat("uz-UZ").format(order.price)} so''m
          </p>
          <p style={{ fontSize: "0.9rem", color: "var(--muted)" }}>
            Buyurtma: <strong style={{ color: "var(--ink)" }}>{order.id}</strong>
          </p>
        </div>

        {hasSubmittedPayment ? (
          <div className="card" style={{ textAlign: "center" }}>
            <div style={{ padding: "60px 40px" }}>
              <div style={{ fontSize: "4rem", marginBottom: "20px" }}>⏳</div>
              <h2 className="serif" style={{ fontSize: "1.8rem", marginBottom: "15px", color: "var(--gold-dark)" }}>
                To''lov cheki yuborildi
              </h2>
              <p style={{ color: "var(--muted)", fontSize: "1.05rem", lineHeight: "1.7" }}>
                Administrator to''lovni tekshirmoqda.<br/>
                Tasdiqlangandan so''ng sizga xabar beriladi.
              </p>
            </div>
          </div>
        ) : (
          <ManualPaymentForm 
            orderId={order.id} 
            orderNumber={order.id} 
            amount={order.price} 
          />
        )}
      </div>
    </div>
  );
}