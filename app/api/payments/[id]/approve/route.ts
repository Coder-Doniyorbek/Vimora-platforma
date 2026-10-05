import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { manualPaymentService } from "@/lib/manual-payment-service";

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getSession();
    const telegramUserId = req.headers.get("X-Telegram-User-Id");
    
    // Allow either session auth OR Telegram auth
    if (!session && !telegramUserId) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const { id: paymentId } = await params;

    const payment = await manualPaymentService.approvePayment({
      paymentId,
      reviewerId: session?.id || `telegram_${telegramUserId}`,
      reviewerName: session?.name || "Telegram Admin"
    });

    return NextResponse.json({
      success: true,
      payment
    });

  } catch (error: any) {
    console.error("Payment approval error:", error);
    
    return NextResponse.json(
      { error: error.message || "Failed to approve payment" },
      { status: 400 }
    );
  }
}