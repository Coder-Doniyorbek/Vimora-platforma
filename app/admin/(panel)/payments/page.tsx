import Link from "next/link";
import { AdminPageHeader } from "@/components/admin/page-header";
import { StatusBadge } from "@/components/admin/status-badge";
import { manualPaymentService } from "@/lib/manual-payment-service";
import { formatPrice } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function PaymentsPage() {
  const payments = await manualPaymentService.getAllPayments();

  return (
    <>
      <AdminPageHeader 
        title="To'lovlar" 
        description="Barcha to'lov cheklari va ularning holati"
      />

      <div className="panel">
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Buyurtma</th>
                <th>Mijoz</th>
                <th>Shablon</th>
                <th>Summa</th>
                <th>Holat</th>
                <th>Yuborilgan</th>
                <th>Amallar</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((payment) => (
                <tr key={payment.id}>
                  <td>
                    <Link href={`/admin/orders/${payment.order.id}`}>
                      <strong>{payment.order.orderNumber}</strong>
                    </Link>
                  </td>
                  <td>
                    {payment.order.customer.name}
                    <br />
                    <small>{payment.order.customer.phone}</small>
                  </td>
                  <td>{payment.order.template.name}</td>
                  <td>{formatPrice(Number(payment.amount))}</td>
                  <td>
                    <StatusBadge value={payment.status} />
                  </td>
                  <td>
                    {payment.submittedAt
                      ? new Date(payment.submittedAt).toLocaleDateString("uz-UZ")
                      : "-"}
                  </td>
                  <td>
                    <Link 
                      href={`/admin/payments/${payment.id}`}
                      className="btn btn-sm btn-light"
                    >
                      Ko'rish
                    </Link>
                  </td>
                </tr>
              ))}
              {payments.length === 0 && (
                <tr>
                  <td colSpan={7}>Hozircha to'lovlar yo'q</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}