const mongoose = require("mongoose");
const passportLocalMongoose = require("passport-local-mongoose").default;

const userSchema = new mongoose.Schema({
    // username password email favGenre
    email:{
        type:String,
        trim:true,
        required:true
    },
    favGenre:{
        type:String,
        trim:true,
        required:true
    },
})

userSchema.plugin(passportLocalMongoose);

const User = mongoose.model("User",userSchema);

module.exports = User;
