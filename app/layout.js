import "./globals.css";

export const metadata = {
  title: "Tinmeaw Foto | Portfolio & Booking",
  description: "Cinematic documentary photography portfolio and booking system."
};

export default function RootLayout({ children }) {
  return (
    <html lang="th">
      <body>{children}</body>
    </html>
  );
}
