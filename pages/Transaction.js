import React, { useState, useEffect } from "react";
import { Line } from "react-chartjs-2";
import { Chart as ChartJS } from "chart.js/auto";

export default function Transactions() {
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    const data = localStorage.getItem("transactions");
    if (data) setTransactions(JSON.parse(data));
  }, []);

  // Filter by type
  const earned = transactions.filter((t) => t.type === "earned");
  const invested = transactions.filter((t) => t.type === "invested");
  const spent = transactions.filter((t) => t.type === "spent");

  // Group by month for charts
  const getMonthlyData = (list) => {
    const monthNames = [
      "Jan", "Feb", "Mar", "Apr", "May", "Jun",
      "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
    ];
    const result = Array(12).fill(0);
    list.forEach((t) => {
      const month = new Date(t.datetime).getMonth();
      result[month] += parseFloat(t.amount);
    });
    return { labels: monthNames, data: result };
  };

  const earnedData = getMonthlyData(earned);
  const investedData = getMonthlyData(invested);
  const spentData = getMonthlyData(spent);

  const chartConfig = (data, label, color) => ({
    labels: data.labels,
    datasets: [
      {
        label: label,
        data: data.data,
        fill: true,
        backgroundColor: color + "33", // transparent fill
        borderColor: color,
        tension: 0.3,
      },
    ],
  });

  const renderTable = (list, title) => (
    <div className="mb-8">
      <h3 className="text-xl font-semibold text-blue-700 mb-3">{title}</h3>
      {list.length === 0 ? (
        <p>No transactions yet.</p>
      ) : (
        <table className="rounded-lg overflow-hidden shadow-md">
          <thead>
            <tr>
              <th>Reason</th>
              <th>Amount</th>
              <th>Date & Time</th>
            </tr>
          </thead>
          <tbody>
            {list.map((t) => (
              <tr key={t.id}>
                <td>{t.reason}</td>
                <td>₹{t.amount}</td>
                <td>{new Date(t.datetime).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );

  return (
    <div className="container">
      <h2 className="text-3xl font-bold text-blue-600 mb-6">Transactions</h2>

      {/* Charts */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="card">
          <h3 className="text-blue-600 font-semibold mb-3">Earned (Monthly)</h3>
          <Line data={chartConfig(earnedData, "Earned", "#007bff")} />
        </div>
        <div className="card">
          <h3 className="text-blue-600 font-semibold mb-3">Invested (Monthly)</h3>
          <Line data={chartConfig(investedData, "Invested", "#22c55e")} />
        </div>
        <div className="card">
          <h3 className="text-blue-600 font-semibold mb-3">Spent (Monthly)</h3>
          <Line data={chartConfig(spentData, "Spent", "#f43f5e")} />
        </div>
      </div>

      {/* Transaction Tables */}
      {renderTable(earned, "Earned History")}
      {renderTable(invested, "Invested History")}
      {renderTable(spent, "Spent History")}
    </div>
  );
}
