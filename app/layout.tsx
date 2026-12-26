import Header from './components/Header'
import Footer from './components/Footer'
import NavigationProgress from './NavigationProgress'
import './globals.css'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <NavigationProgress>
          <Header />
          <main>{children}</main>
          <Footer />
        </NavigationProgress>
      </body>
    </html>
  )
}