import { getSession } from "next-auth/react";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export default async function handler(req, res) {
  if (req.method !== "GET") return res.status(405).end();
  const session = await getSession({ req });
  if (!session?.user?.id) return res.status(401).json({ mangas: [] });
  const mangas = await prisma.manga.findMany({
    where: { userId: session.user.id },
    include: { pages: true },
    orderBy: { createdAt: "desc" },
  });
  res.json({ mangas });
}
