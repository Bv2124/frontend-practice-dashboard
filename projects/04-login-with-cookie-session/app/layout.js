import "./globals.css";

export const metadata = { title: "Login with cookie session" };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
