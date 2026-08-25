import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: {
    default: "Travel Unbounded | Journeys Beyond Boundaries",
    template: "%s | Travel Unbounded"
  },
  description:
    "Curated travel experiences across India and the world. Discover unforgettable journeys with Travel Unbounded."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
