const mongoose = require("mongoose")

async function dbSangaConnectHu(){
    await mongoose.connect("mongodb+srv://NodeJsWorkshop:NodeJsWorkshop@cluster0.jdbpkjo.mongodb.net/?appName=Cluster0")
    console.log("DataBase conmnected Sucessfully")
}

module.exports = dbSangaConnectHu
