import React from "react";

const AppReducer = (state, action) => {
  switch (action.type) {
    case "ADD_TRANSACTION":
      return {
        ...state,
        transactions: [action.payload, ...state.transactions],
      };

    case "DELETE_TRANSACTION":
      return {
        ...state,
        transactions: state.transactions.filter(
          (item) => item.id !== action.payload
        ),
      }; 

    case "ADD_TASK":
      return {
        ...state,
        tasks: [action.payload, ...state.tasks],
      };

    case "DELETE_TASK":
      return {
        ...state,
        tasks: state.tasks.filter((item) => item.id !== action.payload),
      };

    case "TOGGLE_TASK":
      return {
        ...state,
        tasks: state.tasks.map((item) =>
          item.id === action.payload
            ? { ...item, completed: !item.completed }
            : item
        ),
      };

    case "ADD_GOAL":
      return {
        ...state,
        goals: [action.payload, ...state.goals],
      };

    case "DELETE_GOAL":
      return {
        ...state,
        goals: state.goals.filter((item) => item.id !== action.payload),
      };

    case "TOGGLE_GOAL":
      return {
        ...state,
        goals: state.goals.map((goal) =>
          goal.id === action.payload ? { ...goal, done: !goal.done } : goal
        ),
      };

    case "ADD_WATER":
      return {
        ...state,
        water: state.water + 1,
      };

    case "RESET_WATER":
      return {
        ...state,
        water: 0,
      };

    case "ADD_STUDY":
      return {
        ...state,
        study: [action.payload, ...state.study],
      };

    case "DELETE_STUDY":
      return {
        ...state,
        study: state.study.filter((item) => item.id !== action.payload),
      };

    case "TOGGLE_THEME":
      return {
        ...state,
        theme: state.theme === "light" ? "dark" : "light",
      };
        
    default:
      return state;
  }
};

export default AppReducer;
