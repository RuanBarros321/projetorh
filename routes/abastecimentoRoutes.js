const express = require("express");
const routes = express.Router();
const abastecimentoController = require("../controllers/abastecimentoController");

routes.get("/abastecimentos", abastecimentoController.relatorio );
routes.get("/abastecimentos/cadastrar", abastecimentoController.cadastrarget );
routes.get("/abastecimentos/:id", abastecimentoController.detalhar );
routes.get("/abastecimentos/excluir/:id", abastecimentoController.excluir );
routes.get("/abastecimentos/atualizar/:id", abastecimentoController.atualizar );
routes.post("/abastecimentos", abastecimentoController.cadastarepost );
routes.post("/abastecimentos/atualizar", abastecimentoController.atualizarpost );
module.exports = routes;