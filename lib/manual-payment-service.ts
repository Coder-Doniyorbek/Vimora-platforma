// Manual Payment Service
import { prisma } from "./prisma";
import { getOrder, readDb, writeDb } from "./store";
import type { PaymentRecord, VimoraOrder } from "./types";
import { notifyNewPayment, notifyPaymentApproved, notifyPaymentRejected } from "./telegram-bot";

export interface CreateManualPaymentInput {
  orderId: string;
  amount: number;
  receiptUrl: string;
  receiptOriginalName: string;
  receiptMimeType: string;
  receiptSize: number;
}

export interface ApprovePaymentInput {
  paymentId: string;
  reviewerId: string;
  reviewerName?: string;
}

export interface RejectPaymentInput {
  paymentId: string;
  reviewerId: string;
  reviewerName?: string;
  reason: string;
}

const useLocalStore = process.env.VIMORA_REPOSITORY !== "prisma" || !process.env.DATABASE_URL;

function toLocalPaymentShape(payment: PaymentRecord, order: VimoraOrder) {
  return {
    id: payment.id,
    transactionId: payment.transactionId || null,
    orderId: payment.orderId,
    amount: payment.amount,
    provider: payment.provider,
    status: payment.status,
    receiptUrl: order.receipt?.url || null,
    receiptOriginalName: order.receipt?.originalName || null,
    receiptMimeType: order.receipt?.mimeType || null,
    receiptSize: order.receipt?.size || null,
    submittedAt: order.receipt?.submittedAt ? new Date(order.receipt.submittedAt) : new Date(payment.createdAt),
    reviewedAt: payment.paidAt ? new Date(payment.paidAt) : null,
    reviewedBy: null,
    reviewer: null,
    rejectionReason: null,
    telegramMessageId: null,
    paidAt: payment.paidAt ? new Date(payment.paidAt) : null,
    createdAt: new Date(payment.createdAt),
    updatedAt: new Date(payment.createdAt),
    order: {
      id: order.id,
      orderNumber: order.id,
      customer: {
        id: `${order.id}-customer`,
        name: order.customerName,
        phone: order.phone,
        telegram: order.telegram || null,
        createdAt: order.createdAt,
        updatedAt: order.updatedAt || order.createdAt,
        blockedAt: null,
      },
      template: {
        id: order.templateId,
        name: order.templateName,
        slug: order.templateId,
        previewUrl: "",
        coverUrl: "",
        description: "",
        price: order.price,
        style: order.eventType,
        status: "ACTIVE" as const,
        createdAt: order.createdAt,
      },
    },
    audits: [],
  };
}

