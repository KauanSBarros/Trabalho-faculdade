import React from "react";
import Tarefa from "./Tarefa";
import { useTarefas } from "./TarefasContext";

export default function ListaDeTarefas({ filtro }) {
  const { tarefas } = useTarefas();

  const tarefasFiltradas = tarefas.filter((t) => {
    if (filtro === "concluidas") return t.concluida;
    if (filtro === "pendentes") return !t.concluida;
    return true;
  });

  if (tarefasFiltradas.length === 0) {
    return <p className="sem-tarefas">Nenhuma tarefa encontrada.</p>;
  }

  return (
    <ul className="lista-tarefas">
      {tarefasFiltradas.map((t) => (
        <Tarefa key={t.id} tarefa={t} />
      ))}
    </ul>
  );
}
