import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import axios from "axios";

const Login = () => {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    username: "",
    password: ""
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
    setError("");
  };

   const handleLogin = (e) => {
    e.preventDefault();

    if (!user.username || !user.password) {
      setError("Username and Password are required!");
      return;
    }

  

    axios.post("http://localhost:3000/user/login", user)
      .then((response) => {
        alert(response.data.message);

        if (response.data.usertoken) {
          localStorage.setItem("token", response.data.usertoken); // store JWT token
          navigate("/"); // redirect to home
        }
      })
    .catch ((err)=> {
       console.log(err) 
       alert('login failed')
    })
}


  return (
    <Box
      component="form"
      onSubmit={handleLogin}
      sx={{
        width: 400,
        mx: "auto",
        mt: 5,
        p: 3,
        boxShadow: 3,
        borderRadius: 2,
        textAlign: "center"
      }}
    >
      <h1 style={{ color: "blue" }}>User Login</h1>

      <TextField
        label="User Name"
        name="username"
        value={user.username}
        onChange={handleChange}
        fullWidth
        margin="normal"
      />

      <TextField
        label="Password"
        name="password"
        type="password"
        value={user.password}
        onChange={handleChange}
        fullWidth
        margin="normal"
      />

      {error && <p style={{ color: "red", marginTop: 10 }}>{error}</p>}

      <Button variant="contained" type="submit" fullWidth>
        LOGIN
      </Button>
    </Box>
  );
};

export default Login;