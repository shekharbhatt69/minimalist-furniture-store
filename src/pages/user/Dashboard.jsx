import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Package, User, MapPin, CreditCard, LogOut, ChevronRight, Star, X, CheckCircle } from 'lucide-react';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [reviewText, setReviewText] = useState('');
  const [rating, setRating] = useState(5);

  if (!user) {
    navigate('/login');
    return null;
  }

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleWriteReview = (order) => {
    setSelectedOrder(order);
    setReviewModalOpen(true);
    setReviewText('');
    setRating(5);
  };

  const submitReview = () => {
    // In a real app, this would send data to API
    alert(`Review submitted for Order ${selectedOrder.id}`);
    setReviewModalOpen(false);
  };

  return (
    <div className="bg-[var(--color-background)] min-h-screen pb-20">
      {/* Header Banner */}
      <div className="bg-[#1a1a1a] text-white py-12">
        <div className="container-custom flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-display font-medium mb-1">My Account</h1>
            <p className="text-white/60 text-sm">Welcome back, <span className="text-white font-medium">{user.name}</span></p>
          </div>
          <button onClick={handleLogout} className="text-xs uppercase tracking-wider text-red-400 hover:text-red-300 transition-colors flex items-center gap-2">
            <LogOut size={14} /> Sign Out
          </button>
        </div>
      </div>

      <div className="container-custom -mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Navigation Card */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 h-fit">
            <div className="flex items-center gap-4 mb-6 pb-6 border-b border-gray-100">
              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-[var(--color-primary)]">
                <User size={24} />
              </div>
              <div>
                <h3 className="font-bold text-[var(--color-primary)]">{user.name}</h3>
                <p className="text-xs text-gray-500">{user.email}</p>
              </div>
            </div>

            <nav className="space-y-1">
              {[
                { icon: Package, label: 'My Orders', active: true },
                { icon: MapPin, label: 'Addresses' },
                { icon: CreditCard, label: 'Payment Methods' },
                { icon: User, label: 'Account Details' }
              ].map((item) => (
                <button
                  key={item.label}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-lg text-sm font-medium transition-colors ${item.active
                      ? 'bg-[var(--color-surface-hover)] text-[var(--color-primary)]'
                      : 'text-gray-500 hover:bg-gray-50'
                    }`}
                >
                  <div className="flex items-center gap-3">
                    <item.icon size={18} /> {item.label}
                  </div>
                  <ChevronRight size={16} className="text-gray-300" />
                </button>
              ))}
            </nav>
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-2 space-y-8">
            {/* Recent Orders */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
              <h2 className="text-xl font-display font-bold mb-6">Order History</h2>

              {user.orders && user.orders.length > 0 ? (
                <div className="space-y-4">
                  {[...user.orders].reverse().map((order) => (
                    <div key={order.id} className="flex flex-wrap md:flex-nowrap items-center justify-between p-4 border rounded-lg border-gray-100 hover:border-[var(--color-secondary)]/30 transition-colors">
                      <div className="space-y-1">
                        <div className="font-medium text-[var(--color-primary)]">Order #{order.id}</div>
                        <div className="text-xs text-gray-500">{new Date(order.date).toLocaleDateString()}</div>
                        <div className="text-sm text-gray-600">{order.items[0].name} {order.items.length > 1 && `+ ${order.items.length - 1} more`}</div>
                      </div>

                      <div className="flex flex-col items-end gap-2">
                        <div className="flex items-center gap-2">
                          <span className={`w-2 h-2 rounded-full ${order.status === 'Delivered' ? 'bg-green-500' : 'bg-amber-500'}`}></span>
                          <span className="text-sm text-gray-600">{order.status}</span>
                        </div>
                        <div className="font-bold">NPR {order.total.toLocaleString()}</div>

                        {order.status === 'Delivered' || true ? ( // Enabled for all for demo purposes
                          <button
                            onClick={() => handleWriteReview(order)}
                            className="text-xs font-bold text-[var(--color-secondary)] hover:underline flex items-center gap-1"
                          >
                            <Star size={12} /> Write Review
                          </button>
                        ) : null}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-10 text-gray-500">
                  <Package size={48} className="mx-auto mb-4 text-gray-300" />
                  <p>No orders yet.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Review Modal */}
      {reviewModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setReviewModalOpen(false)}></div>
          <div className="bg-white rounded-2xl w-full max-w-md relative z-10 animate-slide-up p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold">Write a Review</h3>
              <button onClick={() => setReviewModalOpen(false)}><X size={24} className="text-gray-400" /></button>
            </div>

            <div className="mb-6">
              <p className="text-sm text-gray-500 mb-2">How would you rate your experience with:</p>
              <p className="font-medium">{selectedOrder?.items[0].name}</p>
            </div>

            <div className="flex justify-center gap-2 mb-8">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() => setRating(star)}
                  className="transition-transform hover:scale-110"
                >
                  <Star
                    size={32}
                    className={star <= rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}
                  />
                </button>
              ))}
            </div>

            <textarea
              className="w-full border border-gray-200 rounded-xl p-4 mb-6 outline-none focus:border-[var(--color-secondary)] min-h-[120px]"
              placeholder="Share your thoughts about this product..."
              value={reviewText}
              onChange={(e) => setReviewText(e.target.value)}
            ></textarea>

            <button onClick={submitReview} className="w-full btn-primary py-3">
              Submit Review
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;