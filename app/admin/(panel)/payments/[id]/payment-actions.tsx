"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export function PaymentActions({ paymentId }: { paymentId: string }) {
  const router = useRouter();
  const [isApproving, setIsApproving] = useState(false);
  const [isRejecting, setIsRejecting] = useState(false);
  const [showRejectForm, setShowRejectForm] = useState(false);
  const [rejectionReason, setRejectionReason] = useState("");

  async function handleApprove() {
    if (!confirm("To'lovni tasdiqlaysizmi?")) return;

    setIsApproving(true);
    try {
      const response = await fetch(`/api/payments/${paymentId}/approve`, {
        method: "POST",
      });

      if (!response.ok) {
        throw new Error("Failed to approve payment");
      }

      toast.success("To'lov tasdiqlandi");
      router.refresh();
    } catch (error) {
      console.error(error);
      toast.error("Xatolik yuz berdi");
    } finally {
      setIsApproving(false);
    }
  }

  async function handleReject() {
    if (!rejectionReason.trim()) {
      toast.error("Rad etish sababini kiriting");
      return;
    }

    setIsRejecting(true);
    try {
      const response = await fetch(`/api/payments/${paymentId}/reject`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ reason: rejectionReason }),
      });

      if (!response.ok) {
        throw new Error("Failed to reject payment");
      }

      toast.success("To'lov rad etildi");
      router.refresh();
    } catch (error) {
      console.error(error);
      toast.error("Xatolik yuz berdi");
    } finally {
      setIsRejecting(false);
    }
  }

  return (
    <div className="panel" style={{ marginTop: "20px" }}>
      <h3>Amallar</h3>
      
      {!showRejectForm ? (
        <div style={{ display: "flex", gap: "10px", marginTop: "15px" }}>
          <button
            onClick={handleApprove}
            disabled={isApproving}
            className="btn btn-gold"
          >
            {isApproving ? "Yuklanmoqda..." : "✅ Tasdiqlash"}
          </button>
          <button
            onClick={() => setShowRejectForm(true)}
            className="btn"
            style={{ background: "#dc2626", borderColor: "#dc2626" }}
          >
            ❌ Rad etish
          </button>
        </div>
      ) : (
        <div style={{ marginTop: "15px" }}>
          <label style={{ display: "block", marginBottom: "8px", fontWeight: "bold" }}>
            Rad etish sababi
          </label>
          <select
            value={rejectionReason}
            onChange={(e) => setRejectionReason(e.target.value)}
            style={{ 
              width: "100%", 
              padding: "10px", 
              border: "1px solid var(--line)", 
              borderRadius: "8px",
              marginBottom: "10px"
            }}
          >
            <option value="">Sababni tanlang</option>
            <option value="Noto'g'ri summa">Noto'g'ri summa</option>
            <option value="Noto'g'ri karta">Noto'g'ri karta</option>
            <option value="Chek noaniq">Chek noaniq</option>
            <option value="To'lov topilmadi">To'lov topilmadi</option>
            <option value="Boshqa sabab">Boshqa sabab</option>
          </select>
          
          <div style={{ display: "flex", gap: "10px" }}>
            <button
              onClick={handleReject}
              disabled={isRejecting}
              className="btn"
              style={{ background: "#dc2626", borderColor: "#dc2626" }}
            >
              {isRejecting ? "Yuklanmoqda..." : "Rad etish"}
            </button>
            <button
              onClick={() => {
                setShowRejectForm(false);
                setRejectionReason("");
              }}
              className="btn btn-light"
            >
              Bekor qilish
            </button>
          </div>
        </div>
      )}
    </div>
  );
}