import React, { useContext, useState } from "react";
import { NavLink } from "react-router-dom";
import { globalData } from "../context/GlobalContext";

const Sidebar = () => {
  const { theme } = useContext(globalData);
  const [isOpen, setIsOpen] = useState(false); // mobile toggle

  return (
    <>
      {/* Hamburger button - visible on mobile */}
      <button
        className="md:hidden fixed top-4 left-4 z-50 font-semibold py-1 px-3 bg-violet-500 text-white rounded"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? "X" : "☰"}
      </button>

      {/* Sidebar */}
      <div
        className={`
          fixed top-0 left-0 h-full transition-transform duration-300 z-40
          w-60 p-5 shadow-lg
          ${
            theme === "dark"
              ? "bg-slate-800 text-slate-200"
              : "bg-white text-slate-700"
          }
          ${isOpen ? "translate-x-0" : "-translate-x-full"} 
          md:translate-x-0 md:relative md:h-auto
        `}
      >
        <h1 className="font-bold text-xl mb-6 text-violet-500 text-center">
          Productivity
        </h1>

        <ul className="space-y-2">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `block p-2 rounded-lg transition ${
                isActive
                  ? "bg-violet-400 text-white"
                  : theme === "dark"
                  ? "hover:bg-slate-700"
                  : "hover:bg-gray-100"
              }`
            }
            onClick={() => setIsOpen(false)} // close menu on mobile
          >
            Dashboard
          </NavLink>

          <NavLink
            to="/expenses"
            className={({ isActive }) =>
              `block p-2 rounded-lg transition ${
                isActive
                  ? "bg-red-400 text-white"
                  : theme === "dark"
                  ? "hover:bg-slate-700"
                  : "hover:bg-gray-100"
              }`
            }
            onClick={() => setIsOpen(false)}
          >
            Expenses
          </NavLink>

          <NavLink
            to="/tasks"
            className={({ isActive }) =>
              `block p-2 rounded-lg transition ${
                isActive
                  ? "bg-green-400 text-white"
                  : theme === "dark"
                  ? "hover:bg-slate-700"
                  : "hover:bg-gray-100"
              }`
            }
            onClick={() => setIsOpen(false)}
          >
            Tasks
          </NavLink>

          <NavLink
            to="/goals"
            className={({ isActive }) =>
              `block p-2 rounded-lg transition ${
                isActive
                  ? "bg-orange-400 text-white"
                  : theme === "dark"
                  ? "hover:bg-slate-700"
                  : "hover:bg-gray-100"
              }`
            }
            onClick={() => setIsOpen(false)}
          >
            Goals
          </NavLink>

          <NavLink
            to="/water"
            className={({ isActive }) =>
              `block p-2 rounded-lg transition ${
                isActive
                  ? "bg-cyan-600 text-white"
                  : theme === "dark"
                  ? "hover:bg-slate-700"
                  : "hover:bg-gray-100"
              }`
            }
            onClick={() => setIsOpen(false)}
          >
            Water Tracker
          </NavLink>

          <NavLink
            to="/study"
            className={({ isActive }) =>
              `block p-2 rounded-lg transition ${
                isActive
                  ? "bg-indigo-600 text-white"
                  : theme === "dark"
                  ? "hover:bg-slate-700"
                  : "hover:bg-gray-100"
              }`
            }
            onClick={() => setIsOpen(false)}
          >
            Study
          </NavLink>
        </ul>
      </div>
    </>
  );
};

export default Sidebar;
