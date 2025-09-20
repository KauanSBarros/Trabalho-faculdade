import React, { createContext, useReducer, useContext } from "react";

const TarefasContext = createContext();

const initialState = [];

function reducer(state, action) {
  switch (action.type) {
    case "ADICIONAR":
      return [
        ...state,
        { id: Date.now(), texto: action.payload, concluida: false },
      ];
    case "TOGGLE":
      return state.map((t) =>
        t.id === action.payload ? { ...t, concluida: !t.concluida } : t
      );
    case "REMOVER":
      return state.filter((t) => t.id !== action.payload);
    default:
      return state;
  }
}

export function TarefasProvider({ children }) {
  const [tarefas, dispatch] = useReducer(reducer, initialState);

  return (
    <TarefasContext.Provider value={{ tarefas, dispatch }}>
      {children}
    </TarefasContext.Provider>
  );
}

export function useTarefas() {
  return useContext(TarefasContext);
}
