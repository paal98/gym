import '@/app/global.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export const metadata = {
  title: "Kapil's Strength & Co.",
  description: 'Strength, perfected — premium coaching and facilities.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main className="pt-28"> {/* spacing for fixed navbar */}
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
