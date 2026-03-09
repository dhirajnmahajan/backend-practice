require('dotenv').config()

const express = require('express')
const app = express()

const PORT = process.env.PORT

app.get('/', (req, res) => {
    res.send('Hello World')
})

app.get('/google', (req, res) => {
    res.send('Welcome to Google ! Dhiraj')
})
app.get('/youtube', (req, res) => {
    res.send('Welcome to Youtube ! Dhiraj')
})

app.get('/dhiraj', (req, res) => {
    res.send("Hello Dhiraj Mahajan")
})

app.listen(PORT, () => {
    console.log(`Example app is listening on port ${PORT}`);

})