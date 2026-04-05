import React, { createContext, useCallback, useEffect, useState } from 'react';
import { mockTransactions } from '../data/mockData';

export const FinanceContext = createContext();

export const FinanceProvider = ({ children }) => {
  const [transactions, setTransactions] = useState([]);
  const [userRole, setUserRole] = useState('viewer'); // 'viewer' or 'admin'
  const [filters, setFilters] = useState({
    category: '',
    type: '',
    search: '',
  });
  const [sortBy, setSortBy] = useState('date-desc');
  const [darkMode, setDarkMode] = useState(false);

  // Initialize transactions from localStorage or mock data
  useEffect(() => {
    const savedTransactions = localStorage.getItem('transactions');
    const savedDarkMode = localStorage.getItem('darkMode');
    
    if (savedTransactions) {
      setTransactions(JSON.parse(savedTransactions));
    } else {
      setTransactions(mockTransactions);
    }

    if (savedDarkMode) {
      setDarkMode(JSON.parse(savedDarkMode));
    }
  }, []);

  // Save transactions to localStorage
  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions));
  }, [transactions]);

  // Save dark mode preference
  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const addTransaction = useCallback((newTransaction) => {
    const transaction = {
      ...newTransaction,
      id: Math.max(...transactions.map(t => t.id), 0) + 1,
      date: typeof newTransaction.date === 'string' 
        ? new Date(newTransaction.date)
        : newTransaction.date,
    };
    setTransactions([...transactions, transaction]);
    return transaction;
  }, [transactions]);

  const updateTransaction = useCallback((id, updatedData) => {
    setTransactions(
      transactions.map(t =>
        t.id === id
          ? {
              ...t,
              ...updatedData,
              date: typeof updatedData.date === 'string'
                ? new Date(updatedData.date)
                : updatedData.date,
            }
          : t
      )
    );
  }, [transactions]);

  const deleteTransaction = useCallback((id) => {
    setTransactions(transactions.filter(t => t.id !== id));
  }, [transactions]);

  const updateFilters = useCallback((newFilters) => {
    setFilters(prev => ({
      ...prev,
      ...newFilters,
    }));
  }, []);

  const clearFilters = useCallback(() => {
    setFilters({
      category: '',
      type: '',
      search: '',
    });
  }, []);

  const toggleDarkMode = useCallback(() => {
    setDarkMode(prev => !prev);
  }, []);

  const switchRole = useCallback((role) => {
    if (role === 'viewer' || role === 'admin') {
      setUserRole(role);
    }
  }, []);

  const value = {
    transactions,
    userRole,
    filters,
    sortBy,
    darkMode,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    updateFilters,
    clearFilters,
    setSortBy,
    toggleDarkMode,
    switchRole,
  };

  return (
    <FinanceContext.Provider value={value}>
      {children}
    </FinanceContext.Provider>
  );
};

export const useFinance = () => {
  const context = React.useContext(FinanceContext);
  if (!context) {
    throw new Error('useFinance must be used within FinanceProvider');
  }
  return context;
};
