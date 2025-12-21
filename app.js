const express  = require("express")
const dbSangaConnectHu = require("./database/connection")
const User = require("./modles/userModel")
const Blog = require("./modles/blogModel")
const app = express()
const bcrypt = require("bcrypt")
require("dotenv").config()

dbSangaConnectHu()
app.use(express.json())

app.get("/",function(req,res){
    res.send("Hello world!!")
})

app.get("/about",function(req,res){
    res.send("Hello world!! \n  You are in about section")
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

app.get("/fetch-user/:id",async function(req,res){
    const id = req.params.id
    const data = await User.findById(id).select(["-Email","-__v"])
    res.json(data)
    console.log(data)
})

app.get("/fetch-blog",async function(req,res){
    const data = await Blog.find()
    res.json({
        data : data
    })
})

app.get("/fetch-blog/:id", async function(req,res){
    const data = await Blog.findById(req.params.id).select(["-title","-__v"])
    res.json(data)
    console.log(data)
})

app.patch("/update-user/:id", async function(req,res){
    const id = req.params.id
    const firstName = req.body.firstName
    const lastName = req.body.lastName
    await User.findByIdAndUpdate(id,{
        firstName : firstName,
        lastName : lastName
    })
    res.json({
        message : "Updated successfully!!"
    })
})

app.patch("/update-blog/:id", async function(req,res){
    const id = req.params.id
    const title = req.body.title
    await Blog.findByIdAndUpdate(id,{
        title : title
    })
    res.json({
        message : "Blog Updated successfully!!"
    })
})

app.post("/register", async function(req,res){
    const firstName = req.body.firstName
    const lastName = req.body.lastName
    const Email = req.body.Email
    const Password = req.body.password
    // const {firstName,lastName,Email} = req.body
    await User.create({
        firstName : firstName,
        lastName : lastName,
        Email : Email,
        password : bcrypt.hashSync(Password,10)
    })
    res.json({
        message : "User Registered Successfully!!!"
    })
 })

 app.delete("/delete/:id",async function(req,res){
    const id = req.params.id
    await User.findByIdAndDelete(id)
    res.json({
        message: "Id Deleted !!!"
    })
 })

  app.delete("/delete",async function(req,res){
    const data = req.body
    const id = data.id
    await User.findByIdAndDelete(id)
    res.json({
        message: "Id <" + id + ">Deleted !!!"
    })
 })
 // For Blog --> Create and delete Blog 
 app.post("/blog-create",async function(req,res){
    const {title, subtitle,description} = req.body
    await Blog.create({
        title,
        subtitle,
        description
    })
    res.json({

        message : "Blog created successfully!!!",
    })
 })

 app.delete("/delete-blog/:id", async function(req,res){
    const id = req.params.id
    await Blog.findByIdAndDelete(id)
    res.json({
        message: "Id <" + id + "> from Blog Deleted !!!"
    })

 })

// Login 
app.post("/login",async function(req,res){
    const email = req.body.email
    const password = req.body.password
    // const {email,password} = req.body
    const data = await User.findOne({Email:email})
    if(!data){
        res.json({
            message : "Not registered!!"
        })
    }else{
        const isMatched = bcrypt.compareSync(password,data.password)
        if(isMatched){
            res.json({
                "message" : "Logged in successfully!!"
            })
        }else{
            res.json({
                "message": "Invalid Password"
            })
        }
    }
})











app.listen(3000,function(){
    console.log("Server has started at port 3000")
})