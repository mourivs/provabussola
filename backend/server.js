const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3001;/// porta back

app.use(cors());
app.use(express.json());



let imoveis = [
    {
        id: 1,
        endereco: 'Rua Escura, 109',
        descricao: '1 Quarto, sala, cozinha e banheiro',
        dataCompra: '2020-03-19',
        comodos: [
            { id: 1, nome: 'Quarto' },
            { id: 2, nome: 'Sala' },
            { id: 3, nome: 'RoofTop' },
            { id: 4, nome: 'Banheiro' }
        ]
    },
    {
        id: 2,
        endereco: 'Rua Senador Felipe, 409',
        descricao: ' 3 Quartos, sala, cozinha, 4 banheiros, rooftop',
        dataCompra: '2022-08-23',
        comodos: [
            { id: 5, nome: 'Quarto 1' },
            { id: 6, nome: 'Quarto 2' },
            { id: 7, nome: 'Quarto 3' },
            { id: 8, nome: 'Sala' },
            { id: 9, nome: 'Cozinha' }
        ]
    }
];

let proxID = 3;
let proxComodoID = 10;



app.get('/imoveis', (req, res) => {
    res.json(imoveis);
});

app.get('/imoveis/:id', (req, res) => {
    const id = Number(req.params.id);
    const imovel = imoveis.find((p) => p.id === id);

    if (!imovel) {
        return res.status(404).json({ mensagem: 'Imovel não encontrado X' });
    }

    res.json(imovel);
});

app.post('/imoveis', (req, res) => {
    const { endereco, descricao, dataCompra } = req.body;

    if (!endereco || !descricao || !dataCompra) {
        return res.status(400).json({
            mensagem: 'Endereço, descrição e dataCompra são obrigatórios'
        });
    }

    const novoImovel = {
        id: proxID++,
        endereco,
        descricao,
        dataCompra,
        comodos: []
    };

    imoveis.push(novoImovel);
    res.status(201).json(novoImovel);
});

app.put('/imoveis/:id', (req, res) => {
    const id = Number(req.params.id);
    const { endereco, descricao, dataCompra } = req.body;

    const imovel = imoveis.find((p) => p.id === id);

    if (!imovel) {
        return res.status(404).json({ mensagem: 'Imovel não encontrado X' });
    }

    if (endereco !== undefined) imovel.endereco = endereco;
    if (descricao !== undefined) imovel.descricao = descricao;
    if (dataCompra !== undefined) imovel.dataCompra = dataCompra;

    res.json(imovel);
});

app.delete('/imoveis/:id', (req, res) => {
    const id = Number(req.params.id);
    const indice = imoveis.findIndex((p) => p.id === id);

    if (indice === -1) {
        return res.status(404).json({ mensagem: 'Imovel não encontrado X' });
    }

    const removido = imoveis.splice(indice, 1);
    res.json({
        mensagem: 'Imovel removido com sucesso!!!!!!!!',
        imovel: removido[0]
    });
});

app.post('/imoveis/:id/comodos', (req, res) => {
    const id = Number(req.params.id);
    const { nome } = req.body;

    const imovel = imoveis.find((p) => p.id === id);

    if (!imovel) {
        return res.status(404).json({ mensagem: 'Imovel nao encontrado' });
    }

    if (!nome) {
        return res.status(400).json({ mensagem: 'Nome do comodo é obrigatório !' });
    }

    const novoComodo = {
        id: proxComodoID++,
        nome
    };

    imovel.comodos.push(novoComodo);
    res.status(201).json(novoComodo);
});

app.delete('/imoveis/:id/comodos/:comodoId', (req, res) => {
    const id = Number(req.params.id);
    const comodoId = Number(req.params.comodoId);

    const imovel = imoveis.find((p) => p.id === id);

    if (!imovel) {
        return res.status(404).json({ mensagem: 'Imovel não encontrado X' });
    }

    const indiceComodo = imovel.comodos.findIndex((c) => c.id === comodoId);

    if (indiceComodo === -1) {
        return res.status(404).json({ mensagem: 'Comodo não encontrado X' });
    }

    const removido = imovel.comodos.splice(indiceComodo, 1);

    res.json({
        mensagem: 'Comodo removido com sucesso!!!!!!!!',
        comodo: removido[0]
    });
});

app.listen(PORT, () => {
    console.log(`server do crud  http://localhost:${PORT}`);
});