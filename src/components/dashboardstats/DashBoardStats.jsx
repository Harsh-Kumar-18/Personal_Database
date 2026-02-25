import { useContext } from "react";
import { globalData } from "../../context/GlobalContext";
import { motion } from "framer-motion";

const DashboardStats = () => {
  const { tasks, goals, water, study, theme } = useContext(globalData);

  const completedTasks = tasks.filter((task) => task.completed).length;
  const completedGoals = goals.filter((goal) => goal.done).length;
  const today = new Date().toISOString().slice(0, 10);

  const todayStudy = study
    .filter((item) => item.date === today)
    .reduce((acc, item) => acc + item.hours, 0);

  const calculateStreak = (study) => {

    const validDays = [...study]
      .filter(item => item.hours > 3)
      .sort((a, b) => new Date(b.date) - new Date(a.date));
  
    let streak = 0;
  
    for (let i = 0; i < validDays.length; i++) {
  
      if (i === 0) {
        streak++;
        continue;
      }
  
      const prev = new Date(validDays[i - 1].date);
      const curr = new Date(validDays[i].date);
  
      const diff =
        (prev - curr) / (1000 * 60 * 60 * 24);
  
      if (diff === 1) {
        streak++;
      } else {
        break;
      }
    }
  
    return streak;
  };

  const studyDays = calculateStreak(study);

  const Card = ({ title, value }) => (
    <div className={`p-3 rounded-lg shadow-sm text-center items-center ${theme === "dark"
      ? "bg-slate-800 border border-slate-700 text-white"
      : "bg-white border border-gray-200"}`}>
      <p className="text-[16px] font-medium text-blue-600">{title}</p>
      <h3 className="text-[16px] font-bold">{value}</h3>
    </div>
  );


  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-5"
    >
      <Card title="Tasks Done" value={completedTasks} />
      <Card title="Goals Done" value={completedGoals} />
      <Card title="Water" value={`${water} Glass`} />
      <Card title="Study Today" value={`${todayStudy} hr`} />
      <Card title="Study Streak" value={`${studyDays} days`} />
    </motion.div>
  );
};

export default DashboardStats;
