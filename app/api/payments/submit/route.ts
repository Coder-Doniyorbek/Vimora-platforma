import { NextRequest, NextResponse } from "next/server";
import { getOrder, updateOrder } from "@/lib/store";
import { notifyNewPayment } from "@/lib/telegram-bot";
import { z } from "zod";

const submitSchema = z.object({
  orderId: z.string(),
  receiptUrl: z.string().min(1, "URL required"),
  receiptOriginalName: z.string(),
  receiptMimeType: z.string(),
  receiptSize: z.number(),
  paymentMethod: z.string().optional(),
  transactionId: z.string().optional()
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const validated = submitSchema.parse(body);

    // Get order from JSON store
    const order = getOrder(validated.orderId);

    if (!order) {
      return NextResponse.json(
        { error: "Buyurtma topilmadi" },
        { status: 404 }
      );
    }

    // Update order with payment info
    const updated = updateOrder(validated.orderId, (order) => {
      order.paymentStatus = "PAYMENT_REVIEW";
      order.status = "PAYMENT_PENDING";
      order.receipt = {
        url: validated.receiptUrl,
        originalName: validated.receiptOriginalName,
        mimeType: validated.receiptMimeType,
        size: validated.receiptSize,
        submittedAt: new Date().toISOString()
      };
    });

    if (!updated) {
      return NextResponse.json(
        { error: "Buyurtmani yangilashda xatolik" },
        { status: 400 }
      );
    }

    // Send Telegram notification
    try {
      console.log("📢 Initiating Telegram notification...");
      const result = await notifyNewPayment({
        orderNumber: order.id || validated.orderId,
        templateName: order.templateName || "Noma'lum",
        amount: order.price || 0,
        customerName: order.customerName || "Noma'lum",
        customerPhone: order.phone || "Noma'lum",
        receiptUrl: validated.receiptUrl,
        paymentId: validated.orderId,
        paymentMethod: validated.paymentMethod,
        transactionId: validated.transactionId,
        eventType: order.eventType,
        eventDate: order.eventDate,
        eventTime: order.eventTime,
        venueName: order.venueName,
        orderUrl: process.env.NEXT_PUBLIC_APP_URL ? `${process.env.NEXT_PUBLIC_APP_URL.replace(/\/$/, "")}/admin/orders/${order.id}` : undefined
      });
      console.log("📢 Telegram notification result:", result);
    } catch (telegramError) {
      console.error("❌ Failed to send Telegram notification:", telegramError);
      // Don't fail the payment if notification fails
    }

    return NextResponse.json({
      success: true,
      orderId: validated.orderId,
      status: "PAYMENT_REVIEW",
      message: "To'lov cheki yuborildi. Administrator tekshirilmoqda."
    });

  } catch (error: any) {
    console.error("Payment submission error:", error);
    
    return NextResponse.json(
      { error: error.message || "To'lov yuborishda xatolik" },
      { status: 400 }
    );
  }
}