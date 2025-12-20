const mongoose = require("mongoose")
const schema = mongoose.Schema

const blog = new schema({
    title: String,
    subtitle: String,
    description: String
})

const Blog = mongoose.model("Blog",blog)
module.exports = Blog