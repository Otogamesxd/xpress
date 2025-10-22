const xpress = require('express');
const app = xpress();
const port = 3000;
app.use(xpress.json());

app.set('view engine', 'ejs');

app.get('/inicio', (req, res) => {
    res.render('inicio'), {
        titulo: 'Página de Inicio',
        mensaje: 'Bienvenido a nuestra tienda en linea'
    }

});

app.listen(port, () => {
    console.log('Xpress server running at http://localhost:' + port + '/inicio' );
});
