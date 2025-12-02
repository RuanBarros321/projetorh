const express = require("express");
const routes = express.Router();
const usuarioController = require("../controllers/usuarioController");

routes.get("/usuarios", usuarioController.relatorio);
routes.get("/usuarios/cadastrar",usuarioController.cadastrarget );
routes.get("/usuarios/excluir/:_id", usuarioController.excluir );
routes.get("/usuarios/atualizar/:_id", usuarioController.atualizar );
routes.post("/usuarios",usuarioController.cadastrarpost );
routes.post("/usuarios/atualizar", usuarioController.atualizarpost);
routes.get("/usuarios/login", usuarioController.loginget );
routes.post("/usuarios/login", usuarioController.loginpost );
routes.get("/usuarios/sair", usuarioController.sair );
routes.get("/usuarios/:_id", usuarioController.detalhar );

module.exports = routes;