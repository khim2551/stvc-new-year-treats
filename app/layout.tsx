import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "STVC New Year Treats Mobile",
  description: "ระบบจองเบเกอรี่เทศกาลปีใหม่ วิทยาลัยเทคนิคสุโขทัย"
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="th"><body>{children}</body></html>;
}
