
import { useEffect, useState } from "react";



type Imovel ={
  descricao: string;
  dataCompra: string;
  endereco: string;
  id: number;
};

const API_URL = "http://localhost:3001/imoveis"

function App(){
const [imovel, setImoveis] = useState <Imovel[]>([]);
const [endereco, setEndereco] = useState(" ");
const [descricao, setDescricao] = useState(" ");
const [dataCompra, setdataCompra] = useState("");
const [editandoId, setEditandoId] = useState<number | null>(null)

  async function buscarImovel() {
    const resposta = await fetch(API_URL);
    const dados = await resposta.json();
    setImoveis(dados);
  }
  useEffect(() => {
    buscarImovel();
  }, []);

async function salvar(e: React.FormEvent) {
    e.preventDefault();

    const Imovel = {
      endereco,
      descricao,
      dataCompra: Number (dataCompra)
      
    };

    if (editandoId) {
      await fetch(`${API_URL}/${editandoId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(Imovel)
      });
    } else {
      await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(Imovel)
      });
    }

    setEndereco("");
    setDescricao("");
    setdataCompra("")
    setEditandoId(null);
    buscarImovel();
  }

async function removeComodo(id: number) {
    await fetch(`${API_URL}/${id}`, {
      method: "DELETE"
    });

    buscarImovel();
  }

  function editar(imovel: Imovel) {
    setEndereco(imovel.endereco);
    setdataCompra(String(imovel.dataCompra));
    setEditandoId(imovel.id);
  }

  return (
    <div className="container">
      <h1>Imoveis do Bussola</h1>

      <form onSubmit={salvar}>
        <input
          type="text"
          placeholder="Endereço do Imovel"
          value={endereco}
          onChange={(e) => setEndereco(e.target.value)}
        />

        <input
          type="data"
          placeholder="Data"
          value={dataCompra}
          onChange={(e) => setdataCompra(e.target.value)}
        />

        <button type="submit">
          {editandoId ? "Atualizar" : "Cadastrar"}
        </button>
      </form>

      <div className="lista">
        {imovel.map((imovel) => (
          <div key={imovel.id} className="card">
            <div>
              <strong>{imovel.endereco}</strong>
              <p>{imovel.dataCompra}</p>
            </div>

            <div className="acoes">
              <button className="editar" onClick={() => editar(imovel)}>
                Editar
              </button>
              <button className="editar" onClick={() => removeComodo(imovel.id)}>
                Excluir Comodo
              </button> 
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
export default App;

