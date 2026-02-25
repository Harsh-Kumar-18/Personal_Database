import { useState, useContext } from "react";
import { globalData } from "../../context/GlobalContext";

const AddGoal = () => {

  const [text, setText] = useState("");
  const { addGoal, theme } = useContext(globalData);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!text) return;

    addGoal({
      id: Date.now(),
      text,
      done: false
    });

    setText("");
  };

  return (
    <form
  onSubmit={handleSubmit}
  className="flex gap-3 items-center"
>
  <input
    value={text}
    onChange={(e) => setText(e.target.value)}
    placeholder="Add daily goals..."
    className={`flex-1 px-3 py-2 rounded-lg border outline-none transition ${
      theme === "dark"
        ? "bg-slate-800 border-slate-700 text-slate-100 placeholder-slate-400 focus:border-indigo-500"
        : "bg-white border-gray-300 text-gray-800 placeholder-gray-400 focus:border-indigo-500"
    }`}
  />

  <button
    type="submit"
    className="px-4 py-2 rounded-lg bg-indigo-500 hover:bg-indigo-600 text-white font-medium transition shadow-sm"
  >
    Add
  </button>
</form>

  );
};

export default AddGoal;
