import { Telegraf } from "telegraf";
import { createReadStream, existsSync } from "fs";
import { readFile, writeFile } from "fs/promises";
import path from "path";

declare global {
  var __vimoraTelegramBotStarted: boolean | undefined;
}

const getAdminChatId = () => {
  return process.env.TELEGRAM_ADMIN_CHAT_ID?.trim();
};

const bot = process.env.TELEGRAM_BOT_TOKEN
  ? new Telegraf(process.env.TELEGRAM_BOT_TOKEN)
  : null;

/* =========================================================
   HELPERS
========================================================= */

function escapeHtml(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function hasValue(value?: string | null): boolean {
  return Boolean(value && value.trim());
}

function formatAmount(amount: number): string {
  return `${new Intl.NumberFormat("uz-UZ").format(amount || 0)} so'm`;
}

function formatDateTime(date = new Date()): string {
  return new Intl.DateTimeFormat("uz-UZ", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(date);
}

/**
 * Telegram inline keyboard uchun URL xavfsizligini tekshiradi.
 *
 * localhost / 127.0.0.1 / 0.0.0.0 Telegram tomonidan
 * tugma URL'i sifatida qabul qilinmaydi.
 */
function isTelegramSafeUrl(value?: string | null): boolean {
  if (!value) return false;

  try {
    const parsed = new URL(value);

    if (!["http:", "https:"].includes(parsed.protocol)) {
      return false;
    }

    const hostname = parsed.hostname.toLowerCase();

    if (
      hostname === "localhost" ||
      hostname === "127.0.0.1" ||
      hostname === "0.0.0.0" ||
      hostname.endsWith(".local")
    ) {
      return false;
    }

    return true;
  } catch {
    return false;
  }
}

/**
 * Production/public APP URL.
 *
 * localhost bo'lsa null qaytaradi.
 */
function getPublicAppUrl(): string | null {
  const raw = process.env.NEXT_PUBLIC_APP_URL?.trim();

  if (!raw) {
    return null;
  }

  try {
    const parsed = new URL(raw);

    const hostname = parsed.hostname.toLowerCase();

    if (
      hostname === "localhost" ||
      hostname === "127.0.0.1" ||
      hostname === "0.0.0.0" ||
      hostname.endsWith(".local")
    ) {
      return null;
    }

    return parsed.toString().replace(/\/$/, "");
  } catch {
    return null;
  }
}

/**
 * WhatsApp link
 */
function getWhatsAppUrl(
  phone?: string
): string | null {
  if (!phone) {
    return null;
  }

  const digits = phone.replace(/\D/g, "");

  if (!digits) {
    return null;
  }

  const text = encodeURIComponent(
    "Assalomu alaykum. Vimora buyurtmangiz bo'yicha bog'lanyapmiz."
  );

  return `https://wa.me/${digits}?text=${text}`;
}

/**
 * Receipt URL -> local file path
 */
function getReceiptFilePath(
  receiptUrl: string
): string | null {
  try {
    if (receiptUrl.startsWith("/")) {
      const cleanPath = receiptUrl
        .split("?")[0]
        .split("#")[0];

      return path.join(
        process.cwd(),
        "public",
        cleanPath.replace(/^\/+/, "")
      );
    }

    const parsed = new URL(receiptUrl);

    return path.join(
      process.cwd(),
      "public",
      parsed.pathname.replace(/^\/+/, "")
    );
  } catch {
    return null;
  }
}

/**
 * File extension
 */
function getFileExtension(
  filePath: string
): string {
  return path.extname(filePath).toLowerCase();
}

/* =========================================================
   TELEGRAM BOT START
========================================================= */

const startTelegramBot = () => {
  if (!bot || !process.env.TELEGRAM_BOT_TOKEN) {
    return;
  }

  if (globalThis.__vimoraTelegramBotStarted) {
    return;
  }

  globalThis.__vimoraTelegramBotStarted = true;

  /* -------------------------------------------------------
     /start
  ------------------------------------------------------- */

  bot.start(async (ctx) => {
    const chatId = String(ctx.chat.id);

    await persistAdminChatId(chatId);

    await ctx.reply(
      [
        "🤖 <b>VIMORA PAYMENT BOT</b>",
        "",
        "━━━━━━━━━━━━━━━━━━",
        "",
        "✅ Bot muvaffaqiyatli ishga tushdi.",
        "",
        `🔐 <b>Admin Chat ID:</b> <code>${escapeHtml(chatId)}</code>`,
        "",
        "📢 Yangi to'lovlar shu chatga yuboriladi.",
        "",
        "━━━━━━━━━━━━━━━━━━",
        "💎 <b>VIMORA</b>",
      ].join("\n"),
      {
        parse_mode: "HTML",
      }
    );
  });

  /* -------------------------------------------------------
     /admin
  ------------------------------------------------------- */

  bot.command("admin", async (ctx) => {
    const chatId = String(ctx.chat.id);

    await persistAdminChatId(chatId);

    await ctx.reply(
      [
        "🔐 <b>ADMIN CHAT ID</b>",
        "",
        `ID: <code>${escapeHtml(chatId)}</code>`,
        "",
        "✅ Admin chat ID saqlandi.",
      ].join("\n"),
      {
        parse_mode: "HTML",
      }
    );
  });

  /* -------------------------------------------------------
     CALLBACK QUERY
  ------------------------------------------------------- */

  bot.on("callback_query", async (ctx) => {
    if (!("data" in ctx.callbackQuery)) {
      return;
    }

    const callbackData = ctx.callbackQuery.data;
    const adminChatId = getAdminChatId();

    /* Faqat admin ishlata oladi */
    if (
      !adminChatId ||
      String(ctx.chat?.id) !== adminChatId
    ) {
      await ctx.answerCbQuery(
        "⛔ Sizda bu amalni bajarish huquqi yo'q.",
        {
          show_alert: true,
        }
      );

      return;
    }

    /* =====================================================
       APPROVE
    ===================================================== */

    if (callbackData.startsWith("approve_")) {
      const paymentId =
        callbackData.replace("approve_", "");

      try {
        const appUrl = getPublicAppUrl();

        if (!appUrl) {
          await ctx.answerCbQuery(
            "❌ NEXT_PUBLIC_APP_URL production URL emas.",
            {
              show_alert: true,
            }
          );

          return;
        }

        const response = await fetch(
          `${appUrl}/api/payments/${encodeURIComponent(
            paymentId
          )}/approve`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "X-Telegram-User-Id": String(
                ctx.from?.id ?? ""
              ),
            },
          }
        );

        if (response.ok) {
          await ctx.answerCbQuery(
            "✅ To'lov tasdiqlandi"
          );

          try {
            await ctx.editMessageReplyMarkup({
              inline_keyboard: [],
            });
          } catch {
            // Markup o'zgarmasa ham approval muvaffaqiyatli.
          }

          try {
            await ctx.reply(
              [
                "✅ <b>TO'LOV TASDIQLANDI</b>",
                "━━━━━━━━━━━━━━━━━━",
                "",
                `💳 <b>Payment ID:</b> <code>${escapeHtml(
                  paymentId
                )}</code>`,
                "",
                "🟢 <b>STATUS:</b> PAID",
                "",
                "🎉 Buyurtma faollashtirildi.",
                "",
                "💎 <b>VIMORA PAYMENT SYSTEM</b>",
              ].join("\n"),
              {
                parse_mode: "HTML",
              }
            );
          } catch {
            // Reply xatosi asosiy approvalga ta'sir qilmaydi.
          }
        } else {
          const errorText = await response
            .text()
            .catch(() => "");

          console.error(
            "❌ Approval API error:",
            response.status,
            errorText
          );

          await ctx.answerCbQuery(
            "❌ To'lovni tasdiqlashda xatolik.",
            {
              show_alert: true,
            }
          );
        }
      } catch (error) {
        console.error(
          "❌ Approval error:",
          error
        );

        await ctx.answerCbQuery(
          "❌ Server bilan bog'lanib bo'lmadi.",
          {
            show_alert: true,
          }
        );
      }

      return;
    }

    /* =====================================================
       REJECT
    ===================================================== */

    if (callbackData.startsWith("reject_")) {
      const paymentId =
        callbackData.replace("reject_", "");

      try {
        const appUrl = getPublicAppUrl();

        if (!appUrl) {
          await ctx.answerCbQuery(
            "❌ NEXT_PUBLIC_APP_URL production URL emas.",
            {
              show_alert: true,
            }
          );

          return;
        }

        const response = await fetch(
          `${appUrl}/api/payments/${encodeURIComponent(
            paymentId
          )}/reject`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "X-Telegram-User-Id": String(
                ctx.from?.id ?? ""
              ),
            },
            body: JSON.stringify({
              reason:
                "Telegram orqali rad etildi",
            }),
          }
        );

        if (response.ok) {
          await ctx.answerCbQuery(
            "❌ To'lov rad etildi"
          );

          try {
            await ctx.editMessageReplyMarkup({
              inline_keyboard: [],
            });
          } catch {
            // Markup o'zgarmasa ham rejection muvaffaqiyatli.
          }

          try {
            await ctx.reply(
              [
                "❌ <b>TO'LOV RAD ETILDI</b>",
                "━━━━━━━━━━━━━━━━━━",
                "",
                `💳 <b>Payment ID:</b> <code>${escapeHtml(
                  paymentId
                )}</code>`,
                "",
                "🔴 <b>STATUS:</b> REJECTED",
                "",
                "To'lov rad etildi.",
                "",
                "💎 <b>VIMORA PAYMENT SYSTEM</b>",
              ].join("\n"),
              {
                parse_mode: "HTML",
              }
            );
          } catch {
            // Reply xatosi asosiy rejectionga ta'sir qilmaydi.
          }
        } else {
          const errorText = await response
            .text()
            .catch(() => "");

          console.error(
            "❌ Rejection API error:",
            response.status,
            errorText
          );

          await ctx.answerCbQuery(
            "❌ To'lovni rad etishda xatolik.",
            {
              show_alert: true,
            }
          );
        }
      } catch (error) {
        console.error(
          "❌ Rejection error:",
          error
        );

        await ctx.answerCbQuery(
          "❌ Server bilan bog'lanib bo'lmadi.",
          {
            show_alert: true,
          }
        );
      }

      return;
    }
  });

  /* -------------------------------------------------------
     ERROR HANDLER
  ------------------------------------------------------- */

  bot.catch((error) => {
    console.error(
      "❌ Telegram bot error:",
      error
    );
  });

  /* -------------------------------------------------------
     LAUNCH
  ------------------------------------------------------- */

  bot
    .launch()
    .then(() => {
      console.log(
        "✅ Telegram bot started successfully"
      );
    })
    .catch((error) => {
      globalThis.__vimoraTelegramBotStarted =
        false;

      console.error(
        "❌ Telegram bot failed to start:",
        error
      );
    });
};

