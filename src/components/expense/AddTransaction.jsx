import React, { useContext, useState } from "react";
import { globalData } from "../../context/GlobalContext";

const AddTransaction = () => {
  const { addTransaction, theme } = useContext(globalData);

  const [text, setText] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("expense");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!text.trim() || amount <= 0) {
      alert("Please enter valid description and amount");
      return;
    }

    const newObj = {
      id: Date.now(),
      text,
      amount: type === "income" ? +amount : -amount,
    };

    addTransaction(newObj);

    setText("");
    setAmount("");
  };

  return (
    <div className={`p-4 rounded-xl shadow space-y-3 ${theme === "dark"
      ? "bg-slate-800 border border-slate-700"
      : "bg-white border border-gray-200"}`}>
      <h3
  className={`text-xl font-semibold tracking-tight ${
    theme === "dark" ? "text-white" : "text-gray-900"
  }`}
>
  Add Transaction
</h3>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <div className="flex gap-4">
          <label className={`flex gap-1 items-center ${
  theme === "dark" ? "text-slate-300" : "text-gray-700"
}`}>
            <input
              type="radio"
              name="type"
              value="income"
              onChange={(e) => setType(e.target.value)}
            />
            Income
          </label>

          <label className={`flex gap-1 items-center ${
  theme === "dark" ? "text-slate-300" : "text-gray-700"
}`}>
            <input
              type="radio"
              name="type"
              value="expense"
              defaultChecked
              onChange={(e) => setType(e.target.value)}
            />
            Expense
          </label>
        </div>
        <input
          type="text"
          placeholder="Description"
          value={text}
          onChange={(e) => setText(e.target.value)}
          className={`p-2 rounded-lg border outline-none transition
            ${
              theme === "dark"
                ? "bg-slate-900 border-slate-700 text-white placeholder-slate-400 focus:border-indigo-500"
                : "bg-white border-gray-300 text-gray-900 placeholder-gray-400 focus:border-indigo-500"
            }`}
        />
        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className={`p-2 rounded-lg border outline-none transition
            ${
              theme === "dark"
                ? "bg-slate-900 border-slate-700 text-white placeholder-slate-400 focus:border-indigo-500"
                : "bg-white border-gray-300 text-gray-900 placeholder-gray-400 focus:border-indigo-500"
            }`}
        />
        <button
          type="submit"
          className="bg-indigo-500 hover:bg-indigo-600 text-white p-2 rounded-lg transition"

        >
          Add
        </button>
      </form>
    </div>
  );
};

export default AddTransaction;
