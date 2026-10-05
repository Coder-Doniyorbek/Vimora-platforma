import { PrismaClient } from "@prisma/client";

declare global {
  var prisma: PrismaClient | undefined;
}

const usePrisma = process.env.VIMORA_REPOSITORY === "prisma" && !!process.env.DATABASE_URL;

export const prisma = usePrisma
  ? (global.prisma ||
      new PrismaClient({
        log: process.env.NODE_ENV === "development" ? ["query", "error", "warn"] : ["error"],
      }))
  : (null as unknown as PrismaClient);

if (usePrisma && process.env.NODE_ENV !== "production") {
  global.prisma = prisma;
}