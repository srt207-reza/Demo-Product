export default function ProductCard({ p }) {
  const discount = p.discountPercentage ?? p.discount ?? null;
  const discountLabel = discount ? `${Math.round(discount)}% OFF` : null;

  return (
    <div className="bg-white cursor-pointer rounded-lg shadow-md hover:shadow-lg hover:-translate-y-1 transition-transform duration-300 h-full flex flex-col justify-between overflow-hidden">
      <div className="relative h-48 w-full bg-gray-100 flex items-center justify-center">
        {/* Rating: top-left */}
        <div className="absolute top-2 left-2 bg-yellow-400 text-yellow-900 text-xs font-semibold rounded-md px-2 py-1 flex items-center gap-1 shadow-sm">
          <svg className="w-3 h-3 fill-current" viewBox="0 0 20 20" aria-hidden>
            <path d="M10 15l-5.878 3.09 1.122-6.545L.488 6.91l6.561-.955L10 0l2.951 5.955 6.561.955-4.756 4.635 1.122 6.545z" />
          </svg>
          <span>{p.rating}</span>
        </div>

        {/* Discount: top-right */}
        {discountLabel && (
          <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-semibold rounded-md px-2 py-1 shadow-sm">
            {discountLabel}
          </div>
        )}

        <img src={p.thumbnail} alt={p.title} className="object-contain h-full w-full" />
      </div>

      <div className="p-6 flex-1 flex flex-col justify-between">
        <div className="flex flex-col gap-2">
          <h3 className="font-semibold text-lg line-clamp-2">{p.title}</h3>
          <p className="text-sm text-gray-500">{p.brand} • {p.category}</p>
        </div>

        <div className="flex items-center justify-between mt-4">
          <span className="font-bold text-lg text-green-600">${p.price}</span>
          <button
            type="button"
            className="bg-blue-600 text-white text-sm px-3 py-2 rounded-md hover:bg-blue-700 transition-colors flex items-center gap-2"
            aria-label={`Add ${p.title} to cart`}
          >
            Add Product
          </button>
        </div>
      </div>
    </div>
  );
}