import type React from "react"
import "./globals.css"
import { Inter } from "next/font/google"
import { Toaster } from "sonner"
import { AuthProvider } from "@/contexts/auth_context"

const inter = Inter({ subsets: ["latin"] })

export const metadata = {
  title: "Fullstack App",
  description: "A fullstack application with Next.js and Express",
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen antialiased`}>
        <AuthProvider>
          {children}
          <Toaster duration={2000} position="top-right" richColors/>
        </AuthProvider>
      </body>
    </html>
  )
}
