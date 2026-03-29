
import { ThemeProvider } from "@/components/theme-provider"
import { Navbar } from "@/components/layout/Navbar"
import Footer from "@/components/layout/Footer"

export default function UserLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <>
            <ThemeProvider>
                <Navbar />
                {children}
                <Footer />
            </ThemeProvider>
        </>
    )
}