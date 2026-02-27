import { useState, useEffect, useContext } from 'react';
import { useParams } from 'react-router-dom';
import { getSubscriptions } from '../utils/dataFetcher';
import { AuthContext } from '../context/AuthContext';
import { toast } from 'react-toastify';

export function SubscriptionDetails() {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const [subscription, setSubscription] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [review, setReview] = useState('');
  const [rating, setRating] = useState(5);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadSubscription = async () => {
      const subscriptions = await getSubscriptions();
      const found = subscriptions.find((s) => s.id === parseInt(id));
      setSubscription(found);
      setLoading(false);
      if (found) {
        document.title = `BoxHub - ${found.name}`;
      }
    };

    loadSubscription();
  }, [id]);

  const handleAddReview = (e) => {
    e.preventDefault();
    if (!review.trim()) {
      toast.error('Please write a review');
      return;
    }

    const newReview = {
      id: Date.now(),
      author: user?.displayName || 'Anonymous',
      text: review,
      rating,
      timestamp: new Date().toLocaleDateString()
    };

    setReviews([newReview, ...reviews]);
    setReview('');
    setRating(5);
    toast.success('Review added successfully!');
  };

  if (loading || !subscription) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <div className="loading loading-spinner loading-lg"></div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-base-100 py-12">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div>
            <img
              src={subscription.thumbnail}
              alt={subscription.name}
              className="w-full h-96 object-cover rounded-lg shadow-lg"
            />
          </div>

          <div>
            <h1 className="text-4xl font-bold mb-4">{subscription.name}</h1>
            <p className="badge badge-primary badge-lg mb-4">
              {subscription.category}
            </p>
            <p className="text-3xl font-bold text-primary mb-4">
              ${subscription.price}
              <span className="text-lg opacity-75">/{subscription.frequency}</span>
            </p>

            <div className="flex items-center gap-2 mb-6">
              <div className="flex gap-1">
                {Array(Math.round(subscription.rating))
                  .fill(0)
                  .map((_, i) => (
                    <span key={i} className="text-yellow-500 text-lg">
                      ★
                    </span>
                  ))}
              </div>
              <span className="font-semibold">{subscription.rating}</span>
            </div>

            <p className="text-lg mb-6">{subscription.description}</p>

            <h3 className="text-xl font-bold mb-4">What's Included:</h3>
            <ul className="space-y-2 mb-8">
              {subscription.items.map((item, index) => (
                <li key={index} className="flex items-center gap-2">
                  <span className="text-primary">✓</span> {item}
                </li>
              ))}
            </ul>

            <button className="btn btn-primary btn-lg w-full">
              Subscribe Now
            </button>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="divider"></div>

        <div className="max-w-4xl">
          <h2 className="text-3xl font-bold mb-8">Reviews</h2>

          {user ? (
            <div className="card bg-base-100 shadow-md mb-8 border border-base-300">
              <div className="card-body">
                <h3 className="card-title">Add Your Review</h3>
                <form onSubmit={handleAddReview} className="space-y-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text">Your Review</span>
                    </label>
                    <textarea
                      className="textarea textarea-bordered h-24"
                      placeholder="Share your experience with this product..."
                      value={review}
                      onChange={(e) => setReview(e.target.value)}
                    ></textarea>
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text">Rating (1-5)</span>
                    </label>
                    <select
                      className="select select-bordered"
                      value={rating}
                      onChange={(e) => setRating(parseInt(e.target.value))}
                    >
                      {[1, 2, 3, 4, 5].map((num) => (
                        <option key={num} value={num}>
                          {num} Star{num > 1 ? 's' : ''}
                        </option>
                      ))}
                    </select>
                  </div>

                  <button type="submit" className="btn btn-primary w-full">
                    Submit Review
                  </button>
                </form>
              </div>
            </div>
          ) : (
            <div className="alert alert-info mb-8">
              <p>Please log in to leave a review.</p>
            </div>
          )}

          {/* Display Reviews */}
          <div className="space-y-4">
            {reviews.length === 0 ? (
              <p className="text-center opacity-75 py-8">
                No reviews yet. Be the first to review!
              </p>
            ) : (
              reviews.map((rev) => (
                <div key={rev.id} className="card bg-base-200">
                  <div className="card-body">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-bold">{rev.author}</h4>
                        <p className="text-sm opacity-75">{rev.timestamp}</p>
                      </div>
                      <div className="flex gap-1">
                        {Array(rev.rating)
                          .fill(0)
                          .map((_, i) => (
                            <span key={i} className="text-yellow-500">
                              ★
                            </span>
                          ))}
                      </div>
                    </div>
                    <p className="mt-2">{rev.text}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
