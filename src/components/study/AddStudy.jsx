import { useState, useContext } from "react";
import { globalData } from "../../context/GlobalContext";

const AddStudy = () => {
  const [hours, setHours] = useState("");
  const [subject, setSubject] = useState("");
  const { addStudy, theme } = useContext(globalData);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!hours) return;

    addStudy({
      id: Date.now(),
      hours: Number(hours),
      date: new Date().toISOString().slice(0, 10),
      subject: subject || "General",
    });

    setHours("");
    setSubject("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-3 mt-4"
    >
      {/* Subject Input */}
      <input
        type="text"
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
        placeholder="Enter subject"
        className={`px-3 py-2 rounded-lg border outline-none transition ${
          theme === "dark"
            ? "bg-slate-800 border-slate-700 text-slate-100 placeholder-slate-400 focus:border-indigo-500"
            : "bg-white border-gray-300 text-gray-800 placeholder-gray-400 focus:border-indigo-500"
        }`}
      />

      {/* Hours Input */}
      <input
        type="number"
        value={hours}
        onChange={(e) => setHours(e.target.value)}
        placeholder="Study hours today..."
        className={`px-3 py-2 rounded-lg border outline-none transition ${
          theme === "dark"
            ? "bg-slate-800 border-slate-700 text-slate-100 placeholder-slate-400 focus:border-indigo-500"
            : "bg-white border-gray-300 text-gray-800 placeholder-gray-400 focus:border-indigo-500"
        }`}
      />

      {/* Button */}
      <button
        type="submit"
        className="py-2 rounded-lg bg-indigo-500 hover:bg-indigo-600 text-white font-medium transition shadow-sm"
      >
        Add Study Session
      </button>
    </form>
  );
};

export default AddStudy;

