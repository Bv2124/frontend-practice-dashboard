import Link from "next/link";
import "./globals.css";

export const metadata = { title: { default: "My Blog", template: "%s | My Blog" } };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header>
          <Link href="/" className="brand">My Blog</Link>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
