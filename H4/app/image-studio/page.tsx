"use client";
import { useState } from "react";
import { NeonButton } from "@/components/NeonButton";
// Import your WASM/WebGPU SD engine here
import { generateImage } from "@/lib/sd-wasm"; // You must implement this

export default function ImageStudio() {
  const [prompt, setPrompt] = useState("");
  const [images, setImages] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleGenerate() {
    setLoading(true);
    setError(null);
    try {
      // Generate image locally using WASM/WebGPU
      const url = await generateImage(prompt);
      const image = {
        id: Date.now().toString(),
        url,
        prompt,
      };
      setImages([image, ...images]);
    } catch (e: any) {
      setError("Failed to generate image: " + (e?.message || e));
    }
    setLoading(false);
  }

  return (
    <main className="max-w-3xl mx-auto py-10">
      <h2 className="text-3xl font-cyber text-neon-blue mb-6">Image Studio</h2>
      <div className="flex gap-4 mb-8">
        <input
          className="flex-1 px-4 py-2 rounded bg-zinc-800 text-white"
          placeholder="Describe your image..."
          value={prompt}
          onChange={e => setPrompt(e.target.value)}
        />
        <NeonButton onClick={handleGenerate} disabled={loading || !prompt}>
          {loading ? "Generating..." : "Generate"}
        </NeonButton>
      </div>
      {error && (
        <div className="text-red-400 mb-4">{error}</div>
      )}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {images.map(img => (
          <div key={img.id} className="bg-zinc-900 rounded p-2 flex flex-col items-center">
            <img src={img.url} alt={img.prompt} className="rounded mb-2" />
            <a href={img.url} download className="text-neon-green text-xs underline">Download</a>
          </div>
        ))}
      </div>
    </main>
  );
}
