import { Link } from 'react-router-dom';
import { products } from '../../data/mockData';
import ProductCard from '../../components/common/ProductCard';
import { ArrowRight, Truck, Shield, Clock, Award } from 'lucide-react';

const Home = () => {
  // Featured products (first 4)
  const featuredProducts = products.slice(0, 4);

  const categories = [
    { title: 'Living Room', image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800', count: '24 items' },
    { title: 'Dining', image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=800', count: '12 items' },
    { title: 'Bedroom', image: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800', count: '18 items' },
  ];

  return (
    <div className="space-y-0">

      {/* Hero Section */}
      <section className="relative h-[85vh] w-full bg-gray-900 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000&auto=format&fit=crop"
          alt="Luxury Interior"
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>

        <div className="relative h-full container-custom flex flex-col justify-center items-start text-white pt-20">
          <span className="inline-block px-4 py-2 border border-white/30 rounded-full bg-white/10 backdrop-blur-md text-sm uppercase tracking-[0.2em] mb-6 animate-fade-in">
            New Collection 2026
          </span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-medium leading-[1.1] mb-8 max-w-4xl animate-slide-up">
            Design that <br />
            <span className="italic text-[var(--color-secondary)]">speaks</span> to you.
          </h1>
          <p className="text-lg md:text-xl text-gray-200 max-w-xl mb-12 font-light leading-relaxed animate-slide-up" style={{ animationDelay: '0.1s' }}>
            Discover our curated selection of premium furniture, crafted to transform your house into a sanctuary of style and comfort.
          </p>
          <div className="flex gap-6 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <Link to="/products" className="btn-secondary min-w-[180px]">
              Shop Collection
            </Link>
            <Link to="/stores" className="px-8 py-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-full font-medium hover:bg-white hover:text-black transition-all">
              Find a Showroom
            </Link>
          </div>
        </div>
      </section>

      {/* Features Banner */}
      <section className="bg-white py-12 border-b border-gray-100">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Truck, title: 'Free Delivery', desc: 'On orders over NPR 50k' },
              { icon: Shield, title: 'Warranty', desc: '5-year structural warranty' },
              { icon: Clock, title: 'Fast Shipping', desc: 'Dispatch within 48 hours' },
              { icon: Award, title: 'Premium Quality', desc: 'Certified materials' }
            ].map((feature, i) => (
              <div key={i} className="flex items-center gap-4 group cursor-default">
                <div className="w-12 h-12 rounded-full bg-[var(--color-surface-hover)] flex items-center justify-center text-[var(--color-primary)] group-hover:bg-[var(--color-secondary)] group-hover:text-white transition-colors">
                  <feature.icon size={24} strokeWidth={1.5} />
                </div>
                <div>
                  <h4 className="font-display font-bold text-sm uppercase tracking-wide">{feature.title}</h4>
                  <p className="text-xs text-gray-500 mt-0.5">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-24 bg-[var(--color-background)]">
        <div className="container-custom">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Shop by Category</h2>
              <p className="text-gray-500 max-w-md">Explore our wide range of categories designed to fit every corner of your home.</p>
            </div>
            <Link to="/products" className="hidden md:flex items-center gap-2 text-[var(--color-primary)] font-medium hover:text-[var(--color-secondary)] transition-colors group">
              View All Categories <ArrowRight size={20} className="transform group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {categories.map((cat, i) => (
              <Link
                key={i}
                to={`/products?category=${cat.title}`}
                className="group relative h-[500px] overflow-hidden rounded-2xl"
              >
                <img
                  src={cat.image}
                  alt={cat.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-8 w-full">
                  <h3 className="text-3xl font-display font-medium text-white mb-2">{cat.title}</h3>
                  <div className="flex justify-between items-center opacity-0 transform translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                    <span className="text-white/80">{cat.count}</span>
                    <span className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-black">
                      <ArrowRight size={18} />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-white">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[var(--color-secondary)] text-sm font-bold uppercase tracking-widest mb-3 block">Best Sellers</span>
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">Trending This Season</h2>
            <p className="text-gray-500">
              Our most coveted pieces, chosen by you. Distinctive designs that have found their way into thousands of homes.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-16 text-center">
            <Link to="/products" className="btn-outline px-10">
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* Newsletter / CTA */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-[#1a1a1a]">
          <img
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1600&auto=format&fit=crop&q=60"
            alt="Newsletter Background"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="relative container-custom text-center text-white">
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-6">Join the Inner Circle</h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-10 font-light">
            Subscribe for exclusive access to new launches, interior design tips, and member-only offers.
          </p>
          <form className="max-w-md mx-auto flex gap-4" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-6 py-4 text-white placeholder:text-gray-400 focus:outline-none focus:border-[var(--color-secondary)] transition-colors"
            />
            <button className="btn-secondary px-8">
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Home;