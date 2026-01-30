import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import hbs from 'hbs'

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


const app = express();
const port = 8000;

// Vista
app.use(express.static('public'));
app.set('view engine', 'hbs');
hbs.registerPartials(path.join(__dirname, 'views', 'partials'));

// Controlador
app.get('/', (request, response) => {
    response.render('home', {
        titulo: 'Curso de Node',
        nombre: 'Roberto Salazar'
    } );
});

app.get('/elements', (request, response) => {
    response.sendFile(path.resolve(__dirname,'public/elements.html'))
})
app.get('/generic', (request, response) => {
    response.sendFile(path.resolve(__dirname,'public/generic.html'))
})



app.get(/.*/, (request, response) => {
    response.sendFile(path.resolve(__dirname,'public/404.html'))
    
});

app.listen(port, () => {
    console.log("Escuchando el puerto ", port);
    
});