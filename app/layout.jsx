
export const metadata = {
  title: "Samuel Olaoye | Web Developer & AI Automation Builder",
  description: "Portfolio of Samuel Oluwajoba Olaoye — React, Next.js, TypeScript, and AI Workflow Automation.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <script src="https://cdn.tailwindcss.com"></script>
      </head>
      <body className="bg-zinc-950 text-zinc-100 antialiased">{children}</body>
    </html>
  );
}
