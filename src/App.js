import React, { useState } from "react";
import { TarefasProvider, useTarefas } from "./TarefasContext";
import ListaDeTarefas from "./ListaDeTarefas";
import "./App.css";

function App() {
  const [novaTarefa, setNovaTarefa] = useState("");
  const [filtro, setFiltro] = useState("todas");
  const { dispatch } = useTarefas();

  const handleAdicionar = () => {
    if (novaTarefa.trim() === "") return;
    dispatch({ type: "ADICIONAR", payload: novaTarefa });
    setNovaTarefa("");
  };

  return (
    <div className="container">
      <h1>📋 Gerenciador de Tarefas</h1>

      <div className="input-area">
        <input
          type="text"
          value={novaTarefa}
          onChange={(e) => setNovaTarefa(e.target.value)}
          placeholder="Digite uma tarefa..."
          onKeyDown={(e) => e.key === "Enter" && handleAdicionar()}
        />
        <button onClick={handleAdicionar}>Adicionar</button>
      </div>

      <div className="filtros">
        {["todas", "concluidas", "pendentes"].map((tipo) => (
          <button
            key={tipo}
            className={filtro === tipo ? "ativo" : ""}
            onClick={() => setFiltro(tipo)}
          >
            {tipo.charAt(0).toUpperCase() + tipo.slice(1)}
          </button>
        ))}
      </div>

      <ListaDeTarefas filtro={filtro} />
    </div>
  );
}

export default function AppWrapper() {
  return (
    <TarefasProvider>
      <App />
    </TarefasProvider>
  );
}
