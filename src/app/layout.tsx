import "./globals.css";
import { Figtree } from "next/font/google";
const ui = Figtree({ subsets: ["latin"], variable: "--font-ui" });
export const metadata = { title: "DECOM | Sistema de Programación" };
export default function Root({ children }: { children: React.ReactNode }) {
  return <html lang="es"><body className={`${ui.variable} font-sans antialiased`}>{children}</body></html>;
}
