import React, { useState, useEffect } from "react";
import { Box, Typography, Card, CardContent, CardMedia, IconButton, useTheme } from "@mui/material";
import basenji from '../assets/basenji.jpg';
import cat1 from '../assets/cat1.jpg';
import cat2 from '../assets/cat2.jpg';
import beagle from '../assets/beagle.jpg';
import CircleIcon from '@mui/icons-material/Circle';
import CircleOutlinedIcon from '@mui/icons-material/CircleOutlined';

const stories = [
    {
    img: basenji,
    title: "Bella’s New Home",
    desc: "Bella found a loving family who takes her on daily park walks 🏞️",
    },
    {
    img: cat1,
    title: "Milo’s Happy Place",
    desc: "Milo now enjoys cozy naps and endless cuddles with his new family 🛋️",
    },
    {
    img: cat2,
    title: "Max’s Adventures",
    desc: "Max loves hiking with his new family and making new friends 🐕",
    },
    {
    img: beagle,
    title: "Luna’s Second Chance",
    desc: "Luna now lives happily with her forever family 🌙",
    },
];

export default function AdoptionSlideshow() {
  const [current, setCurrent] = useState(0);
  const theme = useTheme();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent(prev => (prev + 1) % stories.length);
    }, 10000);
    return () => clearInterval(timer);
  }, []);

  const handleDotClick = (index) => {
    setCurrent(index);
  };

  return (
    <Box sx={{ py: 6, textAlign: "center", position: 'relative', overflow: 'hidden' }}>
      <Typography variant="h4" gutterBottom sx={{ fontWeight: "bold", mb: 4 }}>
        🐾 Adoption Stories
      </Typography>

      <Box sx={{ position: 'relative',height: 600,maxWidth: 600,mx: 'auto',overflow: 'hidden',borderRadius: 2, boxShadow: 3}}>
          {stories.map((story, index) => (
          <Box key={index}
            sx={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', opacity: current === index ? 1 : 0,
              transition: 'opacity 1s ease-in-out',
              zIndex: current === index ? 1 : 0,
            }}
          >
            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', bgcolor: theme.palette.background.paper
            }}>
              <CardMedia component="img" image={story.img} alt={story.title} sx={{ objectFit: "fill",height:"70%" }}/>
              <CardContent sx={{ flexGrow: 1 , mt:4}}>
                  <Typography variant="h6" gutterBottom>
                    {story.title}
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    {story.desc}
                  </Typography>
              </CardContent>
            </Card>
          </Box>
        ))}
      </Box>

      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3,gap: 1 }}>
          {stories.map((_, index) => (
            <IconButton key={index} size="small" onClick={() => handleDotClick(index)} aria-label={`Go to slide ${index + 1}`} >
              {current === index ? (
                <CircleIcon fontSize="small" sx={{color:"#1D7A82"}}/>
              ) : (
                <CircleOutlinedIcon fontSize="small" />
              )}
            </IconButton>
          ))}
      </Box>
    </Box>
  );
}
