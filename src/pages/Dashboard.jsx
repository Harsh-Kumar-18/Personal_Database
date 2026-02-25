import { useContext } from "react";
import { globalData } from "../context/GlobalContext";

import Balance from "../components/expense/Balance";
import IncomeExpense from "../components/expense/IncomeExpense";
import TransactionList from "../components/expense/TransactionList";
import AddTransaction from "../components/expense/AddTransaction";

import Tasks from "../pages/Tasks";
import Goals from "../pages/Goals";
import Study from "../pages/Study";

import DashboardStats from "../components/dashboardstats/DashBoardStats";
import WaterTracker from "../components/water/WaterTracker";

const Dashboard = () => {
  const { theme } = useContext(globalData);

  const pageBg =
    theme === "dark"
      ? "bg-slate-950 text-gray-700"
      : "bg-gray-50 text-slate-700";

  const cardBg =
    theme === "dark"
      ? "bg-slate-900 border border-slate-800"
      : "bg-white border border-gray-200";

  return (
    <div
      className={`${pageBg} space-y-6 h-[calc(100vh-110px)] mb-4 overflow-y-auto no-scrollbar p-4`}
    >
      {/* 🔥 TOP STATS */}
      <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-4">
        <Balance />
        <IncomeExpense />
        <DashboardStats />
      </div>

      {/* 💰 EXPENSE SECTION */}
      <div className={`${cardBg} p-4 rounded-2xl shadow space-y-4`}>
        <h2 className="text-xl font-bold border-b pb-2 border-slate-200 dark:border-slate-700 text-violet-400">
          💰 Expense Manager
        </h2>

        <AddTransaction />
        <TransactionList />
      </div>

      {/* ✅ TASK + GOAL SECTION */}
      <div className="grid md:grid-cols-2 gap-4">
        <div className={`${cardBg} p-4 rounded-2xl shadow`}>
          <h2 className="text-lg font-bold mb-3 text-emerald-400">✅ Tasks</h2>
          <Tasks />
        </div>

        <div className={`${cardBg} p-4 rounded-2xl shadow`}>
          <h2 className="text-lg font-bold mb-3 text-sky-400">🎯 Goals</h2>
          <Goals />
        </div>
      </div>

      {/* 💧 STUDY + WATER */}
      <div className="grid md:grid-cols-2 gap-4">
        <div className={`${cardBg} p-4 rounded-2xl shadow`}>
          <h2 className="text-lg font-bold mb-3 text-rose-400">
            💧 Water Tracker
          </h2>
          <WaterTracker />
        </div>

        <div className={`${cardBg} p-4 rounded-2xl shadow`}>
          <h2 className="text-lg font-bold mb-3 text-indigo-400">
            📚 Study Tracker
          </h2>
          <Study />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
