import { getSession } from "next-auth/react";
import { generateImage } from "@/lib/ai";
import { decrementCredit } from "@/lib/credits";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();
  const session = await getSession({ req });
  if (!session?.user?.id) return res.status(401).json({ error: "Unauthorized" });

  const { prompt } = req.body;
  if (!prompt) return res.status(400).json({ error: "Prompt required" });

  try {
    await decrementCredit(session.user.id);
    const url = await generateImage(prompt);
    const image = await prisma.image.create({
      data: { url, prompt, userId: session.user.id },
    });
    res.status(200).json({ image });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
}
