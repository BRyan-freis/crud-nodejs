const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

// importando o arquivo db.js
const db = require('./db');

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));

// create (cadastro)
app.post('/usuarios', (req, res) => {
    const {nome, email, telefone} = req.body;
    const sql = 'insert into usuarios (nome, email, telefone) values (?, ?, ?)';
    db.query(sql, [nome, email, telefone], (err) => {
        if(err) return res.status(500).json(err);
        res.json({message: 'usuário cadastrado com sucesso!'});
    });
});

// read (listagem)
app.get('/usuarios', (req, res) => {
    db.query('select * from usuarios', (err, rows) => {
        if(err) return res.status(500).json(err);
        res.json(rows);
    });
});

app.listen(3000, () => {
    console.log('Servidor rodando em http://localhost:3000/')
});