const express = require("express");
const routes = express.Router();
const frentistaController = require("../controllers/frentistaController");

routes.get("/frentistas", frentistaController.relatorio);
routes.get("/frentistas/cadastrar",frentistaController.cadastrarget );
routes.get("/frentistas/:matricula", frentistaController.detalhar );
routes.get("/frentistas/excluir/:matricula", frentistaController.excluir );
routes.get("/frentistas/atualizar/:matricula", frentistaController.atualizar );
routes.post("/frentistas",frentistaController.cadastrarpost );
routes.post("/frentistas/atualizar", frentistaController.atualizarpost);

module.exports = routes;