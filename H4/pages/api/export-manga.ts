import { PrismaClient } from "@prisma/client";
import { getSession } from "next-auth/react";
import { NextApiRequest, NextApiResponse } from "next";
import { createMangaPDF } from "@/lib/pdf";

const prisma = new PrismaClient();

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") return res.status(405).end();
  const session = await getSession({ req });
  if (!session?.user?.id) return res.status(401).json({ error: "Unauthorized" });

  const { mangaId } = req.body;
  if (!mangaId) return res.status(400).json({ error: "Manga ID required" });

  const manga = await prisma.manga.findUnique({
    where: { id: mangaId, userId: session.user.id },
    include: { pages: { include: { panels: true } } },
  });
  if (!manga) return res.status(404).json({ error: "Manga not found" });

  const pdfBuffer = await createMangaPDF(manga);
  res.setHeader("Content-Type", "application/pdf");
  res.setHeader("Content-Disposition", `attachment; filename="${manga.title}.pdf"`);
  res.send(pdfBuffer);
}
