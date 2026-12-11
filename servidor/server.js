// Creacion de constantes y servicios
const express = require('express');
const cors = require('cors');
const { MongoClient } = require('mongodb'); //cliente de mongo


require('dotenv').config();

const server = express();
const port = process.env.PORT;

server.use(express.json);
server.use(cors({origin: 'http://localhost:4200'}));

// Conexión a la base de datos MongoDB
const client = new MongoClient(process.env.MONGO_URI);
const db = client.db('proyecto-liga');



// arrancar el servidor
async function arrancarServidor() {
    try {
        await client.connect();
        console.log('Conectado a MongoDB');

        server.listen(PORT, () => {
            console.log(`Servidor escuchando en ${PORT}`);
        });
    } catch (error) {
        console.error('Error al arrancar el servidor:', error);
        process.exit(1); // no es necesario aun, es para que el servidor no se quede colgado si hay un error
    }
}

arrancarServidor();



// ruta principal
server.get('/', (req, res) => {
    res.send('Servidor funcionando');
});

// api obtener arbitros
server.get('/api/arbitros', (req, res) => {

});