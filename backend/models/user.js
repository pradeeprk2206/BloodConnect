const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    password: String,
    age: Number
})
const donorSchema = new mongoose.Schema({
    name: String,
    email: String,
    password: String,
    age: Number
})
module.exports = {
  User: mongoose.model("User", userSchema),
  Donor: mongoose.model("Donor", donorSchema),
};