import { useContext } from "react";
import { globalData } from "../context/GlobalContext";
import { useLocation } from "react-router-dom";


const Header = () => {
  const { theme, toggleTheme } = useContext(globalData);
  const location = useLocation();

  const getTitle = () => {
    switch (location.pathname) {
      case "/":
        return "Dashboard";
      case "/expenses":
        return "Expense Tracker";  
      case "/study":
        return "Study";
      case "/water":
        return "Water Tracker";
      case "/goals":
        return "Daily Goals";
      case "/tasks":
        return "Tasks";
      default:
        return "Dashboard";
    }
  };

  const messages = [
    "Stay Consistent 🔥",
    "Small Steps Big Results 🚀",
    "No Zero Days ⚡",
    "Discipline = Freedom 😎",
    "Day One Or One Day 🤨",
    "Now Or Never 😤",
    "Alone With Yourself 👻",
  ];

  const randomMsg = messages[Math.floor(Math.random() * messages.length)];

  return (
    <div
      className={`shadow py-3 flex flex-col px-15 sm:flex-row sm:justify-around sm:px-6 sm:items-center sm:gap-0 transition-all duration-300
      ${
        theme === "dark"
    ? "bg-slate-900 border-b border-slate-800"
    : "bg-white border-b border-gray-200"
      }`}
    >
      {/* Left: Title */}
      <h1
  className="font-semibold text-lg text-violet-500 text-center"
>
  {getTitle()}
</h1>

      {/* Center: Random message */}
      <div
        className="px-1 py-2 rounded-lg font-medium text-rose-500
        backdrop-blur-sm text-center"
      >
        {randomMsg}
      </div>

      {/* Right: Theme toggle */}
      <button
        onClick={toggleTheme}
        className="px-4 py-2 rounded-lg font-medium
bg-indigo-600 hover:bg-indigo-700
text-white transition duration-200 shadow-sm cursor-pointer"
      >
        {theme === "light" ? "🌙 Dark" : "☀️ Light"}
      </button>
    </div>
  );
};

export default Header;
