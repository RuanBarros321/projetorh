const mongoose = require("mongoose");
const Frentista = require("./frentista");
const Schema = mongoose.Schema;

const AbastecimentoSchema= new Schema({
    frentista: String,
    combustivel: String,
    valor: String,
    pagamento: String
});

module.exports= mongoose.model("Abastecimento",AbastecimentoSchema);
