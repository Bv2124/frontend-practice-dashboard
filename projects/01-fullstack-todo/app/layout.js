import "./globals.css";

export const metadata = { title: "Full-stack Todo" };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
