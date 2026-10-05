-- Add manual payment fields to Payment table
ALTER TABLE "Payment" ADD COLUMN IF NOT EXISTS "receiptUrl" TEXT;
ALTER TABLE "Payment" ADD COLUMN IF NOT EXISTS "receiptOriginalName" TEXT;
ALTER TABLE "Payment" ADD COLUMN IF NOT EXISTS "receiptMimeType" TEXT;
ALTER TABLE "Payment" ADD COLUMN IF NOT EXISTS "receiptSize" INTEGER;
ALTER TABLE "Payment" ADD COLUMN IF NOT EXISTS "submittedAt" TIMESTAMP(3);
ALTER TABLE "Payment" ADD COLUMN IF NOT EXISTS "reviewedAt" TIMESTAMP(3);
ALTER TABLE "Payment" ADD COLUMN IF NOT EXISTS "reviewedBy" TEXT;
ALTER TABLE "Payment" ADD COLUMN IF NOT EXISTS "rejectionReason" TEXT;
ALTER TABLE "Payment" ADD COLUMN IF NOT EXISTS "telegramMessageId" TEXT;

-- Create audit log for payment actions
CREATE TABLE IF NOT EXISTS "PaymentAudit" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "paymentId" TEXT NOT NULL,
  "action" TEXT NOT NULL,
  "adminId" TEXT,
  "metadata" JSONB,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY ("paymentId") REFERENCES "Payment"("id") ON DELETE CASCADE,
  FOREIGN KEY ("adminId") REFERENCES "User"("id") ON DELETE SET NULL
);

CREATE INDEX IF NOT EXISTS "PaymentAudit_paymentId_idx" ON "PaymentAudit"("paymentId");
CREATE INDEX IF NOT EXISTS "PaymentAudit_createdAt_idx" ON "PaymentAudit"("createdAt");
