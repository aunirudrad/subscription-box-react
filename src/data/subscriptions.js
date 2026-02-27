// Fetch subscriptions data from JSON file in public folder
export const getSubscriptions = async () => {
  try {
    const response = await fetch('/data/subscriptions.json');
    if (!response.ok) {
      throw new Error('Failed to fetch subscriptions');
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error loading subscriptions:', error);
    return [];
  }
};

// For backward compatibility, export a promise that resolves to the data
export const subscriptions = await getSubscriptions();

