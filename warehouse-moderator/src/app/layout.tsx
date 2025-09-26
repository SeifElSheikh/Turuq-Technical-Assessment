import "./globals.css";
import { Baloo_Tamma_2 } from "next/font/google";

const balooTamma2 = Baloo_Tamma_2({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"], // all available weights
});

export const metadata = {
  title: "Warehouse Moderator App",
  description: "Internal tooling",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${balooTamma2.className} min-h-screen`}>
        {children}
      </body>
    </html>
  );
}
