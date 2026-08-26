import { useEffect, useState } from "react";
import TransactionForm from "./TransactionForm";

import { getServerTransactions, sendTransactionToServer } from "../api";

import {
  saveDBTransaction,
  getDBTransactions,
  deleteDBTransaction,
} from "../indexedDB";

import { addItemToCache } from "../serviceWorkerRegistration";

function TransactionsList() {
  const [transactions, setTransactions] = useState([]);

  const isDuplicate = (transaction, list) => {
    return list.some(
      (item) =>
        Number(item.amount) === Number(transaction.amount) &&
        item.description.trim() === transaction.description.trim(),
    );
  };

  useEffect(() => {
    loadTransactions();

    const handleOnline = async () => {
      await syncTransactions();
      await loadTransactions();
    };

    window.addEventListener("online", handleOnline);

    return () => {
      window.removeEventListener("online", handleOnline);
    };
  }, []);

  const loadTransactions = async () => {
    if (navigator.onLine) {
      const serverTransactions = await getServerTransactions();

      if (serverTransactions !== "Failed to fetch") {
        setTransactions(serverTransactions);

        serverTransactions.forEach((transaction) => {
          addItemToCache(transaction);
        });

        return;
      }
    }

    const dbTransactions = await getDBTransactions();

    if (dbTransactions !== "Failed to fetch") {
      setTransactions(dbTransactions);
    }
  };

  const syncTransactions = async () => {
    if (!navigator.onLine) {
      return;
    }

    const dbTransactions = await getDBTransactions();

    if (dbTransactions === "Failed to fetch" || dbTransactions.length === 0) {
      return;
    }

    const serverTransactions = await getServerTransactions();

    if (serverTransactions === "Failed to fetch") {
      return;
    }

    for (const transaction of dbTransactions) {
      if (isDuplicate(transaction, serverTransactions)) {
        await deleteDBTransaction(transaction.id);
        continue;
      }

      const savedTransaction = await sendTransactionToServer(transaction);

      if (savedTransaction !== "Failed to save") {
        serverTransactions.push(savedTransaction);

        await deleteDBTransaction(transaction.id);

        addItemToCache(savedTransaction);
      }
    }
  };

  const handleAddTransaction = async (newTransaction) => {
    if (isDuplicate(newTransaction, transactions)) {
      return;
    }

    const transaction = {
      ...newTransaction,
      id: crypto.randomUUID(),
    };

    if (navigator.onLine) {
      const savedTransaction = await sendTransactionToServer(transaction);

      if (savedTransaction !== "Failed to save") {
        setTransactions((prev) => [...prev, savedTransaction]);

        addItemToCache(savedTransaction);

        return;
      }
    }

    const result = await saveDBTransaction(transaction);

    if (result === true) {
      setTransactions((prev) => [...prev, transaction]);
    }
  };

  return (
    <div className="container">
      <TransactionForm onAddTransaction={handleAddTransaction} />

      <ul className="row">
        {transactions.length === 0 ? (
          <li>No Result Found</li>
        ) : (
          transactions.map((transaction) => (
            <li className="row-item" key={transaction.id}>
              <p>amount : {transaction.amount}</p>
              <p>description : {transaction.description}</p>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}

export default TransactionsList;
