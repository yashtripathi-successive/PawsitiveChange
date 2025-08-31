import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container,
  Box,
  Grid,
  Card,
  CardContent,
  CardMedia,
} from "@mui/material"
import { Link, useNavigate } from "react-router-dom"
import AdoptionSlideshow from "../components/AdoptionSlideshow"
import { useEffect, useState } from "react"
import ListPet from "../components/ListPet";
import BenifitsOfHavingPet from "../components/BenifitsOfHavingPet";
import HowItWorks from "../components/HowItWorks";

export default function LandingPage() {

    return (
    <Box sx={{ flexGrow: 1 }}>
        
        <Container maxWidth="md" sx={{ textAlign: "center", py: 6 }}>
            <Typography variant="h3" gutterBottom>
                Welcome to Pawsitive Change 
            </Typography>
            <Typography variant="h6" color="text.secondary">
                A platform where loving families meet adorable pets in need of a home.  
                Join us to adopt, share stories, and make a pawsitive impact in their lives.
            </Typography>
            <Button variant="contained"  size="large" sx={{ mt: 3,backgroundColor:"#1D7A82",color:"white" }}
            component={Link}
            to="/browsepets">
            Browse Pets
            </Button>
        </Container>

        <BenifitsOfHavingPet/>

        <HowItWorks/>
      
        <AdoptionSlideshow/>
      
        <ListPet/>
      
    </Box>
  )
}
