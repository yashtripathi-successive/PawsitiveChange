import { AppBar, Box, Button, Toolbar, Typography } from '@mui/material'
import {Link} from "react-router-dom"


const Navbar = ({userName,handleLogout}) => {
    
  const storedUser = sessionStorage.getItem("email")
  return (
    <AppBar position="static"  sx={{ mb: 4, background: "#1D7A82", backdropFilter: "blur(12px)",
    borderRadius: "12px",
    boxShadow: "0px 4px 20px rgba(0,0,0,0.1)",
    color:"white" }}>
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
            <Typography variant="h6" component={Link} to="/" sx={{textDecoration:"none", color:"white", fontWeight:"bold"}}> 
                 Pawsitive Change
            </Typography>
            <Box>
                {userName || storedUser ? (
                <>
                <Typography variant="body1" sx={{ display: "inline", mr: 2 }} >
                    Welcome, {userName || storedUser.split("@")[0]} 👋
                </Typography>
                <Button color="inherit" component={Link} to="/myaccount">
                    My Account
                </Button>
                
                {/* <Button color="inherit" component={Link} to="/mylisting">
                    My Listing
                </Button> */}
                <Button color="inherit" onClick={handleLogout}>
                    Logout
                </Button>
                </>
                ) : (
                <>
                <Button color="inherit" component={Link} to="/login">
                    Login
                </Button>
                <Button color="inherit" variant="outlined" sx={{ ml: 1 }} component={Link} to="/signup" >
                    Signup
                </Button>
                </>
                )}
            </Box>
        </Toolbar>
    </AppBar>
  )
}

export default Navbar
