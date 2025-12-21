const mongoose = require("mongoose")

async function dbSangaConnectHu(){
    await mongoose.connect(process.env.CONNECTION_STRING)
    console.log("DataBase conmnected Sucessfully")
}

module.exports = dbSangaConnectHu
