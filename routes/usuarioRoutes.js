const express = require("express");
const routes = express.Router();
const usuarioController = require("../controllers/usuarioController");
const auth = require("../middlewares/usuarioAuth");

routes.get("/usuarios", auth, usuarioController.relatorio);
routes.get("/usuarios/cadastrar",usuarioController.cadastrarget );
routes.get("/usuarios/excluir/:_id",auth, usuarioController.excluir );
routes.get("/usuarios/atualizar/:_id",auth, usuarioController.atualizar );
routes.post("/usuarios",usuarioController.cadastrarpost );
routes.post("/usuarios/atualizar",auth, usuarioController.atualizarpost);
routes.get("/usuarios/login", usuarioController.loginget );
routes.post("/usuarios/login", usuarioController.loginpost );
routes.get("/usuarios/sair",auth, usuarioController.sair );
routes.get("/usuarios/:_id",auth, usuarioController.detalhar );

module.exports = routes;