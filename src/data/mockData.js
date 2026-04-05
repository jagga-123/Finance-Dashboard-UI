// Mock data for the dashboard
export const mockTransactions = [
  {
    id: 1,
    date: new Date(2024, 0, 5),
    amount: 2500,
    category: 'Salary',
    type: 'income',
    description: 'Monthly Salary',
    merchant: 'TechCorp Inc'
  },
  {
    id: 2,
    date: new Date(2024, 0, 6),
    amount: 45.99,
    category: 'Food & Dining',
    type: 'expense',
    description: 'Lunch',
    merchant: 'Local Cafe'
  },
  {
    id: 3,
    date: new Date(2024, 0, 7),
    amount: 120,
    category: 'Entertainment',
    type: 'expense',
    description: 'Movie Tickets',
    merchant: 'Cinema Hall'
  },
  {
    id: 4,
    date: new Date(2024, 0, 8),
    amount: 50,
    category: 'Transport',
    type: 'expense',
    description: 'Gas',
    merchant: 'Shell Gas Station'
  },
  {
    id: 5,
    date: new Date(2024, 0, 10),
    amount: 89.99,
    category: 'Utilities',
    type: 'expense',
    description: 'Electric Bill',
    merchant: 'City Electric'
  },
  {
    id: 6,
    date: new Date(2024, 0, 12),
    amount: 200,
    category: 'Shopping',
    type: 'expense',
    description: 'Clothes',
    merchant: 'Fashion Store'
  },
  {
    id: 7,
    date: new Date(2024, 0, 15),
    amount: 75,
    category: 'Food & Dining',
    type: 'expense',
    description: 'Dinner',
    merchant: 'Restaurant'
  },
  {
    id: 8,
    date: new Date(2024, 0, 18),
    amount: 500,
    category: 'Healthcare',
    type: 'expense',
    description: 'Doctor Checkup',
    merchant: 'City Hospital'
  },
  {
    id: 9,
    date: new Date(2024, 0, 20),
    amount: 150,
    category: 'Entertainment',
    type: 'expense',
    description: 'Concert Tickets',
    merchant: 'Ticketmaster'
  },
  {
    id: 10,
    date: new Date(2024, 0, 22),
    amount: 1200,
    category: 'Rent',
    type: 'expense',
    description: 'Apartment Rent',
    merchant: 'Landlord'
  },
  {
    id: 11,
    date: new Date(2024, 0, 25),
    amount: 2500,
    category: 'Salary',
    type: 'income',
    description: 'Monthly Salary',
    merchant: 'TechCorp Inc'
  },
  {
    id: 12,
    date: new Date(2024, 0, 26),
    amount: 60,
    category: 'Food & Dining',
    type: 'expense',
    description: 'Groceries',
    merchant: 'Supermarket'
  },
  {
    id: 13,
    date: new Date(2024, 0, 28),
    amount: 30,
    category: 'Transport',
    type: 'expense',
    description: 'Taxi',
    merchant: 'Uber'
  },
  {
    id: 14,
    date: new Date(2024, 0, 29),
    amount: 99.99,
    category: 'Subscriptions',
    type: 'expense',
    description: 'Netflix',
    merchant: 'Netflix'
  },
  {
    id: 15,
    date: new Date(2024, 1, 2),
    amount: 500,
    category: 'Shopping',
    type: 'expense',
    description: 'Electronics',
    merchant: 'Tech Store'
  },
  {
    id: 16,
    date: new Date(2024, 1, 5),
    amount: 2500,
    category: 'Salary',
    type: 'income',
    description: 'Monthly Salary',
    merchant: 'TechCorp Inc'
  },
  {
    id: 17,
    date: new Date(2024, 1, 7),
    amount: 55.50,
    category: 'Food & Dining',
    type: 'expense',
    description: 'Breakfast',
    merchant: 'Breakfast Place'
  },
  {
    id: 18,
    date: new Date(2024, 1, 10),
    amount: 150,
    category: 'Entertainment',
    type: 'expense',
    description: 'Gaming',
    merchant: 'Steam'
  },
  {
    id: 19,
    date: new Date(2024, 1, 12),
    amount: 1200,
    category: 'Rent',
    type: 'expense',
    description: 'Apartment Rent',
    merchant: 'Landlord'
  },
  {
    id: 20,
    date: new Date(2024, 1, 15),
    amount: 250,
    category: 'Food & Dining',
    type: 'expense',
    description: 'Weekly groceries',
    merchant: 'Whole Foods'
  },
];

// Mock balance trend data for chart
export const mockBalanceTrend = [
  { date: '2024-01-01', balance: 3000 },
  { date: '2024-01-05', balance: 5455 },
  { date: '2024-01-10', balance: 5321 },
  { date: '2024-01-15', balance: 4828 },
  { date: '2024-01-20', balance: 4328 },
  { date: '2024-01-25', balance: 6053 },
  { date: '2024-02-01', balance: 6083 },
  { date: '2024-02-05', balance: 5883 },
  { date: '2024-02-10', balance: 6033 },
  { date: '2024-02-15', balance: 5783 },
];

// Categories with colors
export const categories = [
  { name: 'Salary', color: '#10B981', icon: 'briefcase' },
  { name: 'Food & Dining', color: '#F59E0B', icon: 'utensils' },
  { name: 'Entertainment', color: '#8B5CF6', icon: 'film' },
  { name: 'Transport', color: '#3B82F6', icon: 'car' },
  { name: 'Utilities', color: '#6366F1', icon: 'lightbulb' },
  { name: 'Shopping', color: '#EC4899', icon: 'shopping-bag' },
  { name: 'Healthcare', color: '#EF4444', icon: 'heart' },
  { name: 'Rent', color: '#14B8A6', icon: 'home' },
  { name: 'Subscriptions', color: '#F97316', icon: 'tv' },
];

export const getCategoryColor = (categoryName) => {
  const category = categories.find(cat => cat.name === categoryName);
  return category?.color || '#9CA3AF';
};

export const getCategoryIcon = (categoryName) => {
  const category = categories.find(cat => cat.name === categoryName);
  return category?.icon || 'tag';
};
