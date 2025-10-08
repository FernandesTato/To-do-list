const express = require("express")
const cors = require("cors")
const path = require("path")
const router = require("./routes/routers.js")
const app = express()

app.use(express.json())
app.use(express.static(path.join(__dirname, '/public')))

app.get("/", (req, res) =>{
  res.sendFile(path.join(__dirname + '/views', 'index.html'))
})

app.use(router)


module.exports = app




