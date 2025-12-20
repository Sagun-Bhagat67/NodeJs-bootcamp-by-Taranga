const express  = require("express")
const dbSangaConnectHu = require("./database/connection")
const User = require("./modles/userModel")
const Blog = require("./modles/blogModel")
const app = express()

dbSangaConnectHu()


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

app.get("/fetch-users",async function(req,res){
    // response ma user table ma vako user data sent garnu paryo 
    const data = await User.find()
    res.json({
        data : data
    })
})

app.get("/fetch-blog",async function(req,res){
    const data = await Blog.find()
    res.json({
        data : data
    })
})

app.post("/register", function(req,res){
    console.log(req)
})

app.listen(3000,function(){
    console.log("Server has started at port 3000")
})