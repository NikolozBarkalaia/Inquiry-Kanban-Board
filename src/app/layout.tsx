import "./globals.css";

export const metadata = {
  title: "My App",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans light:bg-white">
          {children}
        </div>
      </body>
    </html>
  );
}
