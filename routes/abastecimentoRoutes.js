const express = require("express");
const routes = express.Router();
const abastecimentoController = require("../controllers/abastecimentoController");
const auth = require("../middlewares/usuarioAuth");

routes.get("/abastecimentos", auth, abastecimentoController.relatorio );
routes.get("/abastecimentos/cadastrar", abastecimentoController.cadastrarget );
routes.get("/abastecimentos/:id", auth, abastecimentoController.detalhar );
routes.get("/abastecimentos/excluir/:id", auth, abastecimentoController.excluir );
routes.get("/abastecimentos/atualizar/:id", auth, abastecimentoController.atualizar );
routes.post("/abastecimentos", abastecimentoController.cadastarepost );
routes.post("/abastecimentos/atualizar", auth, abastecimentoController.atualizarpost );
module.exports = routes;