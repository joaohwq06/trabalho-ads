const express = require("express")
const path = require("path")

const app = express()

app.use(express.urlencoded({extended:true}))

let fornecedores = []

app.get("/", function(req,res){
res.sendFile(path.join(__dirname,"paginas/inicio.html"))
})


// página login
app.get("/login", function (req, res) {
    res.sendFile(path.join(__dirname, "paginas/login.html"))
})

// página fornecedor
app.get("/fornecedor", function (req, res) {
    res.sendFile(path.join(__dirname, "paginas/fornecedor.html"))
})

// logout
app.get("/logout", function (req, res) {
    res.send("<h2>Logout feito com sucesso</h2><br><a href='/'>Voltar</a>")
})

// login
app.post("/login", function (req, res) {

    let usuario = req.body.usuario
    let senha = req.body.senha

    if (usuario == "admin" && senha == "123") {
        res.send("<h2>Login realizado com sucesso</h2><br><a href='/'>Voltar</a>")
    }
    else {
        res.send("<h2>Usuário ou senha inválidos</h2><br><a href='/login'>Tentar novamente</a>")
    }

})

// cadastro fornecedor
app.post("/cadastrarFornecedor", function (req, res) {

    let cnpj = req.body.cnpj
    let razao = req.body.razao
    let fantasia = req.body.fantasia
    let endereco = req.body.endereco
    let cidade = req.body.cidade
    let uf = req.body.uf
    let cep = req.body.cep
    let email = req.body.email
    let telefone = req.body.telefone

    if (cnpj == "") {
        res.send("Preencha o CNPJ <br><a href='/fornecedor'>Voltar</a>")
        return
    }

    if (razao == "") {
        res.send("Preencha a Razão Social <br><a href='/fornecedor'>Voltar</a>")
        return
    }

    if (fantasia == "") {
        res.send("Preencha o Nome Fantasia <br><a href='/fornecedor'>Voltar</a>")
        return
    }

    if (endereco == "") {
        res.send("Preencha o Endereço <br><a href='/fornecedor'>Voltar</a>")
        return
    }

    if (cidade == "") {
        res.send("Preencha a Cidade <br><a href='/fornecedor'>Voltar</a>")
        return
    }

    if (uf == "") {
        res.send("Preencha o UF <br><a href='/fornecedor'>Voltar</a>")
        return
    }

    if (cep == "") {
        res.send("Preencha o CEP <br><a href='/fornecedor'>Voltar</a>")
        return
    }

    if (email == "") {
        res.send("Preencha o Email <br><a href='/fornecedor'>Voltar</a>")
        return
    }

    if (telefone == "") {
        res.send("Preencha o Telefone <br><a href='/fornecedor'>Voltar</a>")
        return
    }

    let fornecedor = {
        cnpj: cnpj,
        razao: razao,
        fantasia: fantasia
    }

    fornecedores.push(fornecedor)

    let texto = "<h2>Fornecedor cadastrado</h2>"
    texto += "<h3>Lista de fornecedores:</h3>"

    for (let i = 0; i < fornecedores.length; i++) {
        texto += fornecedores[i].razao + "<br>"
    }

    texto += "<br><a href='/fornecedor'>Cadastrar outro</a>"

    res.send(texto)

})

app.listen(3000, function () {
    console.log("Servidor rodando na porta 3000")
})