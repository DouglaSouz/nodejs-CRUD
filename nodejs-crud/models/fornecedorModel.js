const fs = require("fs");
const path = require("path");

const caminho = path.join(__dirname, "../data/fornecedores.json");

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
    const fornecedores = lerDados();
    const novaLista = fornecedores.filter(f => f.id != id);
    salvarDados(novaLista);
}

module.exports = {
    listar,
    excluir
};