export class ManualPaymentService {
  async createPayment(input: CreateManualPaymentInput) {
    if (useLocalStore) {
      const db = readDb();
      const order = db.orders.find((item) => item.id === input.orderId);

      if (!order) {
        throw new Error("ORDER_NOT_FOUND");
      }

      const existing = db.payments.find(
        (payment) => payment.orderId === input.orderId && ["PENDING", "PAYMENT_REVIEW", "PAID"].includes(payment.status)
      );

      if (existing) {
        throw new Error("PAYMENT_ALREADY_EXISTS");
      }

      const payment: PaymentRecord = {
        id: crypto.randomUUID(),
        transactionId: `MAN-${Date.now()}`,
        orderId: input.orderId,
        amount: input.amount,
        provider: "MANUAL",
        status: "PAYMENT_REVIEW",
        createdAt: new Date().toISOString(),
        paidAt: undefined,
      };

      order.paymentStatus = "PAYMENT_REVIEW";
      order.status = "PAYMENT_PENDING";
      order.receipt = {
        url: input.receiptUrl,
        originalName: input.receiptOriginalName,
        mimeType: input.receiptMimeType,
        size: input.receiptSize,
        submittedAt: new Date().toISOString(),
      };
      order.timeline = [
        ...(order.timeline || []),
        {
          status: "PAYMENT_REVIEW",
          note: "To'lov cheki yuborildi, tekshirilmoqda",
          createdAt: new Date().toISOString(),
        },
      ];

      db.payments.unshift(payment);
      writeDb(db);

      await notifyNewPayment({
        orderNumber: order.id,
        templateName: order.templateName,
        amount: input.amount,
        customerName: order.customerName,
        customerPhone: order.phone,
        receiptUrl: input.receiptUrl,
        paymentId: payment.id,
        eventType: order.eventType,
        eventDate: order.eventDate,
        eventTime: order.eventTime,
        venueName: order.venueName,
        orderUrl: process.env.NEXT_PUBLIC_APP_URL ? `${process.env.NEXT_PUBLIC_APP_URL.replace(/\/$/, "")}/admin/orders/${order.id}` : undefined,
      });

      return toLocalPaymentShape(payment, order);
    }

    const order = await prisma.order.findUnique({
      where: { id: input.orderId },
      include: { customer: true, template: true },
    });

    if (!order) {
      throw new Error("ORDER_NOT_FOUND");
    }

    const existingPayment = await prisma.payment.findFirst({
      where: {
        orderId: input.orderId,
        status: { in: ["PENDING", "PAYMENT_REVIEW", "PAID"] },
      },
    });

    if (existingPayment) {
      throw new Error("PAYMENT_ALREADY_EXISTS");
    }

    const payment = await prisma.payment.create({
      data: {
        orderId: input.orderId,
        amount: input.amount,
        provider: "MANUAL",
        status: "PAYMENT_REVIEW",
        receiptUrl: input.receiptUrl,
        receiptOriginalName: input.receiptOriginalName,
        receiptMimeType: input.receiptMimeType,
        receiptSize: input.receiptSize,
        submittedAt: new Date(),
      },
      include: {
        order: {
          include: {
            customer: true,
            template: true,
          },
        },
      },
    });

    await prisma.order.update({
      where: { id: input.orderId },
      data: {
        paymentStatus: "PAYMENT_REVIEW",
        status: "PAYMENT_PENDING",
      },
    });

    await prisma.orderTimeline.create({
      data: {
        orderId: input.orderId,
        status: "PAYMENT_REVIEW",
        note: "To''lov cheki yuborildi, tekshirilmoqda",
      },
    });

    await prisma.paymentAudit.create({
      data: {
        paymentId: payment.id,
        action: "PAYMENT_SUBMITTED",
        metadata: {
          receiptOriginalName: input.receiptOriginalName,
          receiptSize: input.receiptSize,
        },
      },
    });

    const orderMeta = ((payment.order as any)?.eventData ?? {}) as Record<string, any>;
    const telegramMessageId = await notifyNewPayment({
      orderNumber: payment.order.orderNumber,
      templateName: payment.order.template.name,
      amount: Number(payment.amount),
      customerName: payment.order.customer.name,
      customerPhone: payment.order.customer.phone,
      receiptUrl: input.receiptUrl,
      paymentId: payment.id,
      eventType: payment.order.eventType || orderMeta.eventType || orderMeta.event || orderMeta.title,
      eventDate: orderMeta.eventDate || orderMeta.date || "Noma'lum",
      eventTime: orderMeta.eventTime || orderMeta.time || "Noma'lum",
      venueName: orderMeta.venueName || orderMeta.venue || "Noma'lum",
      orderUrl: process.env.NEXT_PUBLIC_APP_URL ? `${process.env.NEXT_PUBLIC_APP_URL.replace(/\/$/, "")}/admin/orders/${payment.order.orderNumber}` : undefined,
    });

    if (telegramMessageId) {
      await prisma.payment.update({
        where: { id: payment.id },
        data: { telegramMessageId: String(telegramMessageId) },
      });
    }

    return payment;
  }

