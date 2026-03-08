import React, { useEffect, useState } from 'react';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { Grid, Box } from '@mui/material';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../axiosinterceptor';

const ViewMovie = () => {
  const [movies, setMovies] = useState([]);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  // Fetch movies
  const fetchMovies = async () => {
    try {
      const res = await axios.get('http://localhost:3000/movies/get');
      setMovies(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  const handleDelete = async (id) => {
    try {
      await axiosInstance.delete(`http://localhost:3000/movies/delete/${id}`);
      setMovies(movies.filter(movie => movie._id !== id));
    } catch (error) {
      console.error("Delete failed", error);
    }
  };

  return (
    <>
      {/* Add Movie Button
      <Box sx={{ textAlign: "center", mt: 2 }}>
        <Button
          variant="contained"
          onClick={() => navigate('/add')}
        >
          ADD MOVIE
        </Button>
      </Box> */}

      <Grid container spacing={3} padding={3}>
        {movies.map(movie => (
          <Grid item xs={12} sm={6} md={4} key={movie._id}>
            <Card>
              <CardMedia
                component="img"
                height="200"
                image={movie.image || "https://via.placeholder.com/300x200"}
                alt={movie.title}
              />
              <CardContent>
                <Typography variant="h6">{movie.title}</Typography>
                <Typography variant="body2">
                  Genre: {movie.genre}<br />
                  Language: {movie.language}<br />
                  Year: {movie.releaseYear}<br />
                  Rating: {movie.rating}<br />
                  {movie.description}
                </Typography>
              </CardContent>
              <CardActions>
                {token &&(
                  <>
                <Button onClick={() => navigate('/add', { state: movie })}>
                  EDIT
                </Button>
                <Button
                  color="error"
                  onClick={() => handleDelete(movie._id)}
                >
                  DELETE
                </Button>
                  </>
                  
                )}
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </>
  );
};

export default ViewMovie;