import React, { useContext } from "react";
import { globalData } from "../../context/GlobalContext";

const Balance = () => {
  const { transactions, theme } = useContext(globalData);

  const balance = transactions.reduce(
    (acc, item) => acc + item.amount,
    0
  );

  const displayBalance =
    transactions.length === 0
      ? "No Balance 😁"
      : `₹ ${balance}`;

  const color =
    balance > 0
      ? "text-green-500"
      : balance < 0
      ? "text-red-500"
      : "text-gray-400";

  return (
    <div className={`p-5 rounded-xl shadow-sm ${theme === "dark"
      ? "bg-slate-800 border border-slate-700"
      : "bg-white border border-gray-200"}`}>
      <p className="text-sm text-gray-500 dark:text-gray-400">
        Current Balance
      </p>

      <h2 className={`text-2xl font-bold mt-1 ${color}`}>
        {displayBalance}
      </h2>
    </div>
  );
};

export default Balance;

