const express = require('express');
const app = express();
const cors = require('cors')
require("dotenv").config();
const PORT = process.env.PORT || 3000;
const connectDB = require('./db');
const movieModels = require('./models/movieModel');
const movieRoutes = require('./routes/movieRoutes');
const userRoutes = require("./routes/userRoutes")
const jwt = require('jsonwebtoken')
const registerRoutes =  require("./routes/registerRoutes")



app.use(cors())
app.use(express.json());
app.use('/movies', movieRoutes);
app.use('/user',userRoutes);
app.use("/register",registerRoutes)

connectDB();

app.listen(PORT, ()=> {
        console.log(`server is running on PORT http://localhost:${PORT}`)
});