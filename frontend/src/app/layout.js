import './globals.css'
import Header from '@/components/Header'

export const metadata = {
  title: 'Case World',
  description: 'Catálogo digital y gestión de fundas y accesorios',
}

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className="antialiased bg-gray-50 text-gray-900">
        <Header />
        <main>{children}</main>
        <footer className="bg-gray-900 text-gray-400 py-8 text-center text-sm">
          <p>© {new Date().getFullYear()} Case World. Todos los derechos reservados.</p>
        </footer>
      </body>
    </html>
  )
}
