import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "BKG",
  description: "Build it. Play it. Launch it.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de">
      <body className="min-h-screen bg-slate-950 text-slate-100 antialiased">
        {children}
      </body>
    </html>
  );
}
