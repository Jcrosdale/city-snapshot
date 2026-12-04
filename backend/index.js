const express = require('express')
const app = express()
const PORT = 4000

app.get('/', (req, res) => {
    
})

app.get('/api')
app.listen(PORT, () => {
    console.log(`The server is running on ${PORT}.`)
})