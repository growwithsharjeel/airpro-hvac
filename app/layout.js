import "./globals.css";

export const metadata = {
  title: "AIRPRO HVAC | Heating & Cooling Experts",
  description:
    "Professional HVAC installation, repair, and maintenance services.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
