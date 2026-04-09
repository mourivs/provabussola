import { useEffect, useState } from "react";

type Imovel = {
  id: number;
  endereco: string;
  descricao: string;
  dataCompra: string;
  comodos?: { id: number; nome: string }[];
};

const API_URL = "http://localhost:3001/imoveis";
/// funçao de usetstate para resultado
function App() {
  const [imoveis, setImoveis] = useState<Imovel[]>([]);
  const [endereco, setEndereco] = useState("");
  const [descricao, setDescricao] = useState("");
  const [dataCompra, setDataCompra] = useState("");
  const [editandoId, setEditandoId] = useState<number | null>(null);

  const [nomeComodo, setNomeComodo] = useState("");
  const [imovelSelecionadoParaComodo, setImovelSelecionadoParaComodo] =
    useState<number | null>(null);

  async function buscarImoveis() {
    const resposta = await fetch(API_URL);
    const dados = await resposta.json();
    setImoveis(dados);
  }

  useEffect(() => {
    buscarImoveis();
  }, []);

  async function salvar(e: React.FormEvent) {
    e.preventDefault();

    const novoImovel = {
      endereco,
      descricao,
      dataCompra,
    };

    if (!endereco || !descricao || !dataCompra) {
      alert("Preencha endereço, descrição e data da compra");
      return;
    }

    if (editandoId !== null) {
      await fetch(`${API_URL}/${editandoId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(novoImovel),
      });
    } else {
      await fetch(API_URL, {
        /// usando metodo post para enviar os bgl
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(novoImovel),
      });
    }

    limparFormulario();
    buscarImoveis();
  }

  async function excluirImovel(id: number) {
    /// metodo excluir imovrl quase a mesma coisa que excluirComodo
    await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });

    buscarImoveis();
  }

  function editar(imovel: Imovel) {
    setEndereco(imovel.endereco);
    setDescricao(imovel.descricao);
    setDataCompra(imovel.dataCompra);
    setEditandoId(imovel.id);
  }

  function limparFormulario() {
    setEndereco("");
    setDescricao("");
    setDataCompra("");
    setEditandoId(null);
  }

  async function adicionarComodo(imovelId: number) {
    /// adicionar comodo 1 check
    if (!nomeComodo.trim()) {
      alert("Digite o nome do c ômodo");
      return;
    }

    await fetch(`${API_URL}/${imovelId}/comodos`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ nome: nomeComodo }),
    });

    setNomeComodo("");
    setImovelSelecionadoParaComodo(null);
    buscarImoveis();
  }

  async function excluirComodo(imovelId: number, comodoId: number) {
    await fetch(`${API_URL}/${imovelId}/comodos/${comodoId}`, {
      method: "DELETE",
    });

    buscarImoveis();
  }

  return (
    <div
      style={{
        maxWidth: " 500px",
        margin: "0 auto",
        padding: "20px",
        fontFamily: "Arial",
      }}
    >
      <h1>Preencha as informações</h1>

      <form
        onSubmit={salvar}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "10px",
          marginBottom: "30px",
        }}
      >
        <input
          type="text"
          placeholder="Endereço do imovel"
          value={endereco}
          onChange={(e) => setEndereco(e.target.value)}
        />

        <input
          type="text"
          placeholder="Descrição do imovel"
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
        />

        <input
          type="date"
          value={dataCompra}
          onChange={(e) => setDataCompra(e.target.value)}
        />

        <div style={{ display: "flex", gap: "10px" }}>
          <button type="submit">
            {editandoId !== null ? "Atualizar imovel" : "Cadastrar imovel"}
          </button>

          {editandoId !== null && (
            <button type="button" onClick={limparFormulario}>
              Cancelar edição
            </button>
          )}
        </div>
      </form>

      <div>
        {imoveis.map((imovel) => (
          <div
            key={imovel.id}
            style={{
              border: "1px solid #ccc",
              borderRadius: "8px",
              padding: "16px",
              marginBottom: "16px",
            }}
          >
            <h3>{imovel.endereco}</h3>
            <p>
              <strong>Descrição:</strong> {imovel.descricao}
            </p>
            <p>
              <strong>Data da compra:</strong> {imovel.dataCompra}
            </p>

            <div style={{ display: "flex", gap: "10px", marginBottom: "12px" }}>
              <button onClick={() => editar(imovel)}>Editar</button>
              <button onClick={() => excluirImovel(imovel.id)}>
                Excluir imovel
              </button>
              <button onClick={() => setImovelSelecionadoParaComodo(imovel.id)}>
                Adicionar cômodo
              </button>
            </div>

            {imovelSelecionadoParaComodo === imovel.id && (
              <div
                style={{ display: "flex", gap: "10px", marginBottom: "12px" }}
              >
                <input
                  type="text"
                  placeholder="Nome do cômodo"
                  value={nomeComodo}
                  onChange={(e) => setNomeComodo(e.target.value)}
                />
                <button onClick={() => adicionarComodo(imovel.id)}>
                  Salvar cômodo
                </button>
              </div>
            )}

            <div>
              <strong>Cômodos:</strong>
              {imovel.comodos && imovel.comodos.length > 0 ? (
                <ul>
                  {imovel.comodos.map((comodo) => (
                    <li key={comodo.id} style={{ marginBottom: "5px" }}>
                      {comodo.nome}{" "}
                      <button
                        onClick={() => excluirComodo(imovel.id, comodo.id)}
                      >
                        Remover
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p>Nenhum cômodo cadastrado.</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
