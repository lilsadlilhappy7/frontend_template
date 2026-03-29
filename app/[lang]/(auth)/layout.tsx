import type { Metadata } from 'next'
import { Navbar } from '@/components/layout/Navbar'
import { ThemeProvider } from '@/components/theme-provider'
import Footer from '@/components/layout/Footer'
export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <Navbar />
      <main className="min-h-screen bg-background">
        {children}
      </main>
      <Footer />
    </ThemeProvider>
  )
}