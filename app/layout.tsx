import "./globals.css";

import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-[var(--background)] text-[var(--foreground)]">
        <div className="flex min-h-screen">

          {/* Sidebar */}
          <Sidebar />

          {/* Main */}
          <div className="flex-1 p-6 space-y-6">
            <Header />

            {/* ตรงนี้คือทุกหน้า */}
            {children}
          </div>

        </div>
      </body>
    </html>
  );
}