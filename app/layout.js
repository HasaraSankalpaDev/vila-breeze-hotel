import "./globals.css";

export const metadata = {
  title: "Villa Sea Breeze — Beachfront Luxury, Sri Lanka",
  description: "Luxury beachfront villa in Kepungoda, Sri Lanka",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
