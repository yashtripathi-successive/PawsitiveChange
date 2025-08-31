import { Box, Container, Grid, Typography } from '@mui/material'
import React from 'react'

const HowItWorks = () => {
  return (
    <>
    <Box sx={{ py: 6, bgcolor: "#f9f9f9" }}>
        <Container>
            <Typography variant="h4" gutterBottom sx={{ textAlign: "center", fontWeight: "bold", mb: 4 }}>
                How It Works 🐾
            </Typography>
        </Container>
          
          <Grid container spacing={4} sx={{justifyContent:'center'}}>
            <Grid item xs={12} md={4} textAlign="center">
              <Typography variant="h5">1️⃣ Browse Pets</Typography>
              <Typography color="text.secondary" sx={{mt:2}}>Explore pets looking for a loving home.</Typography>
            </Grid>
            <Grid item xs={12} md={4} textAlign="center">
              <Typography variant="h5">2️⃣ Connect</Typography>
              <Typography color="text.secondary" sx={{mt:2}}>Contact owners or shelters securely.</Typography>
            </Grid>
            <Grid item xs={12} md={4} textAlign="center">
              <Typography variant="h5">3️⃣ Adopt & Love</Typography>
              <Typography color="text.secondary" sx={{mt:2}}>Welcome your new furry friend home.</Typography>
            </Grid>
          </Grid>
      </Box>
    </>
  )
}

export default HowItWorks
