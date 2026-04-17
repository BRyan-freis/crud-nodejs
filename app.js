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

// criação do metódo crud 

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

// update (alteração)
app.put('/usuarios/:id', (req, res)=> {
    const {nome, email, telefone} = req.body;
    const {id} = req.params;
    
    const sql = 'update usuarios set nome=?, email=?, telefone=? where id=?';
     db.query(sql, [nome, email, telefone, id], (err) => {
        if(err) return res.status(500).json(err);
        res.json({message: 'usuário atualizado!'});
    });
});

//delete (exclusão)
app.delete('/usuarios/:id', (req, res) => {
    const { id } = req.params;
    db.query('DELETE FROM usuarios WHERE id = ?', [id], (err) => {
        if (err) return res.status(500).json(err);
       
        res.json({ message: 'Usuário removido!' });
    });
});

app.listen(3000, () => {
    console.log('Servidor rodando em http://localhost:3000/')
});