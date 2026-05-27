// API de peliculas  

const express = require('express')
const app = express()
const productosRoutes = require('./routes/productos')

app.use(express.json())

app.use('/peliculas', productosRoutes)

app.listen(3000, ()=> {
    console.log('Servidor corriendo en http://localhost:3000')
})