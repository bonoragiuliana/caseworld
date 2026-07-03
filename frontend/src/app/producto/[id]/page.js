import Image from 'next/image';
import Link from 'next/link';

async function getProduct(id) {
  try {
    const res = await fetch(`http://127.0.0.1:8000/api/productos/${id}/`, { cache: 'no-store' });
    if (!res.ok) return null;
    return res.json();
  } catch (error) {
    console.error('Error fetching product:', error);
    return null;
  }
}

export async function generateMetadata({ params }) {
  // we must await params in Next.js 15+
  const resolvedParams = await params;
  const producto = await getProduct(resolvedParams.id);
  if (!producto) return { title: 'Producto no encontrado' };
  return { title: `${producto.nombre} | Case World` };
}

export default async function ProductoDetalle({ params }) {
  const resolvedParams = await params;
  const producto = await getProduct(resolvedParams.id);

  if (!producto) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Producto no encontrado</h1>
          <Link href="/catalogo" className="text-blue-600 hover:underline">Volver al catálogo</Link>
        </div>
      </div>
    );
  }

  const imageUrl = producto.imagenes && producto.imagenes.length > 0
    ? producto.imagenes[0].imagen
    : 'https://via.placeholder.com/600x600?text=Case+World';

  const isAgotado = producto.estado === 'sin_stock' || producto.stock === 0;

  // WhatsApp Message
  const waMessage = encodeURIComponent(`Hola Case World! Estoy interesada en: ${producto.nombre}. Me podrías dar más información?`);
  // Assume a dummy phone number for the MVP
  const waPhone = '5491112345678'; 
  const waLink = `https://wa.me/${waPhone}?text=${waMessage}`;

  return (
    <div className="min-h-screen bg-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="text-sm mb-8">
          <ol className="list-none p-0 inline-flex text-gray-500">
            <li className="flex items-center">
              <Link href="/" className="hover:text-gray-900">Inicio</Link>
              <span className="mx-2">/</span>
            </li>
            <li className="flex items-center">
              <Link href="/catalogo" className="hover:text-gray-900">Catálogo</Link>
              <span className="mx-2">/</span>
            </li>
            <li className="text-gray-900 font-medium">{producto.nombre}</li>
          </ol>
        </nav>

        <div className="lg:grid lg:grid-cols-2 lg:gap-x-12 xl:gap-x-16">
          {/* Image */}
          <div className="aspect-[4/5] sm:aspect-square lg:aspect-[4/5] relative rounded-3xl overflow-hidden bg-gray-100 mb-8 lg:mb-0">
            <img 
              src={imageUrl} 
              alt={producto.nombre} 
              className="object-cover w-full h-full"
            />
          </div>

          {/* Details */}
          <div className="flex flex-col">
            <div className="mb-2">
              <span className="text-sm font-bold tracking-wider text-gray-500 uppercase">
                {producto.categoria_nombre}
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black text-gray-900 mb-4 tracking-tight">
              {producto.nombre}
            </h1>
            
            <div className="text-4xl font-black text-gray-900 mb-6">
              ${producto.precio}
            </div>

            <div className="prose prose-sm text-gray-600 mb-8">
              <p>{producto.descripcion}</p>
            </div>

            {producto.modelo_compatible && (
              <div className="mb-6">
                <h3 className="text-sm font-bold text-gray-900 mb-2 uppercase">Modelo Compatible</h3>
                <div className="inline-block bg-gray-100 text-gray-800 px-4 py-2 rounded-lg font-medium text-sm">
                  {producto.modelo_compatible}
                </div>
              </div>
            )}

            {producto.color && (
              <div className="mb-8">
                <h3 className="text-sm font-bold text-gray-900 mb-2 uppercase">Color</h3>
                <span className="text-gray-600 capitalize">{producto.color}</span>
              </div>
            )}

            <div className="mt-auto pt-8 border-t border-gray-100">
              {isAgotado ? (
                <div className="bg-red-50 text-red-700 text-center py-4 rounded-2xl font-bold text-lg mb-4 border border-red-100">
                  SIN STOCK DISPONIBLE
                </div>
              ) : (
                <div className="flex flex-col space-y-4">
                  <p className="text-sm text-gray-500 mb-2">Disponibles: <span className="font-bold text-gray-900">{producto.stock}</span> unidades</p>
                  
                  <a 
                    href={waLink} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-full bg-[#25D366] hover:bg-[#1ebd5c] text-white py-4 rounded-2xl font-bold text-lg flex items-center justify-center transition-all shadow-md shadow-green-200"
                  >
                    <svg className="w-6 h-6 mr-2 fill-current" viewBox="0 0 24 24"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.099.824zM20.056 3.945C17.893 1.782 15.021.59 11.97.59 5.753.59.7 5.643.7 11.86c0 1.988.519 3.929 1.505 5.635l-2.128 7.774 7.954-2.086c1.64.887 3.489 1.353 5.37 1.353h.004c6.216 0 11.27-5.053 11.27-11.27 0-3.013-1.173-5.845-3.337-8.008l-.282-.313z"/></svg>
                    Consultar por WhatsApp
                  </a>
                  <a href="https://instagram.com/caseworld" target="_blank" rel="noopener noreferrer" className="w-full bg-transparent border-2 border-gray-200 text-gray-700 py-4 rounded-2xl font-bold text-lg flex items-center justify-center hover:bg-gray-50 transition-colors">
                    Consultar por Instagram
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
