import ProductCard from '@/components/ProductCard';
import Image from 'next/image';
import Link from 'next/link';

async function getFeaturedProducts() {
  try {
    const res = await fetch('http://127.0.0.1:8000/api/productos/?destacado=true', { 
      next: { revalidate: 60 }
    });
    if (!res.ok) throw new Error('Failed to fetch data');
    return res.json();
  } catch (error) {
    console.error('Error fetching featured products:', error);
    return [];
  }
}

export default async function Home() {
  const productos = await getFeaturedProducts();

  return (
    <div className="min-h-screen bg-[#FAFAFA] font-sans selection:bg-black selection:text-white pb-20">
      {/* Hero Section */}
      <section className="relative h-[80vh] w-full flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image 
            src="/hero-bg.png" 
            alt="Case World Accessories" 
            fill
            className="object-cover object-center"
            priority
          />
          {/* Elegant Dark Gradient Overlay for text readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-20">
          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tighter drop-shadow-lg">
            Estilo que <br className="hidden md:block" /> protege tu mundo.
          </h1>
          <p className="text-lg md:text-2xl text-gray-200 mb-10 font-light max-w-2xl mx-auto drop-shadow-md">
            Descubre nuestra colección premium de fundas y accesorios diseñados para destacar.
          </p>
          <Link 
            href="/catalogo" 
            className="bg-white text-black px-10 py-4 rounded-full font-semibold text-sm uppercase tracking-widest hover:bg-gray-100 hover:scale-105 transition-all duration-300 shadow-2xl inline-block"
          >
            Explorar Colección
          </Link>
        </div>
      </section>

      {/* Productos Destacados */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-gray-400 uppercase tracking-[0.2em] mb-3">Lo más buscado</h2>
          <h3 className="text-3xl md:text-5xl font-extrabold text-gray-900 tracking-tight">Destacados</h3>
        </div>

        {productos.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
            {productos.map(producto => (
              <ProductCard key={producto.id} producto={producto} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl border border-gray-100 shadow-sm">
            <p className="text-gray-500 text-lg font-light">El catálogo se está actualizando.</p>
            <p className="text-sm text-gray-400 mt-2">Pronto verás nuestros productos aquí.</p>
          </div>
        )}
        
        <div className="mt-16 text-center">
            <Link href="/catalogo" className="text-black font-semibold uppercase tracking-wider text-sm border-b-2 border-black pb-1 hover:text-gray-600 hover:border-gray-600 transition-colors">
                Ver todos los productos
            </Link>
        </div>
      </section>
    </div>
  );
}
