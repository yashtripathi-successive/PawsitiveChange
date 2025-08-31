import { Button, Container, Typography } from '@mui/material'
import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

const ListPet = () => {
  const navigate = useNavigate()
  return (
      <Container maxWidth="md" sx={{ textAlign: "center", py: 6 }}>
        <Typography variant="h4" gutterBottom>
            Want to List an Animal for Adoption? 🐾
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
            Give your furry friend the best chance at finding a loving home.  
            Create a listing and connect with caring adopters today.
        </Typography>
        <Button variant="contained" color="primary" size="large" sx={{ borderRadius: 2 ,mt: 3,backgroundColor:"#1D7A82",color:"white" }} 
        onClick={()=>navigate("/postpet")}
        >
            List an Animal
        </Button>
      </Container>
  )
}

export default ListPet
