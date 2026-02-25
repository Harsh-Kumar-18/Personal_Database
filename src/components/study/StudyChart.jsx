import { useContext } from "react";
import { globalData } from "../../context/GlobalContext";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
  ResponsiveContainer
} from "recharts";

const StudyChart = () => {

  const { study } = useContext(globalData);

  if (!study || study.length === 0) {
    return null;
  }

  // 🎨 subject colors
  const subjectColors = [
    "#4CAF50",
    "#2196F3",
    "#FF9800",
    "#E91E63",
    "#9C27B0",
    "#00BCD4",
    "#FFC107",
  ];;

  return (
    <div className="w-full h-64 mt-4">

      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={study}>

          <XAxis dataKey="subject" />
          <YAxis />
          <Tooltip />

          <Bar dataKey="hours">
            {study.map((entry, index) => (
              <Cell
                key={index}
                fill={subjectColors[index % subjectColors.length]}
              />
            ))}
          </Bar>

        </BarChart>
      </ResponsiveContainer>

    </div>
  );
};

export default StudyChart;

