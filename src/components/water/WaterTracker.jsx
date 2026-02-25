import { useContext, useState } from "react";
import { globalData } from "../../context/GlobalContext";
import { motion } from "framer-motion";

const WaterTracker = () => {

  const { water, addWater, resetWater, theme } =
    useContext(globalData);
  
  const [animateDrink, setAnimateDrink] = useState(false);  

  const target = 8;
  const percent = Math.min((water / target) * 100, 100);
  const remaining = Math.max(target - water, 0);

  const status =
    water >= target
      ? "Fully Hydrated 😎"
      : water >= 5
      ? "Almost There 💪"
      : "Drink More 😬";

  const handleAddWater = () => {
    addWater();
    setAnimateDrink(true);
    setTimeout(()=>{
      setAnimateDrink(false);
    }, 600);
  }    

  return (
    <div
  className={`p-6 rounded-2xl shadow mt-4 border space-y-5 ${
    theme === "dark"
      ? "bg-slate-800 border-slate-700"
      : "bg-white border-gray-200"
  }`}
>
  {/* Heading */}
  <h3
    className={`text-xl font-semibold ${
      theme === "dark" ? "text-slate-100" : "text-gray-800"
    }`}
  >
    Water Tracker 💧
  </h3>

  {/* Stats Grid */}
  <div className="grid grid-cols-2 gap-4 text-sm">
    <div
      className={`p-4 rounded-xl ${
        theme === "dark"
          ? "bg-slate-700"
          : "bg-gray-50"
      }`}
    >
      <p
        className={`text-sm ${
          theme === "dark"
            ? "text-slate-400"
            : "text-gray-500"
        }`}
      >
        Total
      </p>
      <p
        className={`text-lg font-semibold ${
          theme === "dark"
            ? "text-white"
            : "text-gray-800"
        }`}
      >
        {water} Glass
      </p>
    </div>

    <div
      className={`p-4 rounded-xl ${
        theme === "dark"
          ? "bg-slate-700"
          : "bg-gray-50"
      }`}
    >
      <p
        className={`text-sm ${
          theme === "dark"
            ? "text-slate-400"
            : "text-gray-500"
        }`}
      >
        Remaining
      </p>
      <p
        className={`text-lg font-semibold ${
          theme === "dark"
            ? "text-white"
            : "text-gray-800"
        }`}
      >
        {remaining}
      </p>
    </div>
  </div>

  {/* Status */}
  <p
    className={`text-sm font-medium ${
      theme === "dark"
        ? "text-indigo-400"
        : "text-indigo-600"
    }`}
  >
    {status}
  </p>

  {/* Progress */}
  <div
    className={`w-full h-3 rounded-full ${
      theme === "dark"
        ? "bg-slate-700"
        : "bg-gray-200"
    }`}
  >
    <div
      className="h-3 rounded-full bg-indigo-500 transition-all duration-500"
      style={{ width: `${percent}%` }}
    />
  </div>

  {/* Buttons */}
  <div className="flex gap-3">
    <button
      onClick={handleAddWater}
      className="px-4 py-2 rounded-lg bg-indigo-500 hover:bg-indigo-600 text-white font-medium transition shadow-sm"
    >
      +1 Glass
    </button>

    <button
      onClick={resetWater}
      className="px-4 py-2 rounded-lg font-medium transition bg-red-500 hover:bg-red-600 text-white"
    >
      Reset
    </button>
  </div>

  {/* Whale Animation */}
  <motion.div
    animate={
      animateDrink
        ? { scale: [1, 1.3, 1], rotate: [0, -10, 10, 0] }
        : { scale: 1, rotate: 0 }
    }
    transition={{ duration: 0.6 }}
    className="flex justify-center mt-8 text-8xl"
  >
    🐳
  </motion.div>
</div>

  );
};

export default WaterTracker;

