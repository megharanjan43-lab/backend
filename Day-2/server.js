const express = require("express")
const app = express();
app.get('/',(req,res)=>{
    res.send("Hello World")
})
app.get('/about',(req,res)=>{
    res.send("About page")
})
app.get('/info',(req,res)=>{
    res.send("This is info page.")
})


app.listen(3000)