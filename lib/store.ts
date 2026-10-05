import fs from "fs";
import path from "path";
import { demoOrders, templates as seedTemplates } from "./data";
import type { AppSettings, ContactMessage, MediaRecord, VimoraOrder, NotificationRecord, PaymentRecord, RsvpRecord, Template, CustomDesignRequest, FAQQuestion } from "./types";

export type Database = {
  orders:VimoraOrder[]; templates:Template[]; rsvps:RsvpRecord[]; payments:PaymentRecord[];
  media:MediaRecord[]; notifications:NotificationRecord[]; messages:ContactMessage[]; faqQuestions:FAQQuestion[]; customRequests:CustomDesignRequest[]; settings:AppSettings;
};

const dataDir=path.join(process.cwd(),".data");
const dataFile=path.join(dataDir,"vimora.json");
const defaults:Database={orders:structuredClone(demoOrders),templates:structuredClone(seedTemplates).map(t=>({...t,status:"ACTIVE",version:1,createdAt:new Date().toISOString()})),rsvps:[],payments:[],media:[],notifications:[],messages:[],faqQuestions:[],customRequests:[],settings:{platformName:"VIMORA",adminEmail:"admin@vimora.uz",telegramNotifications:true,emailNotifications:true,supportPhone:"+998 90 123 45 67",telegramUsername:"@vimora_uz"}};

function ensure(){if(!fs.existsSync(dataDir))fs.mkdirSync(dataDir,{recursive:true});if(!fs.existsSync(dataFile))fs.writeFileSync(dataFile,JSON.stringify(defaults,null,2),"utf8")}
export function readDb():Database{ensure();try{return JSON.parse(fs.readFileSync(dataFile,"utf8")) as Database}catch{return structuredClone(defaults)}}
export function writeDb(db:Database){ensure();const temp=dataFile+".tmp";fs.writeFileSync(temp,JSON.stringify(db,null,2),"utf8");fs.renameSync(temp,dataFile)}
export function getOrders(){return readDb().orders}
export function getOrder(id:string){return readDb().orders.find(o=>o.id===id)}
export function createOrder(order:VimoraOrder){const db=readDb();db.orders.unshift(order);db.notifications.unshift({id:crypto.randomUUID(),title:"Yangi buyurtma",body:`${order.id} — ${order.customerName}`,recipient:"ADMIN",read:false,createdAt:new Date().toISOString()});writeDb(db);return order}
export function updateOrder(id:string,update:(order:VimoraOrder,db:Database)=>void){const db=readDb();const order=db.orders.find(o=>o.id===id);if(!order)return null;update(order,db);writeDb(db);return order}
export function getTemplates(activeOnly=false){return readDb().templates.filter(t=>!activeOnly||t.status!=="INACTIVE")}
export function getTemplateBySlug(slug:string){return readDb().templates.find(t=>t.slug===slug)}
export function addTemplate(template:Template){const db=readDb();db.templates.unshift(template);writeDb(db);return template}
export function updateTemplate(id:string,values:Partial<Template>){const db=readDb();const item=db.templates.find(t=>t.id===id);if(!item)return null;Object.assign(item,values,{version:(item.version||1)+1});writeDb(db);return item}
export function deleteTemplate(id:string){const db=readDb();const used=db.orders.some(o=>o.templateId===id);const item=db.templates.find(t=>t.id===id);if(!item)return false;if(used)item.status="INACTIVE";else db.templates=db.templates.filter(t=>t.id!==id);writeDb(db);return true}
export function addRsvp(item:RsvpRecord){const db=readDb();db.rsvps.unshift(item);writeDb(db);return item}
export function getRsvps(slug?:string){return readDb().rsvps.filter(r=>!slug||r.slug===slug)}
export function addMedia(item:MediaRecord){const db=readDb();db.media.unshift(item);if(item.orderId){const order=db.orders.find(o=>o.id===item.orderId);if(order){order.media=[...(order.media||[]),item];if(item.kind==="AUDIO")order.musicUrl=item.url}}writeDb(db);return item}
export function deleteMedia(id:string){const db=readDb();const item=db.media.find(m=>m.id===id);if(!item)return null;db.media=db.media.filter(m=>m.id!==id);for(const order of db.orders)order.media=order.media?.filter(m=>m.id!==id);writeDb(db);return item}
export function addMessage(item:ContactMessage){const db=readDb();db.messages.unshift(item);db.notifications.unshift({id:crypto.randomUUID(),title:"Yangi aloqa xabari",body:`${item.name}: ${item.phone}`,recipient:"ADMIN",read:false,createdAt:new Date().toISOString()});writeDb(db);return item}
export function getMessages(){return readDb().messages}
export function markMessageRead(id:string){const db=readDb();const item=db.messages.find(x=>x.id===id);if(!item)return null;item.status="READ";writeDb(db);return item}
export function addFAQQuestion(item:FAQQuestion){const db=readDb();db.faqQuestions??=[];db.faqQuestions.unshift(item);db.notifications.unshift({id:crypto.randomUUID(),title:"Yangi savol",body:`${item.name}: ${item.question}`,recipient:"ADMIN",read:false,createdAt:new Date().toISOString()});writeDb(db);return item}
export function getFAQQuestions(){return readDb().faqQuestions??[]}
export function markFAQQuestionRead(id:string){const db=readDb();const item=(db.faqQuestions??[]).find(x=>x.id===id);if(!item)return null;item.status="READ";writeDb(db);return item}
export function getSettings(){return readDb().settings}
export function saveSettings(settings:AppSettings){const db=readDb();db.settings=settings;writeDb(db);return settings}
export function newOrderNumber(){const db=readDb();const d=new Date();const date=`${String(d.getFullYear()).slice(2)}${String(d.getMonth()+1).padStart(2,"0")}${String(d.getDate()).padStart(2,"0")}`;return `MIV-${date}-${String(db.orders.length+1).padStart(3,"0")}`}
export function addCustomRequest(item:CustomDesignRequest){const db=readDb();db.customRequests??=[];db.customRequests.unshift(item);writeDb(db);return item}
export function getCustomRequests(){return readDb().customRequests??[]}
export function updateCustomRequest(id:string,values:Partial<CustomDesignRequest>){const db=readDb();const item=(db.customRequests??[]).find(x=>x.id===id);if(!item)return null;Object.assign(item,values,{updatedAt:new Date().toISOString()});writeDb(db);return item}
export function getCustomRequest(id:string){return (readDb().customRequests??[]).find(x=>x.id===id)}

// Read-through compatibility view for server-rendered dashboards.
export const orderStore = new Proxy([] as VimoraOrder[],{get(_target,property){const rows=getOrders();const value=Reflect.get(rows,property);return typeof value==="function"?value.bind(rows):value}});

