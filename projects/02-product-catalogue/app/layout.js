import "./globals.css";

export const metadata = { title: "Product catalogue" };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
