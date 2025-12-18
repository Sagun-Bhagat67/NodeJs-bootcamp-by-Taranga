const express  = require("express")
const app = express()

app.get("/",function(req,res){
    res.send("Hello world!!")
})

app.get("/about",function(req,res){
    res.send("Hello world!! \n \t \t \t  You are in about section")
})

app.get("/contact",function(req,res){
    res.json({
        name: "Contact page",
        admin: "Sagun Bhagat",
        age: 22
    })
})



app.listen(3000,function(){
    console.log("Server has started at port 3000")
})