import ProductCard from '@/components/ProductCard';

async function getProducts() {
  try {
    const res = await fetch('http://127.0.0.1:8000/api/productos/', { cache: 'no-store' });
    if (!res.ok) throw new Error('Failed to fetch data');
    return res.json();
  } catch (error) {
    console.error('Error fetching products:', error);
    return [];
  }
}

export const metadata = {
  title: 'Catálogo | Case World',
}

export default async function Catalogo() {
  const productos = await getProducts();

  return (
    <div className="min-h-screen bg-gray-50 pb-20 pt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-black text-gray-900 mb-8">Catálogo de Productos</h1>
        
        {/* Aquí irían los filtros en el futuro */}
        
        {productos.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mt-10">
            {productos.map(producto => (
              <ProductCard key={producto.id} producto={producto} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl border border-gray-100 shadow-sm mt-10">
            <p className="text-gray-500 text-lg">No hay productos disponibles por el momento.</p>
          </div>
        )}
      </div>
    </div>
  );
}
