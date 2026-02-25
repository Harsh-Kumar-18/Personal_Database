import { useContext } from "react";
import AddTask from "../components/tasks/AddTask";
import TaskList from "../components/tasks/TaskList";
import { globalData } from "../context/GlobalContext";

const Tasks = () => {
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
      >Tasks</h2>
      <AddTask />
      <TaskList />
    </div>
  );
};

export default Tasks;
