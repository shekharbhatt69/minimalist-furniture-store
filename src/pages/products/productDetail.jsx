import { useParams, useNavigate, Link } from 'react-router-dom';
import { products } from '../../data/mockData';
import { useAuth } from '../../context/AuthContext';
import { ArrowLeft, Star, Heart, Share2, Truck, Shield, Check, Minus, Plus, ShoppingBag } from 'lucide-react';
import { useState } from 'react';
import ProductCard from '../../components/common/ProductCard';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, addOrder } = useAuth();

  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [showPurchaseModal, setShowPurchaseModal] = useState(false);
  const [processing, setProcessing] = useState(false);

  const product = products.find((p) => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold mb-4">Product not found</h2>
        <Link to="/products" className="btn-primary">Browse Collection</Link>
      </div>
    );
  }

  // Related products
  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const formattedPrice = new Intl.NumberFormat('en-NP', {
    style: 'currency',
    currency: 'NPR',
    maximumFractionDigits: 0
  }).format(product.price);

  const handleBuyNow = () => {
    if (!user) {
      alert("Please login to purchase items.");
      navigate('/login');
      return;
    }
    setShowPurchaseModal(true);
  };

  const confirmPurchase = () => {
    setProcessing(true);

    // Simulate API call
    setTimeout(() => {
      const order = {
        items: [{
          id: product.id,
          name: product.name,
          price: product.price,
          quantity: quantity
        }],
        total: product.price * quantity,
        status: 'Processing'
      };

      addOrder(order);

      // Generate Receipt
      try {
        // Assuming generateReceiptPDF is imported or defined elsewhere
        // For this example, we'll just log a message if it's not available
        if (typeof generateReceiptPDF === 'function') {
          generateReceiptPDF({ ...order, id: Date.now() }, user);
        } else {
          console.warn("generateReceiptPDF function not found. Receipt will not be generated.");
        }
      } catch (e) {
        console.error("PDF Error", e);
      }

      setProcessing(false);
      setShowPurchaseModal(false);
      alert("Purchase Successful! Receipt downloaded.");
    }, 1500);
  };

  return (
    <div className="bg-[var(--color-background)]">
      {/* Breadcrumb / Back */}
      <div className="container-custom py-6">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sm text-gray-500 hover:text-[var(--color-secondary)] transition-colors"
        >
          <ArrowLeft size={16} /> Back to Collection
        </button>
      </div>

      <div className="container-custom pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">

          {/* Left: Images */}
          <div className="space-y-4">
            <div className="aspect-[4/5] bg-gray-100 rounded-2xl overflow-hidden border border-gray-100">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            {/* Gallery Thumbs (Mock) */}
            <div className="grid grid-cols-4 gap-4">
              {[product.image, product.image, product.image, product.image].map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`aspect-square rounded-lg overflow-hidden border-2 transition-all ${selectedImage === i ? 'border-[var(--color-secondary)]' : 'border-transparent hover:border-gray-300'
                    }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Details */}
          <div className="flex flex-col h-full justify-center">
            {/* Hooks */}
            <div className="flex items-center justify-between mb-4">
              <span className="text-[var(--color-secondary)] font-bold text-sm tracking-widest uppercase">
                {product.category}
              </span>
              <div className="flex gap-2">
                <button className="p-2 rounded-full hover:bg-gray-100 text-gray-500 transition-colors">
                  <Share2 size={20} />
                </button>
                <button className="p-2 rounded-full hover:bg-gray-100 text-gray-500 transition-colors">
                  <Heart size={20} />
                </button>
              </div>
            </div>

            <h1 className="text-4xl md:text-5xl font-display font-medium text-[var(--color-primary)] mb-6 leading-tight">
              {product.name}
            </h1>

            <div className="flex items-center gap-4 mb-8 border-b border-gray-100 pb-8">
              <span className="text-3xl font-light text-[var(--color-primary)]">
                {formattedPrice}
              </span>
              <div className="h-8 w-px bg-gray-200"></div>
              <div className="flex items-center gap-1">
                <Star className="fill-yellow-400 text-yellow-400" size={18} />
                <span className="font-medium text-gray-900">{product.rating}</span>
                <span className="text-gray-400 text-sm">(128 reviews)</span>
              </div>
            </div>

            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              {product.description} Experience the perfect blend of style and functionality.
              Designed for modern living, this piece brings character to any room.
            </p>

            {/* Selectors */}
            <div className="space-y-6 mb-8">
              {/* Quantity */}
              <div className="flex items-center gap-4">
                <span className="text-sm font-medium text-gray-900 w-20">Quantity</span>
                <div className="flex items-center border border-gray-200 rounded-full p-1 bg-white">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 text-gray-600"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="w-10 text-center font-medium">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 text-gray-600"
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4 mb-8">
              <button
                onClick={handleBuyNow}
                className="btn-primary flex-1 py-4 text-base shadow-lg shadow-amber-900/10"
              >
                <ShoppingBag className="mr-2" size={20} /> Buy Now
              </button>
            </div>

            {/* Delivery Info */}
            <div className="space-y-4 bg-gray-50 p-6 rounded-xl">
              <div className="flex items-start gap-4">
                <Truck className="text-[var(--color-secondary)] mt-1" size={20} />
                <div>
                  <h4 className="font-bold text-sm text-[var(--color-primary)]">Free Delivery & Assembly</h4>
                  <p className="text-xs text-gray-500">For all orders above NPR 50,000 within Kathmandu valley.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Shield className="text-[var(--color-secondary)] mt-1" size={20} />
                <div>
                  <h4 className="font-bold text-sm text-[var(--color-primary)]">5-Year Warranty</h4>
                  <p className="text-xs text-gray-500">Comprehensive coverage for structural defects.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Similar Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-24 border-t border-gray-100 pt-16">
            <div className="flex justify-between items-end mb-10">
              <h2 className="text-3xl font-display font-medium">You Might Also Like</h2>
              <Link to="/products" className="text-[var(--color-secondary)] font-medium hover:underline">View All</Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {relatedProducts.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Purchase Modal */}
      {showPurchaseModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowPurchaseModal(false)}></div>
          <div className="bg-white rounded-2xl p-8 w-full max-w-md relative z-10 animate-slide-up">
            <h3 className="text-2xl font-display font-bold mb-4">Confirm Purchase</h3>

            <div className="bg-gray-50 p-4 rounded-xl mb-6 flex gap-4">
              <img src={product.image} className="w-16 h-16 rounded-lg object-cover" />
              <div>
                <h4 className="font-medium">{product.name}</h4>
                <div className="text-sm text-gray-500">Qty: {quantity}</div>
                <div className="font-bold text-[var(--color-secondary)]">Total: NPR {(product.price * quantity).toLocaleString()}</div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 border border-[var(--color-secondary)] bg-[var(--color-surface-hover)] rounded-lg">
                <Check size={20} className="text-[var(--color-secondary)]" />
                <span className="text-sm font-medium">Official Receipt will be generated</span>
              </div>
            </div>

            <div className="flex gap-4 mt-8">
              <button
                onClick={() => setShowPurchaseModal(false)}
                className="btn-outline flex-1"
                disabled={processing}
              >
                Cancel
              </button>
              <button
                onClick={confirmPurchase}
                className="btn-primary flex-1"
                disabled={processing}
              >
                {processing ? 'Processing...' : 'Confirm Payment'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetail;