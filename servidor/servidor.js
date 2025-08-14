const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

// Funções utilitárias para ler e salvar JSON
function lerArquivoJSON(caminho) {
    try {
        return JSON.parse(fs.readFileSync(caminho, 'utf8'));
    } catch (e) {
        return [];
    }
}
function salvarArquivoJSON(caminho, dados) {
    fs.writeFileSync(caminho, JSON.stringify(dados, null, 2), 'utf8');
}

// Caminhos dos arquivos
const caminhoBebidas = path.join(__dirname, 'bebidas.json');
const caminhoSobremesas = path.join(__dirname, 'sobremesas.json');
const caminhoPratos = path.join(__dirname, 'pratos.json');

// Carregar dados dos arquivos ao iniciar
let bebidas = lerArquivoJSON(caminhoBebidas);
let sobremesas = lerArquivoJSON(caminhoSobremesas);
let pratos = lerArquivoJSON(caminhoPratos);

// Rotas BEBIDAS
app.get("/bebidas", (req, res) => {
    res.json(bebidas);
});
app.post("/bebidas", (req, res) => {
    const novaBebida = req.body;
    novaBebida.id = bebidas.length ? bebidas[bebidas.length - 1].id + 1 : 0;
    bebidas.push(novaBebida);
    salvarArquivoJSON(caminhoBebidas, bebidas);
    res.status(201).json({ mensagem: "Bebida adicionada com sucesso", bebida: novaBebida });
});
app.put("/bebidas/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const dados = req.body;
    const index = bebidas.findIndex(b => b.id === id);
    if (index !== -1) {
        bebidas[index] = { ...bebidas[index], ...dados, id };
        salvarArquivoJSON(caminhoBebidas, bebidas);
        res.json({ mensagem: "Bebida atualizada com sucesso", bebida: bebidas[index] });
    } else {
        res.status(404).json({ erro: "Bebida não encontrada" });
    }
});
app.delete("/bebidas/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const index = bebidas.findIndex(b => b.id === id);
    if (index !== -1) {
        const removida = bebidas.splice(index, 1);
        salvarArquivoJSON(caminhoBebidas, bebidas);
        res.json({ mensagem: "Bebida removida com sucesso", bebida: removida[0] });
    } else {
        res.status(404).json({ erro: "Bebida não encontrada" });
    }
});

// Rotas SOBREMESAS
app.get("/sobremesas", (req, res) => {
    res.json(sobremesas);
});
app.post("/sobremesas", (req, res) => {
    const novaSobremesa = req.body;
    novaSobremesa.id = sobremesas.length ? sobremesas[sobremesas.length - 1].id + 1 : 0;
    sobremesas.push(novaSobremesa);
    salvarArquivoJSON(caminhoSobremesas, sobremesas);
    res.status(201).json({ mensagem: "Sobremesa adicionada com sucesso", sobremesa: novaSobremesa });
});
app.put("/sobremesas/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const dados = req.body;
    const index = sobremesas.findIndex(s => s.id === id);
    if (index !== -1) {
        sobremesas[index] = { ...sobremesas[index], ...dados, id };
        salvarArquivoJSON(caminhoSobremesas, sobremesas);
        res.json({ mensagem: "Sobremesa atualizada com sucesso", sobremesa: sobremesas[index] });
    } else {
        res.status(404).json({ erro: "Sobremesa não encontrada" });
    }
});
app.delete("/sobremesas/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const index = sobremesas.findIndex(s => s.id === id);
    if (index !== -1) {
        const removida = sobremesas.splice(index, 1);
        salvarArquivoJSON(caminhoSobremesas, sobremesas);
        res.json({ mensagem: "Sobremesa removida com sucesso", sobremesa: removida[0] });
    } else {
        res.status(404).json({ erro: "Sobremesa não encontrada" });
    }
});

// Rotas PRATOS
app.get("/pratos", (req, res) => {
    res.json(pratos);
});
app.post("/pratos", (req, res) => {
    const novoPrato = req.body;
    novoPrato.id = pratos.length ? pratos[pratos.length - 1].id + 1 : 0;
    pratos.push(novoPrato);
    salvarArquivoJSON(caminhoPratos, pratos);
    res.status(201).json({ mensagem: "Prato adicionado com sucesso", prato: novoPrato });
});
app.put("/pratos/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const dados = req.body;
    const index = pratos.findIndex(p => p.id === id);
    if (index !== -1) {
        pratos[index] = { ...pratos[index], ...dados, id };
        salvarArquivoJSON(caminhoPratos, pratos);
        res.json({ mensagem: "Prato atualizado com sucesso", prato: pratos[index] });
    } else {
        res.status(404).json({ erro: "Prato não encontrado" });
    }
});
app.delete("/pratos/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const index = pratos.findIndex(p => p.id === id);
    if (index !== -1) {
        const removido = pratos.splice(index, 1);
        salvarArquivoJSON(caminhoPratos, pratos);
        res.json({ mensagem: "Prato removido com sucesso", prato: removido[0] });
    } else {
        res.status(404).json({ erro: "Prato não encontrado" });
    }
});

// Inicializa o servidor
app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`);
});

