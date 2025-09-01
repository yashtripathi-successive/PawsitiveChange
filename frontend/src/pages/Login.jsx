import React, { useState } from "react"
import { Navigate, Link as routerLink, useNavigate } from "react-router-dom"
import {
  Box,
  Card,
  CardContent,
  TextField,
  Typography,
  Button,
  Link,
} from "@mui/material"
import LoginWithOTP from "./LoginWithOTP"

export default function Login({ onSwitch, setUserName }) {
  //localStorage.setItem("token", data.signIn.token);
  
const  SIGN_IN_USER = `
    mutation ($email: String!, $password: String!) {
    signIn(email: $email, password: $password) {
    name
    email
    password
    token
    }
    }`

const [form, setForm] = useState({ email: "", password: "" })
const navigate = useNavigate()

const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
}

const changeToOTPLogin = () => {
  navigate("/otplogin")
}

const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      const response = await fetch("http://localhost:4000/graphql", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          query: SIGN_IN_USER,
          variables: { ...form },
        }),
      })

      const result = await response.json()

      if (result.errors) throw new Error(result.errors[0].message)

      const { token, name } = result.data.signIn
      sessionStorage.setItem("token", token) 
      sessionStorage.setItem("name",name)
      setUserName(name)
      //window.dispatchEvent(new Event("storage"))
      alert(`Welcome back, ${name}!`)
      navigate("/",{replace:true})

    } catch (err) {
      console.error("Login Error:", err.message)
      alert(err.message)
    } 
}

return (
    <Box display="flex" justifyContent="center" alignItems="center" minHeight="90vh">
        <Card sx={{ width: 400, p: 2, borderRadius: 3, boxShadow: 4 }}>
            <CardContent>
            <Typography variant="h5" textAlign="center" gutterBottom>
                Login
            </Typography>

            <form onSubmit={handleSubmit}>
                
                
                <TextField label="Email" type="email" name="email" fullWidth margin="normal"
                value={form.email}
                onChange={handleChange}
                required
                />
                <TextField label="Password" type="password" name="password" fullWidth margin="normal"
                value={form.password}
                onChange={handleChange}
                required
                />

                <Button type="submit" variant="contained" fullWidth
                sx={{ mt: 2, borderRadius: 2 ,backgroundColor:"#1D7A82",color:"white"}}
                >
                Login
                </Button>
            </form>
            <Typography variant="body2" textAlign="center" sx={{ mt:2 }}>
                <Link component={routerLink} to="/forgot-password" sx={{color:"#1D7A82"}}>
                    Forgot Password
                </Link>
            </Typography>
            <Typography variant="body2" textAlign="center" sx={{ mt: 2 }}>
                Don’t have an account?{" "}
                <Link component={routerLink} onClick={onSwitch} to="/signup" sx={{color:"#1D7A82"}}>
                Signup
                </Link>
            </Typography>
            <Typography variant="body2" textAlign="right" sx={{ mt:2 }}>
              <Button  variant="contained" onClick={changeToOTPLogin} sx={{color:"white" , backgroundColor:"#1D7A82"}}>Try Another Way?</Button>
              </Typography>
            </CardContent>
        </Card>
    </Box>
  )
}