/* =========================================================
   PERSIST ADMIN CHAT ID
========================================================= */

async function persistAdminChatId(
  chatId: string
) {
  const envPath = path.join(
    process.cwd(),
    ".env.local"
  );

  const normalizedChatId =
    String(chatId).trim();

  if (
    !normalizedChatId ||
    process.env.TELEGRAM_ADMIN_CHAT_ID ===
      normalizedChatId
  ) {
    return;
  }

  try {
    let envContent = "";

    if (existsSync(envPath)) {
      envContent = await readFile(
        envPath,
        "utf8"
      );
    }

    const lines = envContent
      .split(/\r?\n/)
      .filter(Boolean)
      .filter(
        (line) =>
          !line.startsWith(
            "TELEGRAM_ADMIN_CHAT_ID="
          )
      );

    lines.push(
      `TELEGRAM_ADMIN_CHAT_ID="${normalizedChatId}"`
    );

    await writeFile(
      envPath,
      `${lines.join("\n")}\n`,
      "utf8"
    );

    process.env.TELEGRAM_ADMIN_CHAT_ID =
      normalizedChatId;

    console.log(
      "✅ Telegram admin chat ID saved to .env.local"
    );
  } catch (error) {
    console.error(
      "⚠️ Could not persist Telegram admin chat ID:",
      error
    );
  }
}

