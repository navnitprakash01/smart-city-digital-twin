import React from "react"
import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"
import { AppSidebar } from "@/components/app-sidebar"
import { ScenarioProvider } from "@/lib/scenario-context"

const _geist = Geist({ subsets: ["latin"], variable: "--font-geist-sans" })
const _geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" })

export const metadata: Metadata = {
  title: "CityTwin - Smart City Command Center",
  description:
    "AI-powered Digital Twin platform for real-time city monitoring, predictive analytics, and emergency response management.",
}

export const viewport: Viewport = {
  themeColor: "#0d1117",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className="font-sans antialiased">
        <ScenarioProvider>
          <div className="flex min-h-screen">
            <AppSidebar />
            <main className="flex-1 ml-64 overflow-auto">
              {children}
            </main>
          </div>
        </ScenarioProvider>
      </body>
    </html>
  )
}
