import { getSession } from "next-auth/react";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();
  const session = await getSession({ req });
  if (!session?.user?.id) return res.status(401).json({ error: "Unauthorized" });
  const { title } = req.body;
  if (!title) return res.status(400).json({ error: "Title required" });
  const manga = await prisma.manga.create({
    data: { title, userId: session.user.id },
    include: { pages: true },
  });
  res.json({ manga });
}
