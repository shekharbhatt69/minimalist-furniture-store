import { useState, useEffect } from 'react';
import { products as initialProducts } from '../../data/mockData';
import ProductCard from '../../components/common/ProductCard';
import { Search, Filter, SlidersHorizontal, ChevronDown } from 'lucide-react';

const ProductList = () => {
  const [category, setCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [productsList, setProductsList] = useState(initialProducts);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    // Filter logic
    let filtered = initialProducts;

    if (category !== 'All') {
      filtered = filtered.filter(p => p.category === category);
    }

    if (searchTerm) {
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setProductsList(filtered);
  }, [category, searchTerm]);

  const categories = ['All', 'Living Room', 'Bedroom', 'Dining', 'Office', 'Outdoor'];

  return (
    <div className="bg-[var(--color-background)] min-h-screen">

      {/* Page Header */}
      <div className="bg-[#1a1a1a] text-white py-16">
        <div className="container-custom">
          <h1 className="text-4xl md:text-5xl font-display font-medium mb-4">Our Collection</h1>
          <p className="text-white/60 max-w-2xl text-lg font-light">
            Explore our meticulously crafted furniture pieces, designed to bring elegance and comfort to your living spaces.
          </p>
        </div>
      </div>

      <div className="container-custom py-12">
        <div className="flex flex-col lg:flex-row gap-12">

          {/* Sidebar Filters (Desktop) */}
          <aside className="hidden lg:block w-64 flex-shrink-0 space-y-8">
            <div>
              <h3 className="font-display text-lg font-bold mb-4 flex items-center gap-2">
                <Filter size={18} /> Filters
              </h3>
              <div className="space-y-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setCategory(cat)}
                    className={`w-full text-left px-4 py-2 rounded-lg transition-colors text-sm font-medium ${category === cat
                        ? 'bg-[var(--color-secondary)] text-white'
                        : 'text-gray-600 hover:bg-gray-100'
                      }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-8 border-t border-gray-100">
              <h3 className="font-display text-lg font-bold mb-4">Price Range</h3>
              <p className="text-gray-400 text-sm italic">Comming soon...</p>
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1">
            {/* Toolbar */}
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8 bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
              {/* Search */}
              <div className="relative w-full md:w-96">
                <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search furniture..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-transparent focus:bg-white focus:border-[var(--color-secondary)] rounded-lg outline-none transition-all text-sm"
                />
              </div>

              <div className="flex items-center gap-4 w-full md:w-auto">
                <span className="text-sm text-gray-500 whitespace-nowrap">
                  Showing {productsList.length} results
                </span>
                <button
                  className="lg:hidden ml-auto flex items-center gap-2 btn-outline px-4 py-2 text-sm"
                  onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
                >
                  <SlidersHorizontal size={16} /> Filters
                </button>
              </div>
            </div>

            {/* Mobile Filters (Collapsible) */}
            {mobileFiltersOpen && (
              <div className="lg:hidden mb-8 p-4 bg-white rounded-xl border border-gray-100 animate-slideDown">
                <h4 className="font-bold mb-3">Categories</h4>
                <div className="flex flex-wrap gap-2">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => { setCategory(cat); setMobileFiltersOpen(false); }}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium border ${category === cat
                          ? 'bg-[var(--color-secondary)] text-white border-[var(--color-secondary)]'
                          : 'bg-white text-gray-600 border-gray-200'
                        }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Grid */}
            {productsList.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {productsList.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-200">
                <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
                  <Search size={24} />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">No products found</h3>
                <p className="text-gray-500">Try adjusting your search or filter to find what you're looking for.</p>
                <button
                  onClick={() => { setSearchTerm(''); setCategory('All'); }}
                  className="mt-6 text-[var(--color-secondary)] font-medium hover:underline"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductList;