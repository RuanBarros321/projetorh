const Abastecimento = require("../models/abastecimento")
class AbastecimentoController{
    static async relatorio(req,res){
        const status=req.query.s;
        const abastecimentos = await Abastecimento.find();
        console.log(abastecimentos)
          res.render("abastecimento/relatorio",{abastecimentos,status});
      }
      static cadastrarget(req,res){
        const abastecimento = {}
 
        res.render("abastecimento/cadastrar",{abastecimento});
      }
      static async detalhar(req,res){
        const abastecimento = await Abastecimento.findOne({_id: req.params.id});
         res.render("abastecimento/detalhar", {abastecimento});
      }
      static async excluir(req,res){
        const abastecimento = await Abastecimento.deleteOne({_id: req.params.id});
         res.redirect("/abastecimentos?s=2");
      }
      static async atualizar(req,res){
        const abastecimento = await Abastecimento.findOne({_id: req.params.id});
        res.render("abastecimento/cadastrar", {abastecimento});;
         
      }
      static async atualizarpost(req,res){
        const abastecimento = req.body;
        await Abastecimento.updateOne({_id: abastecimento._id},{
          frentista: abastecimento.frentista,
          combustivel: abastecimento.combustivel,
          valor:abastecimento.valor,
          pagamento:abastecimento.pagamento
          
        });
        res.redirect("/abastecimentos?s=3");
      }

      static async cadastarepost(req,res){
        const abastecimento = req.body;
        console.log(abastecimento)
        const novoAbastecimento = new Abastecimento ({
      
          frentista: abastecimento.frentista,
          combustivel: abastecimento.combustivel,
          valor:abastecimento.valor,
          pagamento:abastecimento.pagamento
          
          });
          await novoAbastecimento.save();
        res.redirect("/abastecimentos?s=1");
      }


}

module.exports = AbastecimentoController;