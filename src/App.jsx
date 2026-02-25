import GlobalContext from "./context/GlobalContext";
import MainLayout from "./layout/MainLayoout";
import Dashboard from "./pages/Dashboard";
import Tasks from "./pages/Tasks";
import Goals from "./pages/Goals";
import WaterTracker from "./components/water/WaterTracker";
import Study from "./pages/Study";

import { BrowserRouter, Routes, Route } from "react-router-dom";
import AddTransaction from "./components/expense/AddTransaction";
import TransactionList from "./components/expense/TransactionList";

function App() {
  return (
    <GlobalContext>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<Dashboard />} />
            <Route
              path="expenses"
              element={
                <div className="flex flex-col gap-5">
                  <AddTransaction />
                  <TransactionList />
                </div>
              }
            />
            <Route path="tasks" element={<Tasks />} />
            <Route path="goals" element={<Goals />} />
            <Route path="water" element={<WaterTracker />} />
            <Route path="study" element={<Study />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </GlobalContext>
  );
}

export default App;
