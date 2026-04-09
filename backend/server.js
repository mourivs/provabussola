const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

let imoveis = [ 
{id: 1, endereco:'Rua Escura, 109', descricao:'Casa com 1 quarto, sala, cozinha e banheiro', dataCompra:'2020-03-19'},
{id: 2, endereco:'Rua Senador Felipe, 409', descricao:'Casa com 3 quartos, sala, cozinha, 4 banheiros, rooftop', dataCompra:'2022-08-23'}
];

let proxID = 3;

app.get('/imoveis',(req, res )=>{
    res.send('api fake do crud funfando');
});

app.get('/imoveis/:id',(req, res )=>{
    const id = Number (req.params.id);
      const Imovel = imoveis.find(p => p.id === id);
    if (!Imovel) {
      return res.status(404).json({ mensagem: "Imovel não encontrado" });
    }
    res.json(Imovel);
});

app.post('/imoveis',(req, res )=>{
    const { endereco, descricao, dataCompra } = req.body;
    const novoImovel = {
        id: proxID++,
        endereco,
        descricao,
        dataCompra
    };
    imoveis.push(novoImovel);
    res.status(201).json(novoImovel);
});