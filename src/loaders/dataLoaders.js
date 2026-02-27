// Loader functions for React Router

// Fetch all subscriptions and slides for home page
export async function subscriptionsLoader() {
  try {
    const [subscriptionsRes, slidesRes] = await Promise.all([
      fetch('/data/subscriptions.json'),
      fetch('/data/slides.json')
    ]);
    
    if (!subscriptionsRes.ok || !slidesRes.ok) {
      throw new Error('Failed to fetch data');
    }
    
    const subscriptions = await subscriptionsRes.json();
    const slides = await slidesRes.json();
    
    return { subscriptions, slides };
  } catch (error) {
    console.error('Error loading data:', error);
    return { subscriptions: [], slides: [] };
  }
}

// Fetch single subscription by ID
export async function subscriptionDetailsLoader({ params }) {
  try {
    const response = await fetch('/data/subscriptions.json');
    if (!response.ok) {
      throw new Error('Failed to fetch subscription');
    }
    const subscriptions = await response.json();
    const subscription = subscriptions.find((s) => s.id === parseInt(params.id));
    
    if (!subscription) {
      throw new Response('Subscription not found', { status: 404 });
    }
    
    return { subscription };
  } catch (error) {
    console.error('Error loading subscription:', error);
    throw error;
  }
}
