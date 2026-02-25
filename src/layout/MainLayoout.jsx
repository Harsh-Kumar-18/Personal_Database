import Sidebar from "./Sidebar";
import Header from "./Header";
import { Outlet } from "react-router-dom";
import { useContext } from "react";
import { globalData } from "../context/GlobalContext";

const MainLayout = () => {
  const { theme } = useContext(globalData);

  return (
    <div className="flex min-h-screen">
      <Sidebar />

      <div
        className={`${
          theme === "dark"
            ? "bg-slate-950 text-slate-200"
            : "bg-gray-50 text-gray-900"
        } flex-1 flex flex-col`}
      >
        <Header />

        <main className="flex-1 p-6 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
