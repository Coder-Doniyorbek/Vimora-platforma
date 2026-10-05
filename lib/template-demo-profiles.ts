export type DemoProfile={
  tier:"essential"|"standard"|"premium"|"signature";
  className:string;
  groom:string;
  bride:string;
  date:string;
  eventDate:string;
  eventTime:string;
  venue:string;
  address:string;
  eyebrow:string;
  message:string;
  quote?:string;
  gallery:string[];
};
const photos={gold:["photo-1511285560929-80b456fea0bc","photo-1519741497674-611481863552","photo-1606800052052-a08af7148866"],royal:["photo-1606800052052-a08af7148866","photo-1519225421980-715cb0215aed","photo-1511285560929-80b456fea0bc"],floral:["photo-1507501336603-6e31db2be093","photo-1519741497674-611481863552","photo-1511285560929-80b456fea0bc"]};
const fallback:DemoProfile={tier:"standard",className:"classic",groom:"Salim",bride:"Dilshoda",date:"25 · 09 · 2027",eventDate:"2027-09-25",eventTime:"18:00",venue:"VIMORA tantanalar saroyi",address:"Toshkent shahri",eyebrow:"Taklifnoma",message:"Sizni tantanamizga taklif qilamiz.",gallery:photos.gold};
const profiles:Record<string,DemoProfile>={
  "luxury-gold":{tier:"premium",className:"gold",groom:"Salim",bride:"Dilshoda",date:"25 · 09 · 2027",eventDate:"2027-09-25",eventTime:"18:00",venue:"Versal tantanalar saroyi",address:"Toshkent, Yunusobod tumani",eyebrow:"Oltin oqshom",message:"Muhabbatimizning eng yorqin kunini siz bilan birga nishonlash biz uchun sharaf.",quote:"Ikki qalb, bir taqdir, unutilmas oqshom.",gallery:photos.gold},
  "royal-wedding":{tier:"signature",className:"royal",groom:"Amir",bride:"Malika",date:"18 · 10 · 2027",eventDate:"2027-10-18",eventTime:"19:00",venue:"Royal Palace",address:"Toshkent shahri",eyebrow:"Qirollik tantanasi",message:"Hayotimizning yangi sahifasini ochadigan tantanavor oqshomga sizni taklif qilamiz.",quote:"Sevgi — ikki qalbning qirolligidir.",gallery:photos.royal},
  "minimal-white":{tier:"essential",className:"minimal",groom:"Umar",bride:"Mohira",date:"12 · 06 · 2027",eventDate:"2027-06-12",eventTime:"12:00",venue:"Hilol maskani",address:"Toshkent shahri",eyebrow:"Nikoh taklifnomasi",message:"Sokin va samimiy kunimizda yonimizda bo‘lishingizni istaymiz.",gallery:[]},
  "floral-romance":{tier:"standard",className:"floral",groom:"Javohir",bride:"Aziza",date:"04 · 10 · 2027",eventDate:"2027-10-04",eventTime:"17:00",venue:"Sahovat bog‘i",address:"Samarqand shahri",eyebrow:"Gullar va muhabbat",message:"Muhabbatimiz gullagan kunni siz bilan baham ko‘rishga taklif qilamiz.",gallery:photos.floral},
  "traditional-uzbek":{tier:"premium",className:"uzbek",groom:"Otabek",bride:"Kumush",date:"08 · 08 · 2027",eventDate:"2027-08-08",eventTime:"18:30",venue:"Navro‘z to‘yxonasi",address:"Andijon viloyati",eyebrow:"Milliy tantana",message:"Aziz farzandlarimizning visol oqshomiga tashrif buyurib, quvonchimizga sherik bo‘ling.",quote:"Oila — mehr va qadriyatlar maskani.",gallery:photos.gold},
  "islamic-elegance":{tier:"standard",className:"islamic",groom:"Yusuf",bride:"Maryam",date:"15 · 05 · 2027",eventDate:"2027-05-15",eventTime:"16:00",venue:"Hilol majmuasi",address:"Toshkent shahri",eyebrow:"Bismillahir rohmanir rohiym",message:"Nikoh oqshomimizga tashrif buyurib, duolaringiz bilan quvontirishingizni so‘raymiz.",gallery:[]}
};
export function demoProfile(slug:string):DemoProfile{return profiles[slug]??fallback}
