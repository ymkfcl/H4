import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export async function getUserCredits(userId: string) {
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) return 0;
  const now = new Date();
  const last = user.lastReset;
  if (now.getTime() - last.getTime() > 24 * 60 * 60 * 1000) {
    await prisma.user.update({
      where: { id: userId },
      data: { credits: 170, lastReset: now },
    });
    return 170;
  }
  return user.credits;
}

export async function decrementCredit(userId: string) {
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user || user.credits <= 0) throw new Error("No credits left");
  await prisma.user.update({
    where: { id: userId },
    data: { credits: { decrement: 1 } },
  });
}
