"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import "./globals.css";

export default function RootLayout({ children }) {
  const pathname = usePathname();

  const navLinkClass = (path) =>
    pathname === path
      ? "text-pink-500 font-bold"
      : "text-gray-700 hover:text-pink-400";

  return (
    <html lang="en">
      <body>
        <nav className="flex gap-6 p-4 border-b">
          <Link href="/" className={navLinkClass("/")}>
            Home
          </Link>

          <Link href="/blog" className={navLinkClass("/blog")}>
            Blog
          </Link>

          <Link href="/about" className={navLinkClass("/about")}>
            About
          </Link>
        </nav>

        <main className="p-6">{children}</main>
      </body>
    </html>
  );
}
