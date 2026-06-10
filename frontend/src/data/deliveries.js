// ============================================================
// deliveries.js — Mock Delivery Data
// Provides fake but realistic delivery data for the dashboard
// ============================================================

export const mockDeliveries = [
  {
    id: "D-101",
    driver_id: "DR-08",
    driver_name: "Suresh Patel",
    customer_name: "Ananya Sharma",
    location: "Bandra West, Mumbai",
    destination: "Linking Road, Mumbai",
    status: "on_route",
    eta: "12 mins",
    item: "Electronics Package",
  },
  {
    id: "D-102",
    driver_id: "DR-12",
    driver_name: "Arjun Singh",
    customer_name: "Rohan Mehta",
    location: "Koramangala, Bangalore",
    destination: "Indiranagar, Bangalore",
    status: "on_route",
    eta: "8 mins",
    item: "Food Order",
  },
  {
    id: "D-103",
    driver_id: "DR-15",
    driver_name: "Meena Kumari",
    customer_name: "Priya Iyer",
    location: "Connaught Place, Delhi",
    destination: "Lajpat Nagar, Delhi",
    status: "on_route",
    eta: "20 mins",
    item: "Grocery Bundle",
  },
  {
    id: "D-104",
    driver_id: "DR-05",
    driver_name: "Ravi Kumar",
    customer_name: "Sneha Joshi",
    location: "Salt Lake, Kolkata",
    destination: "Park Street, Kolkata",
    status: "on_route",
    eta: "15 mins",
    item: "Clothing Package",
  },
];

export const disruptionTypes = [
  {
    id: "customer_unavailable",
    label: "Customer Unavailable",
    emoji: "🚫",
    color: "orange",
  },
  {
    id: "bike_breakdown",
    label: "Bike Breakdown",
    emoji: "🔧",
    color: "red",
  },
];
