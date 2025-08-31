import React, { useState } from "react"
import { Link as routerLink, useNavigate } from "react-router-dom"
import {
  Box,
  Card,
  CardContent,
  TextField,
  Typography,
  Button,
  Link,
} from "@mui/material"

export default function Signup({ onSwitch }) {

  const SIGN_UP_USER = `
  mutation ($name: String!, $email: String!, $password: String!) {
  signUp(name: $name, email: $email, password: $password) {
    name
    email
    password
    token
    }
  }`

  const [form, setForm] = useState({ name: "", email: "", password: "" })
  const navigate = useNavigate()

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:4000/graphql", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          query: SIGN_UP_USER,
          variables: { ...form },
        }),
      });

      const result = await response.json();

      if (result.errors) {
        throw new Error(result.errors[0].message);
      }

      const { token } = result.data.signUp;
      sessionStorage.setItem("token", token); 
      alert("Account created successfully!");
      navigate("/Login",{replace:true})
    } catch (err) {
      console.error("Signup Error:", err.message);
      alert(err.message);
    } 
  };

  return (
    <Box display="flex" justifyContent="center" alignItems="center" minHeight="90vh">
      <Card sx={{ width: 400, p: 2, borderRadius: 3, boxShadow: 4 }}>
        <CardContent>
          <Typography variant="h5" textAlign="center" gutterBottom >
            Sign Up
          </Typography>

          <form onSubmit={handleSubmit}>
            <TextField label="Name" name="name" fullWidth margin="normal" value={form.name} onChange={handleChange} required />
            <TextField label="Email" type="email" name="email" fullWidth margin="normal" value={form.email} onChange={handleChange} required />
            <TextField label="Password" type="password" name="password" fullWidth margin="normal" value={form.password} onChange={handleChange} required/>

            <Button type="submit" variant="contained" fullWidth sx={{ mt: 2, borderRadius: 2 ,backgroundColor:"#1D7A82",color:"white"}}>
              Sign Up
            </Button>
          </form>

          <Typography variant="body2" textAlign="center" sx={{ mt: 2 }}>
            Already have an account?{" "}
            <Link component={routerLink} onClick={onSwitch} to="/login" sx={{color:"#1D7A82"}}>
              Login
            </Link>
          </Typography>
        </CardContent>
      </Card>
    </Box>
  )
}
