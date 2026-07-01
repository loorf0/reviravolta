const express = require("express")
const app = express()
const port = 3000
app.use(express.json()) 
const fs = require('fs') 


app.get("/filmes", (req, res) => {
try {
const bd = JSON.parse(fs.readFileSync('bd.json', 'utf8'))
res.status(200).json({response: bd})
} catch (error) {
res.status(500).json({resposta: error.message})
}
})

app.get("/filmes/:id", (req, res) => {
const id = req.params.id
try {
const bd = JSON.parse(fs.readFileSync('bd.json', 'utf8'))
const filme_encontrado = bd.find((filme) => filme.id == id)
if(!filme_encontrado) {
return res.status(404).json({erro: "Filme não encontrado no bd"})
}
res.status(200).json({response: filme_encontrado})
} catch (error) {
res.status(500).json({resposta: error.message})
}
})

app.post("/filmes", (req, res)=> {
const filme = req.body
try {
const bd = JSON.parse(fs.readFileSync('bd.json', 'utf8'))
bd.push(filme)
fs.writeFileSync('bd.json', JSON.stringify(bd))
res.status(201).json({resposta: "FIlme cadastrado com sucessso!"})
} catch (error) {
res.status(500).json({resposta: error.message})
}
})

app.delete("/filmes/:id", (req, res) => {
const id = req.params.id
try {
const bd = JSON.parse(fs.readFileSync('bd.json', 'utf8'))
const indiceFilme = bd.findIndex((filme) => filme.id == id)
if (indiceFilme == -1) {
return res.status(404).json({erro: " Erro ao excluir, filme nao existe"})
}
bd.splice(indiceFilme, 1)
fs.writeFileSync('bd.json', JSON.stringify(bd))
res.status(200).json({resposta: "FIlme removido com suesso"})
} catch (error) {
res.status(500).json({erro: error.message})
}
})


app.get("/filmes/genero/:genero", (req, res) => {
const genero = req.params.genero
try {
const bd = JSON.parse(fs.readFileSync('bd.json', 'utf8'))
const filmes = bd.filter((filme) => filme.genero == genero)
if(filmes.length == 0) {
return res.status(404).json({erro: "Genero do filme não encontrado no bd"})
}
res.status(200).json({response: filmes})
} catch (error) {
res.status(500).json({resposta: error.message})
}
})
app.listen(port, ()=>{
console.log("API rodando na porta " + port)
})







// http://localhost:3000/filmes