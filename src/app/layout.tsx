import type { Metadata } from "next"
import "./globals.css"
export const metadata: Metadata = { title: "Nuke Tracker", description: "MLB Home Run Analytics" }
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>
}
