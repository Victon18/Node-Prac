const mongoose = require("mongoose");

const movieScahema = new mongoose.Schema({
    title:{type:String,required:true,trim:true},
    genre:{type:String,required:true,trim:true},
    releaseDate:{type:Date,min:0,required:true},
    director:{type:String,required:true,trim:true},
    rating:{type:Number,required:true,trim:true},
    review:{type:String,required:true,trim:true},
})

const Movie = mongoose.model("Movie",movieSchema);

module.exports = Movie;
