const express = require ("express");
const app= express();
app.set("view engine","ejs");
app.use(express.urlencoded({extended:true}));
app.use(express.static("public"));
const session = require("express-session")
app.use(session({
  secret: 'ifpe',
  saveUninitialized: false,
  resave: false
  
  }));
const mongoose= require("mongoose");
mongoose.connect("mongodb+srv://rxdmb:ruan.2.00@cluster0.crymzql.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0");



app.get("/",function(req,res){
  if(req.session.usuario){

    res.render("index");
    
    } else{
    
    res.redirect("/usuarios/login");
    
    }
    
    }
  );

 
const frentistaRoutes = require("./routes/frentistaRoutes");
app.use( frentistaRoutes);

const usuarioRoutes = require("./routes/usuarioRoutes");
app.use( usuarioRoutes);

const abastecimentoRoutes = require("./routes/abastecimentoRoutes");
app.use( abastecimentoRoutes);

app.use(function(req, res){
  res.status(404).render("erro");
});

app.listen("999", function(){
    console.log("Rodando");
});
