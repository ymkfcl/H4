# HIBBI

> 100% local AI image & manga generator studio.  
> Next.js + TypeScript + Prisma + Stable Diffusion WASM/WebGPU.

- **Image Studio**: Generate AI images from prompts.
- **Manga Studio**: Build manga books, export as PDF.
- **Credits**: 170/day per user.
- **Local only**: No external API keys.

## Setup

1. `npm install`
2. `npx prisma migrate dev`
3. `npm run dev`

## Notes

- Add your Stable Diffusion WASM/WebGPU model files to `/public` or `/lib/ai.ts`.
- Deploys perfectly to Vercel.
