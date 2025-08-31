import { Box, Card, CardContent, TextField, Typography } from '@mui/material'
import React from 'react'
import MyListing from '../components/MyListing'
import {jwtDecode} from "jwt-decode"
import MessagesReceived from '../components/MessagesReceived'

const MyAccount = () => {
    const token = sessionStorage.getItem("token")
    const userData = jwtDecode(token)
    console.log(userData)
  return (
    <>
    <Box sx={{ py: 6, px: 3 , justifyContent:"center",minHeight: "100vh"}}>
      <Typography variant="h4" sx={{display:"flex", justifyContent:"center"}} mb={2}>User Details</Typography>
      
        <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center"}} >
        <Card sx={{ width: 400, p: 3, borderRadius: 3, boxShadow: 4 }}>
        <CardContent>
        <TextField label="Name"  sx={{marginBottom:"10px" , marginTop:"10px"}}
        fullWidth
        value={userData.name} 
        slotProps={{input:{readOnly:true}}}
        />

        <TextField label="Email" sx={{marginTop:"10px", marginBottom:"10px"}}
        fullWidth
        value={userData.email} 
        slotProps={{input:{readOnly:true}}}
        />
        </CardContent>
        </Card>
        </Box>

        <MyListing/>

        <MessagesReceived/>

    </Box>
    </>
  )
}

export default MyAccount
