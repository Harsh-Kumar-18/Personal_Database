import { useContext } from "react";
import { globalData } from "../../context/GlobalContext";

const TaskList = () => {
  const { tasks, deleteTask, toggleTask, theme } =
    useContext(globalData);

  return (
    <div className="mt-4 space-y-3">

      {tasks.length === 0 && (
        <p
          className={` ${
            theme === "dark" ? "text-slate-400" : "text-gray-500"
          }`}
        >
          No tasks yet
        </p>
      )}

      {tasks.map(task => (
        <div
          key={task.id}
          className={`flex justify-between items-center p-3 rounded-lg shadow-sm transition ${
            theme === "dark"
              ? "bg-slate-700 border border-slate-600"
              : "bg-gray-100 border border-gray-200"
          }`}
        >

          <span
            onClick={() => toggleTask(task.id)}
            className={`cursor-pointer font-medium ${
              task.completed
                ? "line-through opacity-70"
                : ""
            } ${
              theme === "dark"
                ? "text-white"
                : "text-gray-800"
            }`}
          >
            {task.text}
          </span>

          <button
            onClick={() => deleteTask(task.id)}
            className="bg-red-500 hover:bg-red-600 text-white text-sm px-3 py-1 rounded-md transition"
          >
            Delete
          </button>

        </div>
      ))}

    </div>
  );
};

export default TaskList;
