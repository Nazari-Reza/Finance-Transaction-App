const TransactionForm = ({ onAddTransaction }) => {
  // {id, amount, description}

  const handleSubmit = async (e) => {
    // on submit call proper callback
  };

  const onFormChange = (e) => {
    // you code here
  };

  return (
    <form className="form">
      <input type="number" name="amount" placeholder="Amount" required />
      <input
        type="text"
        name="description"
        placeholder="Description"
        required
      />
      <button type="submit">Add</button>
    </form>
  );
};

export default TransactionForm;
