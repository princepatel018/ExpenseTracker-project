import React, { createContext, useState, useContext } from 'react';

const TransactionContext = createContext();

export const TransactionProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [transactions, setTransactions] = useState([
    {
      id: '1',
      date: '2025-10-25',
      amount: '150.00',
      description: 'Grocery Shopping',
      location: 'Walmart',
      type: 'Debit',
      category: 'Shopping'
    },
    {
      id: '2',
      date: '2025-10-26',
      amount: '2500.00',
      description: 'Monthly Salary',
      location: 'Bank Transfer',
      type: 'Credit',
      category: 'Income'
    },
    {
      id: '3',
      date: '2025-10-28',
      amount: '45.50',
      description: 'Gas Station',
      location: 'Shell',
      type: 'Debit',
      category: 'Travel'
    }
  ]);

  const addTransaction = (transaction) => {
    const newTransaction = {
      id: Date.now().toString(),
      ...transaction
    };
    setTransactions([newTransaction, ...transactions]);
  };

  const login = (username, password) => {
    if (username === 'admin' && password === 'admin') {
      setIsAuthenticated(true);
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAuthenticated(false);
  };

  return (
    <TransactionContext.Provider
      value={{
        isAuthenticated,
        transactions,
        addTransaction,
        login,
        logout
      }}
    >
      {children}
    </TransactionContext.Provider>
  );
};

export const useTransaction = () => {
  const context = useContext(TransactionContext);
  if (!context) {
    throw new Error('useTransaction must be used within TransactionProvider');
  }
  return context;
};