import { createContext, useEffect, useReducer } from "react";
import AppReducer from "../reducer/AppReducer";

export const globalData = createContext();

const localData = JSON.parse(localStorage.getItem("dashboardData"));

const initialState = localData || {
  theme: "light",
  transactions: [],
  tasks: [],
  goals: [],
  water: 0,
  study: []
};

const GlobalContext = ({ children }) => {
  const [state, dispatch] = useReducer(AppReducer, initialState);

  const addTransaction = (transaction) => {
    dispatch({
      type: "ADD_TRANSACTION",
      payload: transaction,
    });
  };

  const deleteTransaction = (id) => {
    dispatch({
      type: "DELETE_TRANSACTION",
      payload: id,
    });
  };
  
  const addTask = (task) => {
    dispatch({
      type: "ADD_TASK",
      payload: task
    });
  };
  
  const deleteTask = (id) => {
    dispatch({
      type: "DELETE_TASK",
      payload: id
    });
  };
  
  const toggleTask = (id) => {
    dispatch({
      type: "TOGGLE_TASK",
      payload: id
    });
  };
  
  const addGoal = (goal) =>{
    dispatch ({
      type: "ADD_GOAL",
      payload: goal
    })
  };

  const deleteGoal = (id) => {
    dispatch ({
      type: "DELETE_GOAL",
      payload: id
    })
  };

  const toggleGoal = (id) => {
    dispatch ({
      type: "TOGGLE_GOAL",
      payload: id
    })
  };

  const addWater = () => {
    dispatch({
      type: "ADD_WATER"
    })
  };

  const resetWater = () => {
    dispatch({
      type: "RESET_WATER"
    })
  };

  const addStudy = (data) => {
    dispatch({
      type: "ADD_STUDY",
      payload: data
    });
  };
  
  const deleteStudy = (id) => {
    dispatch({
      type: "DELETE_STUDY",
      payload: id
    });
  };

  const toggleTheme = () => {
    dispatch({
      type: "TOGGLE_THEME"
    });
  };

  useEffect(() => {
    localStorage.setItem("dashboardData", JSON.stringify(state));
  }, [state]);
  
  return (
    <globalData.Provider
  value={{
    ...state,
    addTransaction,
    deleteTransaction,
    addTask,
    deleteTask,
    toggleTask,
    addGoal,
    deleteGoal,
    toggleGoal,
    addWater,
    resetWater,
    addStudy,
    deleteStudy,
    toggleTheme
  }}
>
        {children}
    </globalData.Provider>
  );
};

export default GlobalContext;
