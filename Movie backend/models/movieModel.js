const mongoose = require('mongoose');
const movieSchema = new mongoose.Schema({
    title:{
        type:String,
        required : true,
    },
    genre:{
        type:String,
        required: true
    },
    language:{
        type:String,
        required: true
    },
    releaseYear:{
        type:Number,
        required: true
    },
    rating:{
        type:Number,
        min:0,
        max:5,
        required:true
    },
    description:{
        type:String,
        required:true
    },

    image:{
        type:String,
        required:true
    },
    createdAt:{
        type:Date,
        default: Date.now
    }
});

module.exports = mongoose.model('movies', movieSchema);


















// router.post("/login", (req, res) => {

//   const { username, password } = req.body;

//   if (username === user.username && password === user.password) {
//     res.json({ success: true, message: "Login Successful" });
//   } else {
//     res.json({ success: false, message: "Invalid Credentials" });
//   }