/* =========================================================
   PAYMENT DATA
========================================================= */

export interface PaymentNotificationData {
  orderNumber: string;

  templateName: string;

  amount: number;

  customerName: string;

  customerPhone: string;

  receiptUrl?: string;

  paymentId: string;

  paymentMethod?: string;

  transactionId?: string;

  eventType?: string;

  eventDate?: string;

  eventTime?: string;

  venueName?: string;

  email?: string;

  orderUrl?: string;

  customerNote?: string;
}

/* =========================================================
   NEW PAYMENT NOTIFICATION
========================================================= */

export async function notifyNewPayment(
  data: PaymentNotificationData
) {
  const adminChatId = getAdminChatId();

  console.log(
    "🔔 Telegram notification attempt:",
    {
      botExists: !!bot,
      tokenExists:
        !!process.env.TELEGRAM_BOT_TOKEN,
      chatIdExists: !!adminChatId,
      chatId: adminChatId,
      paymentId: data.paymentId,
      orderNumber: data.orderNumber,
    }
  );

  if (!bot || !adminChatId) {
    console.warn(
      "❌ Telegram bot not configured",
      {
        botExists: !!bot,
        chatIdExists: !!adminChatId,
      }
    );

    return null;
  }

  startTelegramBot();

  /* =======================================================
     URLS
  ======================================================= */

  const appUrl = getPublicAppUrl();

  const whatsappUrl = getWhatsAppUrl(
    data.customerPhone
  );

  /**
   * MUHIM:
   *
   * data.orderUrl localhost bo'lsa uni ishlatmaymiz.
   */
  const generatedOrderUrl = appUrl
    ? `${appUrl}/admin/orders/${encodeURIComponent(
        data.orderNumber
      )}`
    : null;

  const orderUrl = isTelegramSafeUrl(
    data.orderUrl
  )
    ? data.orderUrl!
    : isTelegramSafeUrl(generatedOrderUrl)
      ? generatedOrderUrl
      : null;

  /* =======================================================
     ORDER DATA
  ======================================================= */

  const eventDate = hasValue(data.eventDate)
    ? data.eventDate!
    : "Ko'rsatilmagan";

  const eventTime = hasValue(data.eventTime)
    ? data.eventTime!
    : "Ko'rsatilmagan";

  const venueName = hasValue(data.venueName)
    ? data.venueName!
    : "Ko'rsatilmagan";

  const paymentMethod =
    hasValue(data.paymentMethod)
      ? data.paymentMethod!
      : "Manual to'lov";

  const receiptExists = Boolean(
    data.receiptUrl
  );

  const now = new Date();

  /* =======================================================
     KEYBOARD
  ======================================================= */

  const keyboard: Array<
    Array<
      | {
          text: string;
          callback_data: string;
        }
      | {
          text: string;
          url: string;
        }
    >
  > = [
    [
      {
        text: "✅ TASDIQLASH",
        callback_data: `approve_${data.paymentId}`,
      },
      {
        text: "❌ RAD ETISH",
        callback_data: `reject_${data.paymentId}`,
      },
    ],
  ];

  /**
   * Chekni ko'rish
   *
   * Faqat production/public URL mavjud bo'lsa.
   */
  if (receiptExists && appUrl) {
    const receiptPath =
      data.receiptUrl!.startsWith("/")
        ? data.receiptUrl!
        : `/${data.receiptUrl}`;

    const receiptPreviewUrl =
      `${appUrl}${receiptPath}`;

    if (
      isTelegramSafeUrl(
        receiptPreviewUrl
      )
    ) {
      keyboard.push([
        {
          text: "🧾 CHEKNI KO'RISH",
          url: receiptPreviewUrl,
        },
      ]);
    }
  }

  /**
   * WhatsApp
   */
  if (
    isTelegramSafeUrl(whatsappUrl)
  ) {
    keyboard.push([
      {
        text: "💬 MIJOZ BILAN BOG'LANISH",
        url: whatsappUrl!,
      },
    ]);
  }

  /**
   * Buyurtma
   *
   * localhost bo'lsa bu tugma chiqmaydi.
   */
  if (
    isTelegramSafeUrl(orderUrl)
  ) {
    keyboard.push([
      {
        text: "👁 BUYURTMANI KO'RISH",
        url: orderUrl!,
      },
    ]);
  }

  const replyMarkup = {
    inline_keyboard: keyboard,
  };

  /* =======================================================
     MESSAGE
  ======================================================= */

  const message = [
    "🆕 <b>YANGI TO'LOV</b>",
    "━━━━━━━━━━━━━━━━━━",
    "",
    "📦 <b>BUYURTMA</b>",
    `<code>${escapeHtml(
      data.orderNumber
    )}</code>`,
    "",
    `🎨 <b>Dizayn:</b> ${escapeHtml(
      data.templateName
    )}`,
    `🎉 <b>Tadbir:</b> ${escapeHtml(
      data.eventType ||
        "Ko'rsatilmagan"
    )}`,
    `📅 <b>Tadbir sanasi:</b> ${escapeHtml(
      eventDate
    )}`,
    `⏰ <b>Vaqt:</b> ${escapeHtml(
      eventTime
    )}`,
    `📍 <b>Joy:</b> ${escapeHtml(
      venueName
    )}`,
    "",
    "━━━━━━━━━━━━━━━━━━",
    "💳 <b>TO'LOV MA'LUMOTLARI</b>",
    "",
    `💰 <b>Summa:</b> ${escapeHtml(
      formatAmount(data.amount)
    )}`,
    `💳 <b>Usul:</b> ${escapeHtml(
      paymentMethod
    )}`,
    data.transactionId
      ? `🔢 <b>Tranzaksiya ID:</b> <code>${escapeHtml(
          data.transactionId
        )}</code>`
      : "🔢 <b>Tranzaksiya ID:</b> —",
    `🧾 <b>Chek:</b> ${
      receiptExists
        ? "✅ Yuklangan"
        : "❌ Mavjud emas"
    }`,
    "",
    "━━━━━━━━━━━━━━━━━━",
    "👤 <b>MIJOZ MA'LUMOTLARI</b>",
    "",
    `👤 <b>Ism:</b> ${escapeHtml(
      data.customerName ||
        "Noma'lum"
    )}`,
    `📞 <b>Telefon:</b> ${escapeHtml(
      data.customerPhone ||
        "Noma'lum"
    )}`,
    `📧 <b>Email:</b> ${escapeHtml(
      data.email || "—"
    )}`,
    "",
    "━━━━━━━━━━━━━━━━━━",
    "⏱️ <b>BUYURTMA VAQTI</b>",
    "",
    `📅 ${escapeHtml(
      formatDateTime(now)
    )}`,
    "",
    data.customerNote
      ? [
          "━━━━━━━━━━━━━━━━━━",
          "📝 <b>MIJOZ IZOHI</b>",
          "",
          escapeHtml(
            data.customerNote
          ),
          "",
        ].join("\n")
      : "",
    "━━━━━━━━━━━━━━━━━━",
    "🟡 <b>PAYMENT REVIEW</b>",
    "",
    "⏳ To'lov admin tasdig'ini kutmoqda.",
    "",
    "🔐 <b>VIMORA PAYMENT SYSTEM</b>",
  ]
    .filter(Boolean)
    .join("\n");

  /* =======================================================
     SEND RECEIPT
  ======================================================= */

  try {
    if (data.receiptUrl) {
      const filePath =
        getReceiptFilePath(
          data.receiptUrl
        );

      console.log(
        "🧾 Receipt:",
        data.receiptUrl
      );

      console.log(
        "📁 Receipt file path:",
        filePath
      );

      if (
        filePath &&
        existsSync(filePath)
      ) {
        const extension =
          getFileExtension(
            filePath
          );

        const imageExtensions = [
          ".jpg",
          ".jpeg",
          ".png",
          ".webp",
        ];

        /* -------------------------------------------------
           IMAGE RECEIPT
        ------------------------------------------------- */

        if (
          imageExtensions.includes(
            extension
          )
        ) {
          console.log(
            "📷 Sending receipt image..."
          );

          const photoStream =
            createReadStream(
              filePath
            );

          const sentMessage =
            await bot.telegram.sendPhoto(
              adminChatId,
              {
                source: photoStream,
              },
              {
                caption:
                  message.length <=
                  1024
                    ? message
                    : message.slice(
                        0,
                        1000
                      ),
                parse_mode: "HTML",
                reply_markup:
                  replyMarkup,
              }
            );

          console.log(
            "✅ Receipt image sent successfully:",
            sentMessage.message_id
          );

          return sentMessage.message_id;
        }

        /* -------------------------------------------------
           PDF / DOCUMENT RECEIPT
        ------------------------------------------------- */

        console.log(
          "📄 Sending receipt document..."
        );

        const documentStream =
          createReadStream(
            filePath
          );

        const sentMessage =
          await bot.telegram.sendDocument(
            adminChatId,
            {
              source:
                documentStream,
            },
            {
              caption:
                message.length <=
                1024
                  ? message
                  : message.slice(
                      0,
                      1000
                    ),
              parse_mode: "HTML",
              reply_markup:
                replyMarkup,
            }
          );

        console.log(
          "✅ Receipt document sent successfully:",
          sentMessage.message_id
        );

        return sentMessage.message_id;
      }

      console.warn(
        "⚠️ Receipt URL exists, but file was not found:",
        filePath
      );
    }

    /* =====================================================
       TEXT ONLY
    ===================================================== */

    console.log(
      "📤 Sending Telegram text notification..."
    );

    const sentMessage =
      await bot.telegram.sendMessage(
        adminChatId,
        message,
        {
          parse_mode: "HTML",
          reply_markup:
            replyMarkup,
          link_preview_options: {
            is_disabled: true,
          },
        }
      );

    console.log(
      "✅ Telegram notification sent:",
      sentMessage.message_id
    );

    return sentMessage.message_id;
  } catch (error) {
    console.error(
      "❌ Telegram notification error:",
      {
        error:
          error instanceof Error
            ? error.message
            : String(error),

        stack:
          error instanceof Error
            ? error.stack
            : undefined,

        orderNumber:
          data.orderNumber,

        paymentId:
          data.paymentId,
      }
    );

    return null;
  }
}

