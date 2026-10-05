"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CreditCard } from "lucide-react";

export function PaymentButton({ 
  orderId, 
  token 
}: { 
  orderId: string; 
  token: string;
}) {
  const router = useRouter();
  
  function handlePayment() {
    router.push(`/payment/${orderId}?token=${token}`);
  }

  return (
    <button
      onClick={handlePayment}
      className="btn btn-gold"
      style={{ display: "flex", alignItems: "center", gap: "8px" }}
    >
      <CreditCard size={18} />
      To''lovga o''tish
    </button>
  );
}