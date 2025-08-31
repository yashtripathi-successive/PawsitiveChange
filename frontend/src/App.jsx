import { Routes, Route, useNavigate } from "react-router-dom"
import LandingPage from "./pages/LandingPage"
import Login from "./pages/Login"
import Signup from "./pages/Signup"
import BrowsePets from "./pages/BrowsePets"
import ProtectedRoute from "./routes/ProtectedRoute"
import PostPet from "./pages/PostPet"
import MyListing from "./components/MyListing"
import Navbar from "./components/Navbar"
import { useEffect, useState } from "react"
import Footer from "./components/Footer"
import { Box } from "@mui/material"
import Router from "./routes/Router"

export default function App() {

  const [userName, setUserName] = useState(() => sessionStorage.getItem("name"));
  const navigate = useNavigate()

  const handleLogout = () => {
    sessionStorage.removeItem("token")
    sessionStorage.removeItem("name")
    sessionStorage.removeItem("email")
    setUserName(null)
    navigate('/')
  }
  useEffect(() => {
    const syncUserName = () => {
      setUserName(sessionStorage.getItem("name"))
    }

    window.addEventListener("storage", syncUserName)

    syncUserName()

    return () => {
      window.removeEventListener("storage", syncUserName)
    }
  }, [])
  return (
    
     <Box sx={{ display:"flex", flexDirection: "column", minHeight: "100vh" }} >
        <Navbar userName={userName} handleLogout={handleLogout}/>
            <Box sx={{ flex : 1}}>
                <Router/>
            </Box>
        <Footer/>
    </Box>
    
  )
}
