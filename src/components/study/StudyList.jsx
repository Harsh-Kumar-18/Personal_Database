import { useContext } from "react";
import { globalData } from "../../context/GlobalContext";

const StudyList = () => {
  const { study, deleteStudy, theme } = useContext(globalData);

  return (
    <div className="mt-4 space-y-3">
      {study.length === 0 && (
        <p
          className={`${theme === "dark" ? "text-slate-400" : "text-gray-500"}`}
        >
          No study sessions yet
        </p>
      )}

      {study.map((item) => (
        <div
          key={item.id}
          className={`flex justify-between items-center p-3 rounded-xl shadow-sm transition hover:scale-[1.02] ${
            theme === "dark"
              ? "bg-slate-700 border border-slate-600"
              : "bg-gray-100 border border-gray-200"
          }`}
        >
          {/* Left content */}
          <div className="flex flex-col gap-1 text-sm">
            <span
              className={`font-medium ${
                theme === "dark" ? "text-indigo-400" : "text-indigo-600"
              }`}
            >
              {item.subject}
            </span>

            <span
              className={`text-xs ${
                theme === "dark" ? "text-slate-400" : "text-gray-500"
              }`}
            >
              {item.date}
            </span>
          </div>

          {/* Right side */}
          <div className="flex items-center gap-3">
            <span
              className={`font-semibold ${
                theme === "dark" ? "text-slate-100" : "text-gray-800"
              }`}
            >
              {item.hours} hr
            </span>

            <button
              onClick={() => deleteStudy(item.id)}
              className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg text-sm transition"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StudyList;
