import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-100 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="text-2xl font-black text-black tracking-tighter">
              CASE<span className="font-light">WORLD</span>
            </Link>
          </div>
          <nav className="hidden md:flex space-x-10">
            <Link href="/" className="text-sm font-semibold text-gray-900 hover:text-gray-500 uppercase tracking-widest transition-colors duration-200">
              Inicio
            </Link>
            <Link href="/catalogo" className="text-sm font-semibold text-gray-900 hover:text-gray-500 uppercase tracking-widest transition-colors duration-200">
              Catálogo
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
