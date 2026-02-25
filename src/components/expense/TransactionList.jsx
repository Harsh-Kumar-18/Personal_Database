import React, { useContext } from "react";
import { globalData } from "../../context/GlobalContext";

const TransactionList = () => {
  const { transactions, deleteTransaction, theme } = useContext(globalData);

  if (transactions.length === 0) {
    return <p className="text-sm text-gray-400 mt-4">No Transactions 😴</p>;
  }

  return (
    <div
      className={`shadow-sm rounded-xl p-4 space-y-3 ${
        theme === "dark"
          ? "bg-slate-800 border border-slate-700"
          : "bg-white border border-gray-200"
      }`}
    >
      <h2
        className={`text-xl font-semibold tracking-tight ${
          theme === "dark" ? "text-white" : "text-gray-800"
        }`}
      >
        Transactions
      </h2>

      <p
        className={`mb-3 ${
          theme === "dark" ? "text-slate-400" : "text-gray-500"
        }`}
      >
        Your recent income and expenses
      </p>

      {transactions.map((item) => {
        const amountColor = item.amount > 0 ? "text-green-500" : "text-red-500";

        return (
          <div
            key={item.id}
            className={`flex justify-between items-center p-3 rounded-lg hover:scale-[1.02] transition ${
              theme === "dark"
                ? "bg-slate-700 border border-slate-600"
                : "bg-gray-100 border border-gray-200"
            }`}
          >
            <div>
              <p
                className={`font-medium ${
                  theme === "dark" ? "text-white" : "text-gray-800"
                }`}
              >
                {item.text}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <span className={`font-semibold ${amountColor}`}>
                ₹ {item.amount}
              </span>

              <button
                onClick={() => {
                  if (window.confirm("Delete this item?")) {
                    deleteTransaction(item.id);
                  }
                }}
                className="bg-red-500 hover:bg-red-600 text-white px-2 py-1 rounded-lg text-xs"
              >
                X
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default TransactionList;
