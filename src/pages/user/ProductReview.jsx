import { useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { products } from '../../data/mockData';
import { Star } from 'lucide-react';

const ProductReview = () => {
  const { productId } = useParams();
  const navigate = useNavigate();
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const product = products.find(p => p.id === parseInt(productId));

  if (!product) return <div>Product not found</div>;

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock submission - store in localStorage if needed
    setSubmitted(true);
    setTimeout(() => navigate('/dashboard'), 2000);
  };

  if (submitted) {
    return (
      <div className="max-w-md mx-auto bg-white p-8 rounded-lg shadow-md mt-10 text-center">
        <div className="text-green-500 text-5xl mb-4">✓</div>
        <h2 className="text-2xl font-bold mb-2">Review Submitted!</h2>
        <p className="text-gray-600">Thank you for your feedback.</p>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto bg-white p-8 rounded-lg shadow-md mt-10">
      <h1 className="text-2xl font-bold mb-2">Review Product</h1>
      <p className="text-gray-600 mb-6">{product.name}</p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block font-medium mb-2">Rating</label>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                className={`p-2 rounded ${rating >= star ? 'text-yellow-500' : 'text-gray-300'}`}
              >
                <Star size={24} fill={rating >= star ? 'currentColor' : 'none'} />
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block font-medium mb-1">Comment</label>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className="w-full border rounded-lg px-3 py-2 h-32 outline-none focus:ring-2 focus:ring-amber-500"
            placeholder="Write your review..."
            required
          />
        </div>

        <button type="submit" className="w-full bg-amber-600 text-white py-2 rounded-lg font-bold hover:bg-amber-700">
          Submit Review
        </button>
      </form>
    </div>
  );
};
export default ProductReview;