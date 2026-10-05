import { PrismaClient, Role, RecordStatus } from "@prisma/client";
import bcrypt from "bcryptjs";
const prisma = new PrismaClient();
async function main(){const passwordHash=await bcrypt.hash(process.env.ADMIN_PASSWORD||"Vimora2026!",12);const admin=await prisma.user.upsert({where:{email:process.env.ADMIN_EMAIL||"admin@vimora.uz"},update:{passwordHash},create:{name:"Vimora Admin",email:process.env.ADMIN_EMAIL||"admin@vimora.uz",passwordHash,role:Role.SUPER_ADMIN,status:RecordStatus.ACTIVE}});const cats=[['To‘y','toy'],['Nikoh','nikoh'],['Fotiha','fotiha'],['Tug‘ilgan kun','tugilgan-kun']];for(const [name,slug] of cats)await prisma.templateCategory.upsert({where:{slug},update:{},create:{name,slug}});console.log(`Seeded ${admin.email}`)}main().finally(()=>prisma.$disconnect());
