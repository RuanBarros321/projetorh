const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const FrentistaSchema= new Schema({
    matricula: Number,
    nome: String,
    cpf: Number,
    turno: String
});

module.exports= mongoose.model("Frentista",FrentistaSchema);
