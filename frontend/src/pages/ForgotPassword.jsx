import { Box, Button, Paper, TextField, Typography } from '@mui/material'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const ForgotPassword = () => {
    const [email,setEmail] = useState('')
    const [newPassword,setNewPassword] = useState('')
    const [confirmNewPassword,setConfirmNewPassword] = useState('')
    const token = sessionStorage.getItem("token")
    const navigate = useNavigate()

    const PASSWORD_CHANGE =`
    mutation Mutation($email: String!, $newPassword: String!) {
    forgotPassword(email: $email, newPassword: $newPassword) {
    name
    email
    password
    }
   }`

    const handleSubmit = async (e) => {
        e.preventDefault()

        if(newPassword !== confirmNewPassword){
            alert("Passwords did not match")
            setEmail("")
            setNewPassword('')
            setConfirmNewPassword('')
            return
        }

        const res= await fetch("http://localhost:4000/graphql",{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
                
            },
            body:JSON.stringify({query:PASSWORD_CHANGE, variables:{email,newPassword}})
        })

        const data = await res.json()
        alert("password changed successfully")
        setEmail("")
        setNewPassword("")
        setConfirmNewPassword("")
        navigate("/login")

        
    }

  return (
    <>
    <Box sx={{display:"flex",flexDirection:"Column", justifyContent:"center", alignItems:"center", minHeight:"90vh"}}>
        
        <Paper elevation={3} sx={{ p: 4, borderRadius: 3, width: 500, textAlign: "center" }}>
            <Typography variant="h5" 
                sx={{mb:2, display:"flex", justifyContent:"center",alignItems:"center",textAlign:"center" 
                }}>
                    Forgot Password
            </Typography>
            
            <form onSubmit={handleSubmit}>

                <TextField label="Email" type="email" fullWidth sx={{mb:2}}
                value={email}
                onChange={(e)=>setEmail(e.target.value)}
                required
                />

                <TextField label="New Password" type="password" fullWidth sx={{mb:2}}
                value={newPassword}
                onChange={(e)=>setNewPassword(e.target.value)}
                required
                />

                <TextField label="Confirm New Password" type="password" fullWidth sx={{mb:2}}
                value={confirmNewPassword}
                onChange={(e)=>setConfirmNewPassword(e.target.value)}
                required
                />
                <Button type="submit" variant='contained' sx={{mb:2,backgroundColor:"#1D7A82",color:"white"}} 
                >
                Reset Password
                </Button>
            </form>
        </Paper>
    </Box>
    </>
  )
}

export default ForgotPassword
