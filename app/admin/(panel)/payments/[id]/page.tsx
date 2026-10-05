import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdminPageHeader } from "@/components/admin/page-header";
import { StatusBadge } from "@/components/admin/status-badge";
import { manualPaymentService } from "@/lib/manual-payment-service";
import { formatPrice } from "@/lib/data";
import { PaymentActions } from "./payment-actions";

export const dynamic = "force-dynamic";

export default async function PaymentDetailsPage({
  params
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const payment = await manualPaymentService.getPaymentById(id);

  if (!payment) {
    notFound();
  }

  return (
    <>
      <AdminPageHeader 
        title={`To'lov #${payment.order.orderNumber}`}
        description="To'lov tafsilotlari va amallar"
      />

      <div className="panel">
        <h3>Buyurtma ma'lumotlari</h3>
        
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginTop: "20px" }}>
          <div>
            <label style={{ fontSize: "0.85rem", color: "var(--muted)" }}>Buyurtma raqami</label>
            <p style={{ margin: "5px 0", fontWeight: "bold" }}>
              <Link href={`/admin/orders/${payment.order.id}`}>
                {payment.order.orderNumber}
              </Link>
            </p>
          </div>

          <div>
            <label style={{ fontSize: "0.85rem", color: "var(--muted)" }}>Mijoz</label>
            <p style={{ margin: "5px 0", fontWeight: "bold" }}>{payment.order.customer.name}</p>
            <small>{payment.order.customer.phone}</small>
          </div>

          <div>
            <label style={{ fontSize: "0.85rem", color: "var(--muted)" }}>Shablon</label>
            <p style={{ margin: "5px 0" }}>{payment.order.template.name}</p>
          </div>

          <div>
            <label style={{ fontSize: "0.85rem", color: "var(--muted)" }}>Summa</label>
            <p style={{ margin: "5px 0", fontWeight: "bold", fontSize: "1.2rem" }}>
              {formatPrice(Number(payment.amount))}
            </p>
          </div>

          <div>
            <label style={{ fontSize: "0.85rem", color: "var(--muted)" }}>Holat</label>
            <div style={{ marginTop: "5px" }}>
              <StatusBadge value={payment.status} />
            </div>
          </div>

          <div>
            <label style={{ fontSize: "0.85rem", color: "var(--muted)" }}>Yuborilgan</label>
            <p style={{ margin: "5px 0" }}>
              {payment.submittedAt
                ? new Date(payment.submittedAt).toLocaleString("uz-UZ")
                : "-"}
            </p>
          </div>
        </div>
      </div>

      {payment.receiptUrl && (
        <div className="panel" style={{ marginTop: "20px" }}>
          <h3>To'lov cheki</h3>
          <div style={{ marginTop: "15px" }}>
            <Image
              src={payment.receiptUrl}
              alt="To'lov cheki"
              width={600}
              height={400}
              style={{ maxWidth: "100%", height: "auto", borderRadius: "8px" }}
            />
            <p style={{ marginTop: "10px", fontSize: "0.85rem", color: "var(--muted)" }}>
              Fayl: {payment.receiptOriginalName} ({Math.round((payment.receiptSize || 0) / 1024)} KB)
            </p>
          </div>
        </div>
      )}

      {payment.status === "PAYMENT_REVIEW" && (
        <PaymentActions paymentId={payment.id} />
      )}

      {payment.status === "REJECTED" && payment.rejectionReason && (
        <div className="panel" style={{ marginTop: "20px", background: "#fff5f5", border: "1px solid #fecaca" }}>
          <h3 style={{ color: "#991b1b" }}>Rad etish sababi</h3>
          <p style={{ marginTop: "10px" }}>{payment.rejectionReason}</p>
        </div>
      )}

      {payment.reviewer && (
        <div className="panel" style={{ marginTop: "20px" }}>
          <h3>Tekshirish ma'lumotlari</h3>
          <div style={{ marginTop: "15px" }}>
            <p>
              <strong>Tekshiruvchi:</strong> {payment.reviewer.name}
            </p>
            <p>
              <strong>Tekshirilgan:</strong>{" "}
              {payment.reviewedAt
                ? new Date(payment.reviewedAt).toLocaleString("uz-UZ")
                : "-"}
            </p>
          </div>
        </div>
      )}

      {payment.audits && payment.audits.length > 0 && (
        <div className="panel" style={{ marginTop: "20px" }}>
          <h3>Tarix</h3>
          <div className="timeline" style={{ marginTop: "15px" }}>
            {payment.audits.map((audit) => (
              <div key={audit.id} style={{ marginBottom: "15px", paddingLeft: "20px", borderLeft: "2px solid var(--line)" }}>
                <strong>{audit.action}</strong>
                {audit.admin && <p style={{ fontSize: "0.85rem" }}>{audit.admin.name}</p>}
                <small style={{ color: "var(--muted)" }}>
                  {new Date(audit.createdAt).toLocaleString("uz-UZ")}
                </small>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}