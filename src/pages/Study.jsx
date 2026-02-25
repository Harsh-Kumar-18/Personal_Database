import AddStudy from "../components/study/AddStudy";
import StudyList from "../components/study/StudyList";
import StudyChart from "../components/study/StudyChart";
import { useContext } from "react";
import { globalData } from "../context/GlobalContext";

const Study = () => {
  const { theme } = useContext(globalData);
  return (
    <div className={`p-4 rounded-2xl shadow ${
      theme === "dark"
        ? "bg-slate-800 border border-slate-700"
        : "bg-white border border-gray-200"
    }`}>
      <h2
        className={`text-xl font-semibold tracking-tight mb-4 ${
          theme === "dark" ? "text-slate-100" : "text-gray-900"
        }`}
      >Study Tracker</h2>
      <AddStudy />
      <StudyList />
      <StudyChart />
    </div>
  );
};

export default Study;
