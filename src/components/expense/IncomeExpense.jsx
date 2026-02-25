import React, { useContext } from "react";
import { globalData } from "../../context/GlobalContext";

const IncomeExpense = () => {
  const { transactions, theme } = useContext(globalData);

  const amounts = transactions.map((item) => item.amount);

  const income = amounts
    .filter((amount) => amount > 0)
    .reduce((acc, item) => acc + item, 0);

  const expense = amounts
    .filter((amount) => amount < 0)
    .reduce((acc, item) => acc + item, 0);

  return (
    <div className="grid grid-cols-2 gap-3">
      {/* Income Card */}
      <div className={`bg-green-100 p-4 rounded-xl shadow text-center ${theme === "dark"
      ? "bg-slate-800 border border-slate-700"
      : "bg-white border border-gray-200"}`}>
        <p className="text-sm text-emerald-500">Income</p>

        <h2 className="text-xl font-bold text-emerald-500">₹{income}</h2>
      </div>

      {/* Expense Card */}
      <div className={`bg-green-100 p-4 rounded-xl shadow text-center ${theme === "dark"
      ? "bg-slate-800 border border-slate-700"
      : "bg-white border border-gray-200"}`}>
        <p className="text-sm text-red-500">Expense</p>

        <h2 className="text-xl font-bold text-red-500">₹{Math.abs(expense)}</h2>
      </div>
    </div>
  );
};

export default IncomeExpense;
