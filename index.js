const express = require('express');
const app = express();
const path = require('path');
app.use(express.static(path.join(__dirname, 'views/pages')));

app.set ('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.get('/',(req, res)=>{
    res.render('pages/planetas');
    console.log('pagina cargada')
});

app.get('/mercurio',(req, res)=>{
    res.render('pages/mercurio');
});

app.get('/venus',(req, res)=>{
    res.render('pages/venus');
});

app.get('/tierra',(req, res)=>{
    res.render('pages/tierra');
});

app.get('/marte',(req, res)=>{
    res.render('pages/marte');
});

app.get('/jupiter',(req, res)=>{
    res.render('pages/jupiter');
});

app.get('/saturno',(req, res)=>{
    res.render('pages/saturno');
});

app.get('/urano',(req, res)=>{
    res.render('pages/urano');
});

app.get('/neptuno',(req, res)=>{
    res.render('pages/neptuno');
});

const server = app.listen(4000, function() {
    console.log('listen to port 4000');
    console.log('awdad');
});