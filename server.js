const port = 3000;

const express = require('express');
const fs = require('fs').promises;

const app = express();

app.set('view engine', 'ejs');
app.use(express.urlencoded());

app.get("/", (req, res) => {
    res.render("index");
});
app.get("/index", (req, res) => {
    res.render("index");
});
app.get("/produto", (req, res) => {
    res.render("produto");
});
app.get("/fotos", (req, res) => {
    res.render("fotos");
});
app.get("/detalhes", (req, res) => {
    res.render("detalhes");
});
app.get("/contato", (req, res) => {
    res.render("contato");
});
app.post("/respostas", async(req, res) => {
    console.log(req)
    try{
        const dados = req.body;
        console.log(dados)
        await fs.appendFile('app.json', JSON.stringify(dados) + '\n', 'utf-8');
        console.log("deu certo", { ...dados });
    } catch(err){
        console.error("deu errado", err);
    }
    res.redirect("/respostas")
});
app.get("/respostas", async (req, res) => {
    try {
        const conteudo = await fs.readFile("app.json", "utf-8");
        const linhas = conteudo.trim().split("\n");
        const dados = linhas.map(linha => JSON.parse(linha));

        res.render("respostas", { dados });
    } catch (err) {
        console.error("erro lendo", err);
        res.send("erro carregando");
    }
});
app.listen(port, () => {
    console.log(`Servidor funcionando na porta: ${port}`);
}); 