/* =========================================================
   PAYMENT APPROVED
========================================================= */

export async function notifyPaymentApproved(
  data: PaymentNotificationData
) {
  const adminChatId =
    getAdminChatId();

  if (!bot || !adminChatId) {
    return;
  }

  const message = [
    "✅ <b>TO'LOV TASDIQLANDI</b>",
    "━━━━━━━━━━━━━━━━━━",
    "",
    `📦 <b>Buyurtma:</b> <code>${escapeHtml(
      data.orderNumber
    )}</code>`,
    `🎨 <b>Dizayn:</b> ${escapeHtml(
      data.templateName
    )}`,
    `💰 <b>Summa:</b> ${escapeHtml(
      formatAmount(data.amount)
    )}`,
    "",
    "🟢 <b>STATUS:</b> PAID",
    "",
    "🎉 Buyurtma muvaffaqiyatli faollashtirildi.",
    "",
    "💎 <b>VIMORA PAYMENT SYSTEM</b>",
  ].join("\n");

  try {
    await bot.telegram.sendMessage(
      adminChatId,
      message,
      {
        parse_mode: "HTML",
      }
    );
  } catch (error) {
    console.error(
      "❌ Telegram approved notification error:",
      error
    );
  }
}

/* =========================================================
   PAYMENT REJECTED
========================================================= */

