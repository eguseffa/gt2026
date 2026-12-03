var mongoose = require("mongoose")
mongoose.connect("mongodb://localhost/tc2026")
var User = require("./models/users.js").User


var first_user = new User({
   username: "Vasya",
   password: "qwerty"
})


first_user.save();
