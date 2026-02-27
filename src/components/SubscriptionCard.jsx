import { Link } from 'react-router-dom';

export function SubscriptionCard({ subscription }) {
  return (
    <div className="card bg-base-100 shadow-xl hover:shadow-2xl transition-shadow">
      <figure className="h-48 overflow-hidden">
        <img
          src={subscription.thumbnail}
          alt={subscription.name}
          className="w-full h-full object-cover hover:scale-110 transition-transform"
        />
      </figure>
      <div className="card-body">
        <div className="flex justify-between items-start">
          <div>
            <h2 className="card-title text-lg">{subscription.name}</h2>
            <p className="badge badge-primary">{subscription.category}</p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-primary">${subscription.price}</p>
            <p className="text-sm opacity-75">/{subscription.frequency}</p>
          </div>
        </div>

        <p className="text-sm opacity-80 my-2">{subscription.description}</p>

        <div className="flex items-center gap-2 mb-4">
          <span className="text-yellow-500">★</span>
          <span className="text-sm font-semibold">{subscription.rating}</span>
        </div>

        <div className="card-actions justify-end">
          <Link
            to={`/subscription/${subscription.id}`}
            className="btn btn-primary w-full"
          >
            View More
          </Link>
        </div>
      </div>
    </div>
  );
}