  async approvePayment(input: ApprovePaymentInput) {
    if (useLocalStore) {
      const db = readDb();
      const payment = db.payments.find((item) => item.id === input.paymentId);
      const order = payment ? db.orders.find((item) => item.id === payment.orderId) : null;

      if (!payment || !order) {
        throw new Error("PAYMENT_NOT_FOUND");
      }

      if (payment.status === "PAID") {
        throw new Error("PAYMENT_ALREADY_APPROVED");
      }

      if (payment.status !== "PAYMENT_REVIEW") {
        throw new Error("PAYMENT_NOT_IN_REVIEW");
      }

      payment.status = "PAID";
      payment.paidAt = new Date().toISOString();
      order.paymentStatus = "PAID";
      order.status = "PAID";
      
      const reviewerInfo = input.reviewerName ? ` (${input.reviewerName})` : "";
      const now = new Date().toISOString();
      
      order.timeline = [
        ...(order.timeline || []),
        { 
          status: "PAID", 
          note: `✅ To'lov tasdiqlandi${reviewerInfo}. Vaqt: ${new Date(now).toLocaleString("uz-UZ")}`, 
          createdAt: now 
        },
      ];

      writeDb(db);

      await notifyPaymentApproved({
        orderNumber: order.id,
        templateName: order.templateName,
        amount: Number(payment.amount),
        customerName: order.customerName,
        customerPhone: order.phone,
        paymentId: payment.id,
      });

      return toLocalPaymentShape(payment, order);
    }

    const payment = await prisma.payment.findUnique({
      where: { id: input.paymentId },
      include: { order: { include: { customer: true, template: true } } },
    });

    if (!payment) {
      throw new Error("PAYMENT_NOT_FOUND");
    }

    if (payment.status === "PAID") {
      throw new Error("PAYMENT_ALREADY_APPROVED");
    }

    if (payment.status !== "PAYMENT_REVIEW") {
      throw new Error("PAYMENT_NOT_IN_REVIEW");
    }

    const result = await prisma.$transaction(async (tx) => {
      const updatedPayment = await tx.payment.update({
        where: { id: input.paymentId },
        data: {
          status: "PAID",
          reviewedAt: new Date(),
          reviewedBy: input.reviewerId,
          paidAt: new Date(),
        },
        include: { order: { include: { customer: true, template: true } } },
      });

      await tx.order.update({
        where: { id: payment.orderId },
        data: {
          paymentStatus: "PAID",
          status: "PAID",
        },
      });

      await tx.orderTimeline.create({
        data: {
          orderId: payment.orderId,
          status: "PAID",
          note: `✅ To'lov tasdiqlandi${input.reviewerName ? ` (${input.reviewerName})` : ""}. Buyurtma faollashtirildi.`,
        },
      });

      await tx.paymentAudit.create({
        data: {
          paymentId: input.paymentId,
          action: "PAYMENT_APPROVED",
          adminId: input.reviewerId,
        },
      });

      return updatedPayment;
    });

    await notifyPaymentApproved({
      orderNumber: result.order.orderNumber,
      templateName: result.order.template.name,
      amount: Number(result.amount),
      customerName: result.order.customer.name,
      customerPhone: result.order.customer.phone,
      paymentId: result.id,
    });

    return result;
  }

