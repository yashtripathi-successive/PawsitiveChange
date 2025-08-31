import { Box, Card, CardContent, CardMedia, Grid, Typography } from '@mui/material';
import React from 'react';
import cat1 from "../assets/cat1.jpg"
import cat2 from "../assets/cat2.jpg"
import basenji from "../assets/basenji.jpg"
import beagle from "../assets/beagle.jpg"


const BenefitsOfHavingPet = () => {
  const benefits = [
    {
      title: "Unconditional Love ❤️",
      description: "Pets provide companionship and love that brighten your life every day.",
      image: beagle,
    },
    {
      title: "Improved Health 🧘‍♂️",
      description: "Pet owners often experience lower stress, anxiety, and better heart health.",
      image: cat2,
    },
    {
      title: "Active Lifestyle 🏃‍♂️",
      description: "Walking and playing with pets helps keep you fit and energetic.",
      image: basenji,
    },

  ];

  return (
    <Box sx={{ py: 6, textAlign: "center", position: 'relative', overflow: 'hidden' }}>
      <Typography variant="h4" gutterBottom sx={{ fontWeight: "bold", mb: 4 }}>
        Benefits of Having Pets
      </Typography>

      <Grid container spacing={3} justifyContent="center">
        {benefits.map((benefit, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', borderRadius: 3, boxShadow: 3 }}>
              <CardMedia component="img" image={benefit.image} alt={benefit.title} 
              sx={{ width: "100%", height: "20rem", objectFit: "fill", borderRadius: "16px", display: "block",  mx: "auto", maxWidth:"30rem"}}/>              
              <CardContent>
                <Typography variant="h6" gutterBottom>{benefit.title}</Typography>
                <Typography variant="body2" color="text.secondary">
                  {benefit.description}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default BenefitsOfHavingPet;
