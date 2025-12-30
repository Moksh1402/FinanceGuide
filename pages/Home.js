import React, { useState, useEffect } from "react";

export default function Home() {
  const [transactions, setTransactions] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [newTransaction, setNewTransaction] = useState({
    type: "earned",
    reason: "",
    amount: "",
    datetime: new Date().toISOString().slice(0, 16), // YYYY-MM-DDTHH:mm
  });

  // Load transactions from localStorage
  useEffect(() => {
    const data = localStorage.getItem("transactions");
    if (data) {
      setTransactions(JSON.parse(data));
    }
  }, []);

  // Calculate totals
  const totalEarned = transactions
    .filter((t) => t.type === "earned")
    .reduce((acc, t) => acc + parseFloat(t.amount), 0);
  const totalInvested = transactions
    .filter((t) => t.type === "invested")
    .reduce((acc, t) => acc + parseFloat(t.amount), 0);
  const totalSpent = transactions
    .filter((t) => t.type === "spent")
    .reduce((acc, t) => acc + parseFloat(t.amount), 0);

  const moneyLeft = totalEarned - totalInvested - totalSpent;

  // Handle form changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewTransaction({ ...newTransaction, [name]: value });
  };

  // Add new transaction
  const handleAddTransaction = (e) => {
    e.preventDefault();
    const updated = [
      ...transactions,
      { ...newTransaction, id: Date.now() },
    ];
    setTransactions(updated);
    localStorage.setItem("transactions", JSON.stringify(updated));
    setShowModal(false);
    setNewTransaction({
      type: "earned",
      reason: "",
      amount: "",
      datetime: new Date().toISOString().slice(0, 16),
    });
  };

  // Last 3 transactions
  const lastThree = [...transactions].reverse().slice(0, 3);

  return (
    <div className="container">
      <h2 className="text-3xl font-bold text-blue-600 mb-6">Dashboard</h2>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-6 mb-8">
        <div className="card">
          <h3>Total Earned</h3>
          <p>₹{totalEarned}</p>
        </div>
        <div className="card">
          <h3>Total Invested</h3>
          <p>₹{totalInvested}</p>
        </div>
        <div className="card">
          <h3>Total Spent</h3>
          <p>₹{totalSpent}</p>
        </div>
        <div className="card">
          <h3>Money Left</h3>
          <p>₹{moneyLeft}</p>
        </div>
      </div>

      {/* Last 3 Transactions */}
      <div className="mb-6">
        <h3 className="text-xl font-semibold text-blue-700 mb-3">
          Last 3 Transactions
        </h3>
        {lastThree.length === 0 ? (
          <p>No transactions yet.</p>
        ) : (
          <table className="rounded-lg overflow-hidden shadow-md">
            <thead>
              <tr>
                <th>Type</th>
                <th>Reason</th>
                <th>Amount</th>
                <th>Date & Time</th>
              </tr>
            </thead>
            <tbody>
              {lastThree.map((t) => (
                <tr key={t.id}>
                  <td className="capitalize">{t.type}</td>
                  <td>{t.reason}</td>
                  <td>₹{t.amount}</td>
                  <td>{new Date(t.datetime).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Add Transaction Button */}
      <button
        className="bg-primary-blue hover:bg-primary-dark text-white font-semibold py-2 px-4 rounded-lg transition"
        onClick={() => setShowModal(true)}
      >
        + Add Transaction
      </button>

      {/* Add Transaction Modal */}
      {showModal && (
        <div className="modal-bg">
          <div className="modal">
            <h3 className="text-blue-600 font-bold text-xl mb-4">
              Add Transaction
            </h3>
            <form onSubmit={handleAddTransaction}>
              <select
                name="type"
                value={newTransaction.type}
                onChange={handleChange}
                className="border p-2 w-full rounded mb-3"
              >
                <option value="earned">Earned</option>
                <option value="invested">Invested</option>
                <option value="spent">Spent</option>
              </select>
              <input
                type="text"
                name="reason"
                value={newTransaction.reason}
                onChange={handleChange}
                placeholder="Reason"
                className="border p-2 w-full rounded mb-3"
                required
              />
              <input
                type="number"
                name="amount"
                value={newTransaction.amount}
                onChange={handleChange}
                placeholder="Amount"
                className="border p-2 w-full rounded mb-3"
                required
              />
              <input
                type="datetime-local"
                name="datetime"
                value={newTransaction.datetime}
                onChange={handleChange}
                className="border p-2 w-full rounded mb-4"
                required
              />
              <div className="flex justify-between">
                <button type="submit">Add</button>
                <button
                  type="button"
                  className="bg-gray-300 text-gray-700 hover:bg-gray-400"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
