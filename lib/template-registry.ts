import type {TemplateConfiguration} from "./types";
import type {InvitationDesignId} from "./invitation-view";

const base:TemplateConfiguration={fields:[{key:"groomName",label:"Kuyov ismi",type:"text",required:true},{key:"brideName",label:"Kelin ismi",type:"text",required:true},{key:"eventDate",label:"Sana",type:"date",required:true},{key:"eventTime",label:"Vaqt",type:"time",required:true},{key:"venueName",label:"Tadbir manzili",type:"text",required:true},{key:"venueAddress",label:"To‘liq manzil",type:"text"},{key:"mapUrl",label:"Google Maps havolasi",type:"url"},{key:"message",label:"Taklifnoma matni",type:"textarea"}],sections:["hero","event","gallery","rsvp","share"],maxImages:8,features:{gallery:true,music:true,rsvp:true,map:true,countdown:true},colors:["gold","emerald","rose"]};

export const rendererRegistry={classic:"InvitationPage",floral:"InvitationPage",minimal:"InvitationPage"} as const;

export const designBySlug:Record<string,InvitationDesignId>={
  "luxury-gold":"luxury-gold",
  "royal-wedding":"royal-wedding",
  "minimal-white":"minimal-white",
  "floral-romance":"floral-romance",
  "traditional-uzbek":"traditional-uzbek",
  "islamic-elegance":"islamic-elegance",
};

export function templateConfig(value?:TemplateConfiguration){return value??base}
export function trustedRenderer(key?:string){return key&&key in rendererRegistry?key:"classic"}

export function resolveInvitationDesign(slug?:string, rendererKey?:string):InvitationDesignId{
  if(slug && slug in designBySlug) return designBySlug[slug];
  if(rendererKey==="floral") return "floral-romance";
  if(rendererKey==="minimal") return "minimal-white";
  return "classic";
}
