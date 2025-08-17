"use client";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

export default function Dashboard() {
  const router = useRouter();
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-background">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-24"
      >
        <button
          className="bg-neon-blue text-black text-3xl font-cyber p-12 rounded-xl shadow-neon-pink shadow-lg hover:scale-105 transition"
          onClick={() => router.push("/image-studio")}
        >
          Image Studio
        </button>
        <button
          className="bg-neon-pink text-black text-3xl font-cyber p-12 rounded-xl shadow-neon-blue shadow-lg hover:scale-105 transition"
          onClick={() => router.push("/manga-studio")}
        >
          Manga Studio
        </button>
      </motion.div>
    </main>
  );
}
