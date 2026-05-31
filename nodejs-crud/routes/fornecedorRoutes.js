const express = require("express");
const router = express.Router();
const controller = require("../controllers/fornecedorController");

router.get("/", controller.index);
router.get("/excluir/:id", controller.excluir);

module.exports = router;