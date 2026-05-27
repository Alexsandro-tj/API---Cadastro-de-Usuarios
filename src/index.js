import express from 'express'; //importando o express
import mongoose from 'mongoose'; // importando o ORM mongoose para fazer a conexão com o mongo db
import dns from "node:dns/promises";
                                      //Linha 3 e 5 foi feita uma conexão dns, por conta da versão do node
dns.setServers(["1.1.1.1", "8.8.8.8"]);
import cors from 'cors'; // importação do cors, pra poder dar acesso a página do front end.

const app = express();//chamamento padão para utilizar o express dentro do codigo
const port = 8001; //porta para utilizarmos as rotas no protocolo http

mongoose.connect('mongodb+srv://alexsandrotj94_db_user:fKnQbUnzoOcbbc7e@users.ojuatwm.mongodb.net/Users?appName=Users'); // chamando o objeto moongosse com o metodo de coenxão, dentro da string é passado a chave de conexão lá do mongo DB
app.use(express.json())  //chamando o expres para utilizarmos na nossa aplicação o padrão de comunicação Json
app.use(cors()) // chamando o express para utilizarmos o cors na aplicação

// Abaixo temos a declaração de uma classe como modelo schema para o mongo db
const Users = mongoose.model('Users', {
  id: String,
  name: String,
  email: String,
  age: String
})

// Rota para Listar os nossos usuarios cadastrados, vindos do data base
/*chamamos o express utilizando o objeto app. Vamos pegar parte da url após a '/usuarios' (a nossa página acessada. Após avisamos que vamos usar uma função assincrona com os parametros req e res (requisição e resposta) e dentro da arrow function  colocamos o que vamos executar quando for chamado o método http seja GET, POST, PUT ou DELETE) */

app.get('/usuarios', async (req, res) => {
  const users = await Users.find()
  res.send(users)
})

app.delete('/usuarios:id', async (req,res) =>{
  const users = await Users.findByIdAndDelete(req.params.id)
  res.send(users)
})

app.put('/usuarios:id', async (req, res) => {
  const users = await Users.findByIdAndUpdate(req.params.id,{
    name: req.body.name,
    email: req.body.email,
    age: req.body.age
  })
  res.send(users)

})


app.post('/usuarios', async (req, res) => {
  //declaração do objeto users, instaciado da classe principal Users definido nosso schema na linha 10 até 15
  const users = new Users({
    name: req.body.name,
    // name: (é o nome que vira por meio do usuarios. vira por req, dentro do req vai ser pelo body e pegar somente a propriedade name )
    email: req.body.email,
    age: req.body.age
  })
  await users.save() // await vai ser o  aguardo té todos os dados retornarem do data base e só pos isso salvar
  res.send(users)
})

// chamamos o obejeto app do express usamos o metodo listem, para podermos ativar a conexão local do nosso computador, e também atrelado a isso usamos o obejto e metodo do mongoose ORM para criar o link com o nosso data base na nuvem
app.listen(port, () => {
  
  console.log(`Servidor rodando na porta: ${port}`);
});