export async function notifyPaymentRejected(
  data: PaymentNotificationData & {
    reason?: string;
  }
) {
  const adminChatId =
    getAdminChatId();

  if (!bot || !adminChatId) {
    return;
  }

  const message = [
    "❌ <b>TO'LOV RAD ETILDI</b>",
    "━━━━━━━━━━━━━━━━━━",
    "",
    `📦 <b>Buyurtma:</b> <code>${escapeHtml(
      data.orderNumber
    )}</code>`,
    `🎨 <b>Dizayn:</b> ${escapeHtml(
      data.templateName
    )}`,
    `💰 <b>Summa:</b> ${escapeHtml(
      formatAmount(data.amount)
    )}`,
    "",
    `📝 <b>Sabab:</b> ${escapeHtml(
      data.reason ||
        "Ko'rsatilmagan"
    )}`,
    "",
    "🔴 <b>STATUS:</b> REJECTED",
    "",
    "💎 <b>VIMORA PAYMENT SYSTEM</b>",
  ].join("\n");

  try {
    await bot.telegram.sendMessage(
      adminChatId,
      message,
      {
        parse_mode: "HTML",
      }
    );
  } catch (error) {
    console.error(
      "❌ Telegram rejected notification error:",
      error
    );
  }
}

/* =========================================================
   PUBLIC SETUP
========================================================= */

export function setupTelegramBot() {
  if (!bot) {
    return;
  }

  startTelegramBot();
}

/* =========================================================
   AUTO START
========================================================= */

if (bot) {
  startTelegramBot();
}

/* =========================================================
   EXPORT
========================================================= */

export { bot };