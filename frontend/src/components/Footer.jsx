import { Box, Typography } from '@mui/material'
import React from 'react'

const Footer = () => {
  return (
    <Box sx={{ mt:2, textAlign: "center", background: "#1D7A82", minHeight:"60px",
    backdropFilter: "blur(12px)",
    borderRadius: "12px",
    boxShadow: "0px 4px 20px rgba(0,0,0,0.1)",
    color:"white" }} >
        <Typography variant="h6" sx={{mt:2,mb:2}}>
            Made with ❤️ by Yash Tripathi
        </Typography>
    </Box>
  )
}

export default Footer
