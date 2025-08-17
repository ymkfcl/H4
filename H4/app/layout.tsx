import "./globals.css";
import { getServerSession } from "next-auth";
import { getUserCredits } from "@/lib/credits";

export default async function RootLayout({ children }) {
  const session = await getServerSession();
  let credits = 0;
  if (session?.user?.id) {
    credits = await getUserCredits(session.user.id);
  }
  return (
    <html lang="en">
      <body className="bg-background text-white font-cyber">
        <header className="flex justify-between items-center p-4 border-b border-neon-pink">
          <h1 className="text-2xl font-bold text-neon-pink">HIBBI</h1>
          <span className="text-neon-green">Credits: {credits}</span>
        </header>
        {children}
      </body>
    </html>
  );
}
