import React, { useState } from "react";
import axios from "axios";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: ""
  });

  const [error, setError] = useState(""); // single error message

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError(""); // this clears error when typing
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    
    if (!formData.username || !formData.email || !formData.password) {
      setError("All fields are required!");
      return;
    }

    if (!formData.email.includes("@")) {
      setError("Email must include '@'");
      return;
    }

    if (formData.password.length < 4) {
      setError("Password must be at least 4 characters");
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:3000/register/newuser",
        formData
      );
      setError(""); // clear error
      alert("Registered successfully"); 
      navigate("/")
      setFormData({ username: "", email: "", password: "" }); // clear form
    } catch (err) {
      setError("Something went wrong. Try again");
    }
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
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
      <h2>Register</h2>

      <TextField
        fullWidth
        label="Username"
        name="username"
        value={formData.username}
        onChange={handleChange}
        margin="normal"
      />
      <TextField
        fullWidth
        label="Email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        margin="normal"
      />

      <TextField
        fullWidth
        label="Password"
        name="password"
        type="password"
        value={formData.password}
        onChange={handleChange}
        margin="normal"
      />

      {error && <p style={{ color: "red", marginTop: 10 }}>{error}</p>}

      <Button type="submit" variant="contained" fullWidth sx={{ mt: 2 }}>
        Register
      </Button>
    </Box>
  );
};

export default Register;