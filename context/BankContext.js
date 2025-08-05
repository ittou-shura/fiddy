import React, { createContext, useContext, useState } from 'react';

const BankContext = createContext();

export const BankProvider = ({ children }) => {
  const [transactions, setTransactions] = useState([
    { label: 'Salary', amount: 3000, date: 'Aug 1' },
    { label: 'Food', amount: -250, date: 'Aug 2' },
    { label: 'Travel', amount: -120, date: 'Aug 3' },
  ]);

  const addTransaction = (label, amount) => {
    const today = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }); // e.g. "Aug 4"
    const newTx = { label, amount, date: today };
    setTransactions(prev => [...prev, newTx]);
  };

  const currentBalance = transactions.reduce((sum, tx) => sum + tx.amount, 0);

  const balanceHistory = transactions.reduce((acc, tx) => {
    const last = acc.length ? acc[acc.length - 1].value : 0;
    acc.push({ date: tx.date, value: last + tx.amount });
    return acc;
  }, []);

  return (
    <BankContext.Provider value={{ transactions, addTransaction, currentBalance, balanceHistory }}>
      {children}
    </BankContext.Provider>
  );
};

export const useBank = () => useContext(BankContext);
