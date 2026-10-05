export type Template = {
  id: string; slug: string; name: string; category: string; style: string;
  price: number; image: string; description: string; features: string[]; popular?: boolean;
  status?: "ACTIVE" | "INACTIVE"; version?: number; createdAt?: string;
  rendererKey?: "classic"|"floral"|"minimal"; configuration?: TemplateConfiguration;
};
export type TemplateField={key:string;label:string;type:"text"|"textarea"|"date"|"time"|"url"|"boolean";required?:boolean};
export type TemplateConfiguration={fields:TemplateField[];sections:string[];maxImages:number;features:{gallery:boolean;music:boolean;rsvp:boolean;map:boolean;countdown:boolean};colors?:string[]};

export type OrderStatus = "PENDING" | "PAYMENT_PENDING" | "PAID" | "CREATING" | "COMPLETED" | "IN_REVIEW" | "PROCESSING" | "READY" | "DELIVERED" | "CANCELLED" | "REFUNDED";
export type PaymentStatus = "PENDING" | "PAYMENT_REVIEW" | "PAID" | "FAILED" | "REJECTED" | "REFUNDED";

export type VimoraOrder = {
  id: string; secureToken: string; customerName: string; phone: string; telegram?: string;
  templateId: string; templateName: string; eventType: string; groomName?: string; brideName?: string;
  celebrantName?: string; eventDate: string; eventTime: string; venueName: string; venueAddress: string;
  mapUrl?: string; message?: string; settings: Record<string, boolean>; price: number;
  status: OrderStatus; paymentStatus: PaymentStatus; invitationSlug?: string; createdAt: string;
  media?: MediaRecord[]; musicUrl?: string; timeline?: TimelineRecord[];
  draftStep?: number; updatedAt?: string; confirmedAt?: string; templateVersion?: number;
  receipt?: { url: string; originalName: string; mimeType: string; size: number; submittedAt: string };
};

export type MediaRecord = { id:string; orderId?:string; name:string; kind:"IMAGE"|"AUDIO"|"VIDEO"; url:string; mimeType:string; size:number; createdAt:string };
export type TimelineRecord = { status:string; note?:string; createdAt:string };
export type RsvpRecord = { id:string; slug:string; guestName:string; attendance:"YES"|"NO"|"MAYBE"; message?:string; createdAt:string };
export type PaymentRecord = { id:string; transactionId:string; orderId:string; amount:number; provider:"MOCK"|"CLICK"|"PAYME"|"UZUM"|"MANUAL"; status:PaymentStatus; idempotencyKey?:string; createdAt:string; paidAt?:string };
export type NotificationRecord = { id:string; title:string; body:string; recipient:string; read:boolean; createdAt:string };
export type ContactMessage = { id:string; name:string; phone:string; message:string; status:"NEW"|"READ"; createdAt:string };
export type FAQQuestion = {id:string;name:string;phone:string;question:string;status:"NEW"|"READ";createdAt:string};
export type AppSettings = { platformName:string; adminEmail:string; telegramNotifications:boolean; emailNotifications:boolean; supportPhone:string; telegramUsername:string };
export type CustomRequestStatus = "NEW"|"UNDER_REVIEW"|"NEEDS_CLARIFICATION"|"QUOTED"|"ACCEPTED"|"IN_PROGRESS"|"PREVIEW_READY"|"REVISION_REQUESTED"|"APPROVED"|"COMPLETED"|"CANCELLED";
export type CustomDesignRequest = {id:string;name:string;phone:string;telegram?:string;email?:string;groomName?:string;brideName?:string;eventDate?:string;eventTime?:string;venue?:string;eventType:string;style:string;colors?:string;requirements:string;references?:string[];status:CustomRequestStatus;quote?:number;adminNote?:string;createdAt:string;updatedAt:string};
