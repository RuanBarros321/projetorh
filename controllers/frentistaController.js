const Frentista = require("../models/frentista")
class FrentistaController{
    static async relatorio(req,res){
        const status=req.query.s;
        const frentistas = await Frentista.find();
        console.log(frentistas)
          res.render("frentista/relatorio",{frentistas,status});
      }
      static cadastrarget(req,res){
        const frentista = {}
 
        res.render("frentista/cadastrar",{frentista});
      }
     static async detalhar(req,res){
        const frentista = await Frentista.findOne({matricula: req.params.matricula});
         res.render("frentista/detalhar", {frentista});
      }
      static async excluir(req,res){
        const frentista = await Frentista.deleteOne({matricula: req.params.matricula});
         res.redirect("/frentistas?s=3");
      }
      static async atualizar(req,res){
        const frentista = await Frentista.findOne({matricula: req.params.matricula});
        console.log(frentista);
        res.render("frentista/cadastrar", {frentista});
         
      }
      static async atualizarpost(req,res){
        const frentista = req.body;
        await Frentista.updateOne({matricula: frentista.matricula},{
          matricula: frentista.matricula,
          nome: frentista.nome,
          cpf:frentista.cpf,
          turno:frentista.turno
          
        });
        res.redirect("/frentistas?s=3");
      }
     static async cadastrarpost(req,res){
        const frentista = req.body;
        console.log(frentista)
        const novoFrentista = new Frentista ({
      
          matricula: frentista.matricula,
          nome: frentista.nome,
          cpf:frentista.cpf,
          turno:frentista.turno
          
          });
          await novoFrentista.save();
        res.redirect("/frentistas?s=1");
      }

}



module.exports = FrentistaController;