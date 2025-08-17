"use client";
import { useState, useEffect } from "react";
import { NeonButton } from "@/components/NeonButton";
import Link from "next/link";

export default function MangaStudio() {
  const [mangas, setMangas] = useState<any[]>([]);

  useEffect(() => {
    fetch("/api/manga/list")
      .then(res => res.json())
      .then(data => setMangas(data.mangas || []));
  }, []);

  async function handleCreate() {
    const title = prompt("Manga title?");
    if (!title) return;
    const res = await fetch("/api/manga/create", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
    });
    const data = await res.json();
    if (data.manga) setMangas([data.manga, ...mangas]);
  }

  return (
    <main className="max-w-3xl mx-auto py-10">
      <h2 className="text-3xl font-cyber text-neon-pink mb-6">Manga Studio</h2>
      <NeonButton onClick={handleCreate}>+ New Manga</NeonButton>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
        {mangas.map(manga => (
          <Link key={manga.id} href={`/manga-studio/${manga.id}`}>
            <div className="bg-zinc-900 rounded p-4 hover:ring-2 ring-neon-pink cursor-pointer">
              <h3 className="font-bold text-lg">{manga.title}</h3>
              <span className="text-xs text-zinc-400">{manga.pages?.length || 0} pages</span>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
