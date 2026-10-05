"use client";

import { useMemo } from "react";
import type { VimoraOrder } from "@/lib/types";
import { resolveInvitationDesign } from "@/lib/template-registry";
import { demoProfile } from "@/lib/template-demo-profiles";
import { invitationFontClass } from "../fonts";
import "../invitation-designs.css";
import { LuxuryGold } from "./designs/LuxuryGold";
import { RoyalWedding } from "./designs/RoyalWedding";
import { MinimalWhite } from "./designs/MinimalWhite";
import { FloralRomance } from "./designs/FloralRomance";
import { TraditionalUzbek } from "./designs/TraditionalUzbek";
import { IslamicElegance } from "./designs/IslamicElegance";

export function InvitationPage({
  order,
  preview,
  templateSlug,
  templateImage,
}: {
  order: VimoraOrder;
  preview?: boolean;
  templateSlug?: string;
  templateImage?: string;
}) {
  const designId = useMemo(
    () => resolveInvitationDesign(templateSlug || order.invitationSlug, (order as any).rendererKey),
    [templateSlug, order.invitationSlug, (order as any).rendererKey]
  );

  const fontClass = useMemo(() => invitationFontClass(designId), [designId]);

  const profile = useMemo(() => (preview ? demoProfile(templateSlug || order.invitationSlug || "") : undefined), [
    preview,
    templateSlug,
    order.invitationSlug,
  ]);

  const props = useMemo(
    () => ({
      order,
      preview,
      templateImage,
      eyebrow: profile?.eyebrow,
      quote: profile?.quote,
    }),
    [order, preview, templateImage, profile?.eyebrow, profile?.quote]
  );

  const content = useMemo(() => {
    switch (designId) {
      case "luxury-gold":
        return <LuxuryGold {...props} />;
      case "royal-wedding":
        return <RoyalWedding {...props} />;
      case "minimal-white":
        return <MinimalWhite {...props} />;
      case "floral-romance":
        return <FloralRomance {...props} />;
      case "traditional-uzbek":
        return <TraditionalUzbek {...props} />;
      case "islamic-elegance":
        return <IslamicElegance {...props} />;
      default:
        return <LuxuryGold {...props} />;
    }
  }, [designId, props]);

  return <div className={fontClass}>{content}</div>;
}
