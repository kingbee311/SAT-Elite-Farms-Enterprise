import { Link } from 'react-router-dom';
import { useProducts } from './store';

const Produce = () => {
  const { products } = useProducts();
  const product = products.filter((p) => p.available).slice(0, 4);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-emerald-700 mb-6">Our Produce</h1>

      <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4 max-w-full">
        {product.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-md overflow-hidden hover:scale-[1.03] transition-all duration-300"
          >
            <img
              src={item.image || 'https://via.placeholder.com/300'}
              alt={item.name}
              className="h-40 w-full object-cover"
            />

            <div className="p-4">
              <h2 className="text-lg font-semibold">{item.name}</h2>
              {item.description && (
                <p className="text-sm text-gray-600 mt-1">
                  Description: {item.description}
                </p>
              )}

              <Link to="/shop" className="block text-center mt-4 bg-emerald-700 text-white w-full py-2 rounded-lg hover:bg-emerald-800 transition">
                View More
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Produce;
