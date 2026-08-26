import { useState } from "react";

const TransactionForm = ({ onAddTransaction }) => {
  // {id, amount, description}

  const [formData, setFormData] = useState({ amount: "", description: "" });
  const handleSubmit = async (e) => {
    e.preventDefault();

    const transaction = {
      amount: Number(formData.amount),
      description: formData.description.trim(),
    };
    await onAddTransaction(transaction);
    setFormData({ amount: "", description: "" });
  };

  const onFormChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input
        type="number"
        name="amount"
        placeholder="Amount"
        required
        value={formData.amount}
        onChange={onFormChange}
      />
      <input
        type="text"
        name="description"
        placeholder="Description"
        required
        value={formData.description}
        onChange={onFormChange}
      />
      <button type="submit">Add</button>
    </form>
  );
};

export default TransactionForm;
