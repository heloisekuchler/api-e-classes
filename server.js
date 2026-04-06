const express = require('express');
const app = express();

app.use(express.json());

let usuarios = [
{ id: 1, nome: "João" },
{ id: 2, nome: "Maria" }
];

app.get('/', (req, res) => {res.send(`Bem vindo a API e-classes existem ${usuarios.length} usuario(s) cadastrados`);
});

app.get('/usuarios', (req, res) => {
res.json(usuarios);
});

app.get('/usuarios/:nome', (req, res) => {
const usuario = usuarios.find(
    u => u.nome.toLowerCase() === req.params.nome.toLowerCase()
);

if (!usuario) {
    return res.status(404).json({ mensagem: "Usuário não encontrado" });
}

res.json(usuario);
});

app.post('/usuarios', (req, res) => {
  const novo = {
    id: usuarios.length + 1,
    nome: req.body.nome
  };

  usuarios.push(novo);
  res.status(201).json(novo);
});

app.put('/usuarios/:id', (req, res) => {
  const usuario = usuarios.find(u => u.id == req.params.id);

  if (!usuario) {
    return res.status(404).json({ mensagem: "Usuário não encontrado" });
  }

  usuario.nome = req.body.nome;
  res.json(usuario);
});

app.delete('/usuarios/:id', (req, res) => {
  usuarios = usuarios.filter(u => u.id != req.params.id);
  res.json({ mensagem: "Removido com sucesso" });
});

app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});