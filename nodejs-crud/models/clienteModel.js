const fs = require("fs");
const path = require("path");

const caminho = path.join(__dirname, "../data/clientes.json");

function lerDados() {
    const dados = fs.readFileSync(caminho);
    return JSON.parse(dados);
}

function listar() {
    return lerDados();
}

function salvarDados(dados) {
    fs.writeFileSync(caminho, JSON.stringify(dados, null, 2));
}

function excluir(id) {
    const clientes = lerDados();
    const novaLista = clientes.filter(c => c.id != id);
    salvarDados(novaLista);
}

// Exporta apenas o necessário (listar e excluir)
module.exports = {
    listar,
    excluir
};