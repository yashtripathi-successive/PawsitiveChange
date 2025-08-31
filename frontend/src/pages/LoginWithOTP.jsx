import { Box, Button, Card, TextField } from '@mui/material'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const LoginWithOTP = () => {

    const [email,setEmail] = useState('')
    const [otp,setOtp] = useState('')
    const navigate = useNavigate()

    const SEND_MAIL_FOR_OTP =`
    mutation Mutation($email: String!) {
    sendMailForOTP(email: $email) {
    success
    message
    }
   }`

    const VERIFY_OTP=`
    mutation Mutation($email: String!, $otp: String!) {
    verifyOTP(email: $email, otp: $otp) {
    success
    token
    message
    }
   }`

    const sendOTP = async () => {

        const res = await fetch("http://localhost:4000/graphql",{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({query:SEND_MAIL_FOR_OTP,variables:{email}})
        })

        const data = await res.json()
        console.log(data)

    } 

    const verifyOTPandLogging = async (e) => {

        e.preventDefault()

        const res = await fetch("http://localhost:4000/graphql",{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({query:VERIFY_OTP,variables:{email,otp}})
        })

        const data = await res.json()

        console.log("details successfully verified",email,otp,data)

        if(data.data.verifyOTP.success){
            sessionStorage.setItem("token",data.data.verifyOTP.token)
            sessionStorage.setItem("email",email)
            alert("Login successfull")
            navigate("/")

        }
    }

  return (
    <>
        <Box display="flex" justifyContent="center" alignItems="center" minHeight="90vh">
            <Card sx={{ width: 400, p: 2, borderRadius: 3, boxShadow: 4 }}> 
            <form onSubmit={verifyOTPandLogging}>
            <TextField label="Enter Your Email" value={email} onChange={(e)=>setEmail(e.target.value)} fullWidth required sx={{mt:2}}/>
            <Box sx={{display:"flex",justifyContent:"right"}}>
            <Button  variant="contained" sx={{mt:2,backgroundColor:"#1D7A82",color:"white"}} onClick={sendOTP}>Send OTP</Button>
            </Box>

            <TextField label="Enter OTP" value={otp} onChange={(e)=>setOtp(e.target.value)} fullWidth required sx={{mt:2}} />
            <Button variant="contained" sx={{textAlign:"center", mt:2,color:"white",backgroundColor:"#1D7A82"}} fullWidth type="submit">
                Login
            </Button>
            </form>
            </Card>
        </Box>
    </>
  )
}

export default LoginWithOTP
