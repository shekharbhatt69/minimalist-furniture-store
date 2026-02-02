import { Link } from 'react-router-dom';
import { ShoppingBag, Star, Eye } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const ProductCard = ({ product }) => {
  const { id, name, category, price, image, rating } = product;
  const { addOrder } = useAuth(); // Assuming addOrder is available or we add generic addToCart

  // Format price
  const formattedPrice = new Intl.NumberFormat('en-NP', {
    style: 'currency',
    currency: 'NPR',
    maximumFractionDigits: 0
  }).format(price);

  return (
    <div className="group relative bg-white rounded-xl overflow-hidden border border-gray-100 hover:border-[var(--color-secondary)]/30 hover:shadow-xl transition-all duration-300">
      {/* Image Container */}
      <div className="relative aspect-[4/5] overflow-hidden bg-gray-100">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        {/* Quick Actions Overlay (Appears on Hover) */}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
          <Link
            to={`/products/${id}`}
            className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-[var(--color-primary)] hover:bg-[var(--color-secondary)] hover:text-white transition-all transform translate-y-4 group-hover:translate-y-0 duration-300"
            title="View Details"
          >
            <Eye size={20} />
          </Link>
          <button
            className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-[var(--color-primary)] hover:bg-[var(--color-secondary)] hover:text-white transition-all transform translate-y-4 group-hover:translate-y-0 duration-300 delay-75"
            title="Add to Cart"
          >
            <ShoppingBag size={20} />
          </button>
        </div>

        {/* Category Tag */}
        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 text-xs font-medium uppercase tracking-wider text-[var(--color-primary)] rounded-full">
          {category}
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-display text-lg font-bold text-[var(--color-primary)] line-clamp-1 group-hover:text-[var(--color-secondary)] transition-colors">
            <Link to={`/products/${id}`}>{name}</Link>
          </h3>
        </div>

        <div className="flex items-center gap-1 mb-3">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              size={12}
              className={i < Math.floor(rating) ? "fill-[#FFB800] text-[#FFB800]" : "text-gray-300"}
            />
          ))}
          <span className="text-xs text-gray-400 ml-1">({rating})</span>
        </div>

        <div className="flex items-center justify-between mt-4">
          <span className="text-lg font-bold text-[var(--color-primary)]">
            {formattedPrice}
          </span>
          <Link to={`/products/${id}`} className="text-xs uppercase font-bold tracking-wider text-[var(--color-secondary)] hover:text-[var(--color-primary)] underline-offset-4 hover:underline transition-all">
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;