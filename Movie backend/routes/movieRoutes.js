const express = require('express');
const router = express.Router();
const Movie = require('../models/movieModel'); // your movie schema
const jwt = require("jsonwebtoken");

//adding middleware
function verifyToken(req,res,next) {
    let token=req.headers.token;
    try {
        if(!token) throw "Unauthorized Access"
        let payload =jwt.verify(token,"secret")
        if(!payload) throw "Unauthorized Access"
        next()

    } catch (error) {
        res.json({message:error})
    }
    
}

// GET all movies
router.get('/get', async (req, res) => {
  try {
    const movies = await Movie.find();
    res.status(200).json(movies);
  } catch (error) {
    res.status(500).json({ message: "Error fetching movies", error });
  }
});

// GET single movie by ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const movie = await Movie.findById(id);
    if (!movie) return res.status(404).json({ message: "Movie not found" });
    res.status(200).json(movie);
  } catch (error) {
    res.status(500).json({ message: "Invalid ID or server error", error });
  }
});

// ADD new movie
router.post('/add',verifyToken, async (req, res) => {
  try {
    const movie = new Movie({
      title: req.body.title,
      genre: req.body.genre,
      language: req.body.language,
      releaseYear: req.body.releaseYear,
      rating: req.body.rating,
      description: req.body.description,
      image: req.body.image,       
    });

    const newMovie = await movie.save();
    res.status(201).json({ message: 'Movie added successfully', newMovie });
  } catch (error) {
    res.status(500).json({ message: 'Error adding movie', error });
  }
});

// DELETE movie
router.delete('/delete/:id', verifyToken, async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Movie.findByIdAndDelete(id);
    if (!deleted) return res.status(404).json({ message: "Movie not found" });
    res.status(200).json({ message: 'Movie deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting movie', error });
  }
});

// UPDATE movie
router.put('/put/:id',verifyToken, async (req, res) => {
  try {
    const { id } = req.params;
    const updatedMovie = await Movie.findByIdAndUpdate(id, req.body, { new: true });
    if (!updatedMovie) return res.status(404).json({ message: "Movie not found" });
    res.status(200).json({ message: "Movie updated successfully", updatedMovie });
  } catch (error) {
    res.status(500).json({ message: "Error updating movie", error });
  }
});

module.exports = router;