const express = require('express');
const bodyParser = require('body-parser');
const userController = require('./controller/userController');

const app = express();

app.use(bodyParser.json());
app.use(express.static('view'));

// Rutas
app.get('/users', userController.getUsers);
app.post('/users', userController.createUser);


app.listen(4000, () => {
    console.log('Servidor en http://localhost:4000');
});