const model = require("../models/fornecedorModel");

exports.index = (req, res) => {
    const fornecedores = model.listar();
    res.render("fornecedores/index", { fornecedores });
};

exports.excluir = (req, res) => {
    model.excluir(req.params.id);
    res.redirect("/fornecedores");
};