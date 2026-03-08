import React, { useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import axios from 'axios';
import { useNavigate, useLocation } from 'react-router-dom';
import axiosInstance from '../../axiosinterceptor';

const AddMovie = () => {
  const navigate = useNavigate();
  const { state } = useLocation(); // movie from Edit

  const [movie, setMovie] = useState({
    title: "",
    genre: "",
    language: "",
    releaseYear: "",
    rating: "",
    description: "",
    image: ""
  });



  // Prefill when editing
  useEffect(() => {
    if (state) {
      setMovie(state);
    }
  }, [state]);

  const handleChange = (e) => {
    setMovie({ ...movie, [e.target.name]: e.target.value });
  };

const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    if (movie._id) {
      // UPDATE
      const res = await axiosInstance.put(
        `http://localhost:3000/movies/put/${movie._id}`,
        movie
      );
      console.log("Update response:", res.data);
    } else {
      // ADD
      const res = await axiosInstance.post(
        'http://localhost:3000/movies/add',
        movie
      );
      console.log("Add response:", res.data);
    }

    // Redirect to home
    navigate('/home', { replace: true });

  } catch (err) {
    console.error("Error saving movie:", err.response?.data || err.message);
  }
};

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f5f5f5"
      }}
    >
      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{
          width: 400,
          p: 4,
          display: "flex",
          flexDirection: "column",
          gap: 2,
          borderRadius: 2,
          boxShadow: 3,
          backgroundColor: "white"
        }}
      >
        <h2 style={{ textAlign: "center" }}>
          {movie._id ? "Update Movie" : "Movie Registration"}
        </h2>

        <TextField
          label="Title"
          name="title"
          value={movie.title}
          onChange={handleChange}
          required
        />
        <TextField
          label="Genre"
          name="genre"
          value={movie.genre}
          onChange={handleChange}
          required
        />
        <TextField
          label="Language"
          name="language"
          value={movie.language}
          onChange={handleChange}
          required
        />
        <TextField
          label="Release Year"
          name="releaseYear"
          value={movie.releaseYear}
          onChange={handleChange}
          required
        />
        <TextField
          label="Rating"
          name="rating"
          value={movie.rating}
          onChange={handleChange}
          required
        />
        <TextField
          label="Description"
          name="description"
          value={movie.description}
          onChange={handleChange}
          multiline
          rows={3}
        />
        <TextField
          label="Image URL"
          name="image"
          value={movie.image}
          onChange={handleChange}
        />

        <Button type="submit" variant="contained">
          {movie._id ? "Update" : "Register"}
        </Button>
      </Box>
    </Box>
  );
};

export default AddMovie;