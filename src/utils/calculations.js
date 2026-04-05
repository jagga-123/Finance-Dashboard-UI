// Utility functions for calculations

export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
};

export const formatDate = (date) => {
  const d = new Date(date);
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

export const formatDateShort = (date) => {
  const d = new Date(date);
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });
};

export const calculateTotalBalance = (transactions) => {
  return transactions.reduce((acc, transaction) => {
    return transaction.type === 'income'
      ? acc + transaction.amount
      : acc - transaction.amount;
  }, 0);
};

export const calculateTotalIncome = (transactions) => {
  return transactions
    .filter(t => t.type === 'income')
    .reduce((acc, t) => acc + t.amount, 0);
};

export const calculateTotalExpense = (transactions) => {
  return transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => acc + t.amount, 0);
};

export const calculateSpendingByCategory = (transactions) => {
  const spending = {};
  
  transactions
    .filter(t => t.type === 'expense')
    .forEach(transaction => {
      spending[transaction.category] = (spending[transaction.category] || 0) + transaction.amount;
    });

  return Object.entries(spending).map(([category, amount]) => ({
    name: category,
    value: amount,
  }));
};

export const getHighestSpendingCategory = (transactions) => {
  const spending = calculateSpendingByCategory(transactions);
  return spending.length > 0 ? spending.reduce((max, current) => 
    current.value > max.value ? current : max
  ) : null;
};

export const getMonthlyComparison = (transactions) => {
  const monthlyData = {};

  transactions.forEach(transaction => {
    const date = new Date(transaction.date);
    const monthYear = `${date.toLocaleString('default', { month: 'short' })} ${date.getFullYear()}`;
    
    if (!monthlyData[monthYear]) {
      monthlyData[monthYear] = { income: 0, expense: 0 };
    }

    if (transaction.type === 'income') {
      monthlyData[monthYear].income += transaction.amount;
    } else {
      monthlyData[monthYear].expense += transaction.amount;
    }
  });

  return monthlyData;
};

export const filterTransactions = (transactions, filters) => {
  let filtered = [...transactions];

  if (filters.category) {
    filtered = filtered.filter(t => t.category === filters.category);
  }

  if (filters.type) {
    filtered = filtered.filter(t => t.type === filters.type);
  }

  if (filters.search) {
    const searchLower = filters.search.toLowerCase();
    filtered = filtered.filter(
      t =>
        t.description.toLowerCase().includes(searchLower) ||
        t.merchant.toLowerCase().includes(searchLower) ||
        t.category.toLowerCase().includes(searchLower)
    );
  }

  return filtered;
};

export const sortTransactions = (transactions, sortBy) => {
  const sorted = [...transactions];

  if (sortBy === 'date-desc') {
    sorted.sort((a, b) => new Date(b.date) - new Date(a.date));
  } else if (sortBy === 'date-asc') {
    sorted.sort((a, b) => new Date(a.date) - new Date(b.date));
  } else if (sortBy === 'amount-desc') {
    sorted.sort((a, b) => b.amount - a.amount);
  } else if (sortBy === 'amount-asc') {
    sorted.sort((a, b) => a.amount - b.amount);
  }

  return sorted;
};

export const getTransactionsByDateRange = (transactions, startDate, endDate) => {
  return transactions.filter(t => {
    const tDate = new Date(t.date);
    return tDate >= startDate && tDate <= endDate;
  });
};
