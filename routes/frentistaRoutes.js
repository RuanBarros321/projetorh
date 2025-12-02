const express = require("express");
const routes = express.Router();
const frentistaController = require("../controllers/frentistaController");
const auth = require("../middlewares/usuarioAuth");

routes.get("/frentistas", auth, frentistaController.relatorio);
routes.get("/frentistas/cadastrar",frentistaController.cadastrarget );
routes.get("/frentistas/:matricula", auth,  frentistaController.detalhar );
routes.get("/frentistas/excluir/:matricula", auth, frentistaController.excluir );
routes.get("/frentistas/atualizar/:matricula", auth, frentistaController.atualizar );
routes.post("/frentistas",frentistaController.cadastrarpost );
routes.post("/frentistas/atualizar", auth, frentistaController.atualizarpost);

module.exports = routes;