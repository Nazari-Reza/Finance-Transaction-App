import { useEffect } from "react";

function TransactionsList() {
  useEffect(() => {
    loadTransactions();

    // on network state change, call a function to handle it
  }, []);

  const loadTransactions = async () => {
    // load data from server (json server) or indexedDB on different conditions
  };

  const syncTransactions = async () => {
    // sync offline and online data if network gets back online
  };

  const handleAddTransaction = async (newTransaction) => {
    // add new transaction to state
    // repeated transaction is not allowed
    // save data in correct storage (online / offline)
    // consider updating cache data when network is online
  };

  return (
    <div className="container">
      {/* TransactionForm component here */}
      <ul className="row">
        {/* "No Result Found" message  */}

        {/* {transactions.map((transaction, index) => (
          <li className="row-item" key={index}>
            <p>amount : {transaction.amount}</p>
            <p>description : {transaction.description}</p>
          </li>
        ))} */}
      </ul>
    </div>
  );
}

export default TransactionsList;
