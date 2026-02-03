import "@/app/(auth)/auth.css";
import BackButton from "@/components/platform/BackButton";
import { AuthProvider } from "@/context/AuthContext";
import { Geist, Geist_Mono } from "next/font/google";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Gamor - Auth",
  description: "Prueba Tecnica de Avangenio",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <AuthProvider>
          <BackButton />
          <div className="page">{children}</div>
        </AuthProvider>
      </body>
    </html>
  );
}
