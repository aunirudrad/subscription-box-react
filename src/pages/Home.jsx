import { useEffect, useState } from 'react';
import { Slider } from '../components/Slider';
import { SubscriptionCard } from '../components/SubscriptionCard';
import { getSubscriptions } from '../utils/dataFetcher';
import AOS from 'aos';
import 'aos/dist/aos.css';

export function Home() {
  const [subscriptions, setSubscriptions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.title = 'BoxHub - Home | Subscription Boxes';
    AOS.init({ duration: 1000 });

    // Fetch subscriptions data
    const loadSubscriptions = async () => {
      const data = await getSubscriptions();
      setSubscriptions(data);
      setLoading(false);
    };

    loadSubscriptions();
  }, []);

  return (
    <main className="min-h-screen bg-base-50">
      {/* Slider Section */}
      <section className="mb-16">
        <Slider />
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 bg-base-100">
        <div className="container">
          <h2 className="text-4xl font-bold text-center mb-12">Why Choose BoxHub?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: '🎁',
                title: 'Curated Selection',
                desc: 'Hand-picked items from trusted brands'
              },
              {
                icon: '🚚',
                title: 'Free Shipping',
                desc: 'Complimentary delivery on all orders'
              },
              {
                icon: '💯',
                title: 'Satisfaction Guaranteed',
                desc: 'Easy returns and refunds within 30 days'
              }
            ].map((item, index) => (
              <div
                key={index}
                className="text-center p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
                data-aos="fade-up"
              >
                <p className="text-6xl mb-4">{item.icon}</p>
                <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
                <p className="opacity-75">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Subscription Services Section */}
      <section className="py-16">
        <div className="container">
          <h2 className="text-4xl font-bold text-center mb-12">
            Our Subscription Services
          </h2>
          {loading ? (
            <div className="flex justify-center items-center min-h-[400px]">
              <div className="loading loading-spinner loading-lg"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {subscriptions.map((subscription) => (
                <div key={subscription.id} data-aos="fade-up">
                  <SubscriptionCard subscription={subscription} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 bg-base-100">
        <div className="container">
          <h2 className="text-4xl font-bold text-center mb-12">What Our Customers Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Sarah Johnson',
                text: 'BoxHub has become my favorite monthly treat. The curation is excellent!',
                rating: 5
              },
              {
                name: 'Mike Chen',
                text: 'Great quality products and excellent customer service. Highly recommend!',
                rating: 5
              },
              {
                name: 'Emma Williams',
                text: 'I love the surprise element. Every box feels special and personal.',
                rating: 5
              }
            ].map((testimonial, index) => (
              <div
                key={index}
                className="card bg-base-100 shadow-md"
                data-aos="fade-up"
              >
                <div className="card-body">
                  <p className="text-lg font-semibold mb-2">{testimonial.name}</p>
                  <p className="opacity-75 mb-4">"{testimonial.text}"</p>
                  <div className="flex gap-1">
                    {Array(testimonial.rating)
                      .fill(0)
                      .map((_, i) => (
                        <span key={i} className="text-yellow-500">
                          ★
                        </span>
                      ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-primary to-secondary text-white">
        <div className="container text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Join BoxHub?</h2>
          <p className="text-lg mb-8">Subscribe today and get your first box at 20% off!</p>
          <button className="btn btn-ghost text-white hover:bg-white hover:text-primary border-white">
            Start Your Journey
          </button>
        </div>
      </section>
    </main>
  );
}
