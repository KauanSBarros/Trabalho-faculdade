import React from "react";
import { useTarefas } from "./TarefasContext";

export default function Tarefa({ tarefa }) {
  const { dispatch } = useTarefas();

  return (
    <li className={tarefa.concluida ? "concluida" : "pendente"}>
      <label>
        <input
          type="checkbox"
          checked={tarefa.concluida}
          onChange={() => dispatch({ type: "TOGGLE", payload: tarefa.id })}
        />
        <span className="texto-tarefa">{tarefa.texto}</span>
      </label>
      <button onClick={() => dispatch({ type: "REMOVER", payload: tarefa.id })}>
        🗑️
      </button>
    </li>
  );
}