  async rejectPayment(input: RejectPaymentInput) {
    if (useLocalStore) {
      const db = readDb();
      const payment = db.payments.find((item) => item.id === input.paymentId);
      const order = payment ? db.orders.find((item) => item.id === payment.orderId) : null;

      if (!payment || !order) {
        throw new Error("PAYMENT_NOT_FOUND");
      }

      if (payment.status === "REJECTED") {
        throw new Error("PAYMENT_ALREADY_REJECTED");
      }

      if (payment.status !== "PAYMENT_REVIEW") {
        throw new Error("PAYMENT_NOT_IN_REVIEW");
      }

      payment.status = "REJECTED";
      order.paymentStatus = "FAILED";
      order.status = "PAYMENT_PENDING";
      
      const reviewerInfo = input.reviewerName ? ` (${input.reviewerName})` : "";
      const now = new Date().toISOString();
      
      order.timeline = [
        ...(order.timeline || []),
        { 
          status: "PAYMENT_REJECTED", 
          note: `❌ To'lov rad etildi${reviewerInfo}. Sabab: ${input.reason}. Vaqt: ${new Date(now).toLocaleString("uz-UZ")}`, 
          createdAt: now 
        },
      ];

      writeDb(db);

      await notifyPaymentRejected({
        orderNumber: order.id,
        templateName: order.templateName,
        amount: Number(payment.amount),
        customerName: order.customerName,
        customerPhone: order.phone,
        paymentId: payment.id,
        reason: input.reason,
      });

      return toLocalPaymentShape(payment, order);
    }

    const payment = await prisma.payment.findUnique({
      where: { id: input.paymentId },
      include: { order: { include: { customer: true, template: true } } },
    });

    if (!payment) {
      throw new Error("PAYMENT_NOT_FOUND");
    }

    if (payment.status === "REJECTED") {
      throw new Error("PAYMENT_ALREADY_REJECTED");
    }

    if (payment.status !== "PAYMENT_REVIEW") {
      throw new Error("PAYMENT_NOT_IN_REVIEW");
    }

    const result = await prisma.$transaction(async (tx) => {
      const updatedPayment = await tx.payment.update({
        where: { id: input.paymentId },
        data: {
          status: "REJECTED",
          reviewedAt: new Date(),
          reviewedBy: input.reviewerId,
          rejectionReason: input.reason,
        },
        include: { order: { include: { customer: true, template: true } } },
      });

      await tx.order.update({
        where: { id: payment.orderId },
        data: {
          paymentStatus: "FAILED",
          status: "PAYMENT_PENDING",
        },
      });

      await tx.orderTimeline.create({
        data: {
          orderId: payment.orderId,
          status: "PAYMENT_REJECTED",
          note: `❌ To'lov rad etildi${input.reviewerName ? ` (${input.reviewerName})` : ""}. Sabab: ${input.reason}`,
        },
      });

      await tx.paymentAudit.create({
        data: {
          paymentId: input.paymentId,
          action: "PAYMENT_REJECTED",
          adminId: input.reviewerId,
          metadata: { reason: input.reason },
        },
      });

      return updatedPayment;
    });

    await notifyPaymentRejected({
      orderNumber: result.order.orderNumber,
      templateName: result.order.template.name,
      amount: Number(result.amount),
      customerName: result.order.customer.name,
      customerPhone: result.order.customer.phone,
      paymentId: result.id,
      reason: input.reason,
    });

    return result;
  }

  async getPaymentById(paymentId: string) {
    if (useLocalStore) {
      const db = readDb();
      const payment = db.payments.find((item) => item.id === paymentId);
      if (!payment) {
        return null;
      }
      const order = db.orders.find((item) => item.id === payment.orderId);
      return order ? toLocalPaymentShape(payment, order) : null;
    }

    return await prisma.payment.findUnique({
      where: { id: paymentId },
      include: {
        order: { include: { customer: true, template: true } },
        reviewer: true,
        audits: {
          include: { admin: true },
          orderBy: { createdAt: "desc" },
        },
      },
    });
  }

  async getPaymentsByStatus(status: string) {
    if (useLocalStore) {
      const db = readDb();
      return db.payments
        .filter((payment) => payment.status === status)
        .map((payment) => {
          const order = db.orders.find((item) => item.id === payment.orderId);
          return order ? toLocalPaymentShape(payment, order) : null;
        })
        .filter(Boolean) as any[];
    }

    return await prisma.payment.findMany({
      where: { status: status as any },
      include: { order: { include: { customer: true, template: true } } },
      orderBy: { submittedAt: "desc" },
    });
  }

  async getAllPayments() {
    if (useLocalStore) {
      const db = readDb();
      return db.payments
        .map((payment) => {
          const order = db.orders.find((item) => item.id === payment.orderId);
          return order ? toLocalPaymentShape(payment, order) : null;
        })
        .filter(Boolean) as any[];
    }

    return await prisma.payment.findMany({
      include: {
        order: { include: { customer: true, template: true } },
        reviewer: true,
      },
      orderBy: { createdAt: "desc" },
    });
  }
}

export const manualPaymentService = new ManualPaymentService();
