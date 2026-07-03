import Link from 'next/link';

export default function ProductCard({ producto }) {
  const imageUrl = producto.imagenes && producto.imagenes.length > 0
    ? producto.imagenes[0].imagen
    : 'https://via.placeholder.com/600x800?text=Case+World';

  return (
    <div className="group relative flex flex-col h-full bg-white">
      <Link href={`/producto/${producto.id}`} className="block relative aspect-[4/5] overflow-hidden bg-gray-100 mb-6">
        <img 
          src={imageUrl} 
          alt={producto.nombre} 
          className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-700 ease-in-out"
        />
        {producto.destacado && (
          <div className="absolute top-3 left-3 bg-white text-black text-[10px] font-bold px-3 py-1 uppercase tracking-widest z-10">
            Top Seller
          </div>
        )}
        {producto.estado === 'sin_stock' && (
          <div className="absolute inset-0 bg-white/60 backdrop-blur-sm flex items-center justify-center z-20">
            <span className="text-black font-black text-sm uppercase tracking-widest border border-black px-6 py-2 bg-white/90">
              Agotado
            </span>
          </div>
        )}
      </Link>
      
      <div className="flex flex-col flex-grow text-center px-2">
        <div className="text-[10px] text-gray-400 mb-2 uppercase tracking-[0.2em] font-semibold">
          {producto.categoria_nombre}
        </div>
        <h3 className="text-lg font-bold text-gray-900 mb-1 leading-snug">
          <Link href={`/producto/${producto.id}`} className="hover:text-gray-500 transition-colors">
            {producto.nombre}
          </Link>
        </h3>
        
        <div className="mt-auto pt-4 flex items-center justify-center">
          <span className="text-sm font-medium text-gray-900 tracking-wide">
            ${producto.precio}
          </span>
        </div>
      </div>
    </div>
  );
}
