import { useState } from 'react';
import Header from './Header';
import Footer from './Footer';
import CartIcon from './CartIcon';
import { useProducts } from './store';

const WHATSAPP = '2348066635452';
const naira = (n: number) => `₦${n.toLocaleString()}`;

export default function Shop() {
  const { products, error } = useProducts();
  const [cart, setCart] = useState<Record<string, number>>({});

  const add = (id: string, by: number) =>
    setCart((c) => ({ ...c, [id]: Math.max(0, (c[id] ?? 0) + by) }));

  const chosen = products.filter((p) => p.available && cart[p.id] > 0);
  const total = chosen.reduce((sum, p) => sum + (p.price ?? 0) * cart[p.id], 0);
  const unpriced = chosen.some((p) => p.price === null);
  const message = [
    'Hello SAT Elite Farms, I would like to order:',
    ...chosen.map((p) => `- ${p.name} x ${cart[p.id]}${p.price === null ? '' : ` (${naira(p.price * cart[p.id])})`}`),
    total ? `Total: ${naira(total)}${unpriced ? ' plus items to be priced' : ''}` : '',
  ].join('\n');

  return (
    <div className="bg-gray-100 min-h-screen flex flex-col">
      <Header />
      <main className="p-6 flex-grow">
        <h1 className="text-2xl font-bold text-emerald-700 mb-6">Shop</h1>
        {error && <p className="text-red-700 mb-4">{error}</p>}
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4">
          {products.map((p) => (
            <div key={p.id} className="bg-white rounded-xl shadow-md overflow-hidden">
              <img src={p.image} alt={p.name} className="h-40 w-full object-cover" />
              <div className="p-4">
                <h2 className="text-lg font-semibold">{p.name}</h2>
                <p className="text-sm text-gray-600">{p.description}</p>
                <p className="font-semibold mt-1">{p.price === null ? 'Ask for price' : naira(p.price)}</p>
                {!p.available ? (
                  <p className="mt-4 py-2 text-center text-gray-500">Not available</p>
                ) : cart[p.id] ? (
                  <div className="mt-4 flex items-center justify-between">
                    <button onClick={() => add(p.id, -1)} className="px-4 py-2 bg-gray-200 rounded-lg">−</button>
                    <span>{cart[p.id]}</span>
                    <button onClick={() => add(p.id, 1)} className="px-4 py-2 bg-gray-200 rounded-lg">+</button>
                  </div>
                ) : (
                  <button onClick={() => add(p.id, 1)} className="mt-4 bg-emerald-700 text-white w-full py-2 rounded-lg hover:bg-emerald-800">
                    <CartIcon />Add to order
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
        {chosen.length > 0 && (
          <a
            href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="sticky bottom-4 mt-6 block text-center bg-green-600 text-white font-semibold py-3 rounded-lg shadow-lg"
          >
            <CartIcon />Order on WhatsApp{total ? ` (${naira(total)}${unpriced ? '+' : ''})` : ''}
          </a>
        )}
      </main>
      <Footer />
    </div>
  );
}
