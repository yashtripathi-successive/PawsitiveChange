import React, { useEffect, useState } from "react";
import {
  Grid,
  Card,
  CardContent,
  Typography,
  CircularProgress,
  Button,
  CardMedia,
  Box,
  TextField,
  Select,
  MenuItem,
  InputLabel,
} from "@mui/material";
import { Checkbox } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

export default function BrowsePets() {

  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedOwner,setSelectedOwner] = useState('')
  const [search,setSearch] = useState("")
  const [filteredPets,setFilteredPets] = useState([])
  const [sortField, setSortField] = useState("name")
  const [sortOrder, setSortOrder] = useState("ascending")
  const petsPerpage = 2
  const [currentPage, setCurrentPage] = useState(1)
  const navigate = useNavigate()
  const [selectedCategories, setSelectedCategories] = useState([]);

  const token = sessionStorage.getItem("token");

  let id, name, email;

  if (token) {
    try {
      const decoded = jwtDecode(token);
      id = decoded.id;
      name = decoded.name;
      email = decoded.email;
      console.log("logged in user id:", id);
      console.log("logged in user name:", name);
      console.log("logged in user email:", email);
    } catch (err) {
      console.error("Invalid token", err);
      sessionStorage.removeItem("token"); 
    }
  } else {
      console.log("Guest browsing pets");
  } 


//   const token = sessionStorage.getItem("token")
//   const {id,name,email} = jwtDecode(token)
//   console.log("loggedin user id :",id )
//   console.log("loggedin user name :",name )
//   console.log("loggedin user email :",email )

//   console.log("pet details :",selectedOwner)
//   console.log("pet is posted by:",selectedOwner?.postedBy?._id) 


    const allCategories = ["dog", "cat", "all"]; 
    const handleCategoryChange = (category) => {
    if (selectedCategories.includes(category)) {
      setSelectedCategories(selectedCategories.filter((c) => c !== category));
    } else {
      setSelectedCategories([...selectedCategories, category]);
    }
  };

    useEffect(() => {
      let filtered = pets;

      if (selectedCategories.length > 0) {
      if (!selectedCategories.includes("all")) {
        filtered = filtered.filter((pet) =>
        selectedCategories.includes(pet.category.toLowerCase())
        );
      }
    }

    if (search.trim() !== "") {
    filtered = filtered.filter(
      (pet) =>
        pet.name.toLowerCase().includes(search.toLowerCase()) ||
        pet.category.toLowerCase().includes(search.toLowerCase()) ||
        pet.breed.toLowerCase().includes(search.toLowerCase())
    );
    }

    setFilteredPets(filtered);
    setCurrentPage(1);
    }, [selectedCategories, search, pets]);

    const handleContact = (pet) => {
      setSelectedOwner(pet)
      console.log(selectedOwner)
      navigate("/message",{state:{selectedOwner:pet}})
    }

    const GET_ALL_PETS = `
    query Query {
    getAllPets {
    _id
    name
    category
    breed
    postedBy {
      _id
      email
      name
    }
    location
    illness
    vacination
    price
    photos
    }
   }`

    useEffect(() => {
        async function fetchPets() {
            try {
            const res = await fetch("http://localhost:4000/graphql", {
                method: "POST",
                headers: {
                "Content-Type": "application/json",
                Authorization: token ? `Bearer ${token}` : "",
                },
                body: JSON.stringify({ query: GET_ALL_PETS }),
                })
            const json = await res.json()
            setPets(json.data.getAllPets)
            setFilteredPets(json.data.getAllPets)

            } catch (err) {
                setError(err.message)
            } finally {
                setLoading(false)
            }
        }
        fetchPets()
    }, [])

    if (loading)
        return (
            <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
                <CircularProgress />
            </Box>
        );

    if (error)
        return (
            <Typography color="error" align="center" sx={{ mt: 4 }}>
                Error: {error}
            </Typography>
        );

    const startIndex =(currentPage -1) * petsPerpage
    const lastIndex = startIndex + petsPerpage

    const currentPets = filteredPets.slice()
            .sort((a, b) => {
                if (sortField === "name") return sortOrder === "ascending" ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name);
                if (sortField === "category") return sortOrder === "ascending" ? a.category.localeCompare(b.category) : b.category.localeCompare(a.category);
                if (sortField === "breed") return sortOrder === "ascending" ? a.breed.localeCompare(b.breed) : b.breed.localeCompare(a.breed);
                return 0;
            }).slice(startIndex,lastIndex)

    const totalPages = Math.ceil(filteredPets.length/petsPerpage)

    return (
    <>     
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 2, p: 2, flexWrap: "wrap"}}>
            <TextField 
            label="search for pet" 
            onChange={(e) => setSearch(e.target.value)}
            />
            <Select value={sortField} onChange={(e)=>setSortField(e.target.value)}>
                <MenuItem value="name">Name</MenuItem>
                <MenuItem value="category">Category</MenuItem>
                <MenuItem value="breed">Breed</MenuItem>
            </Select>
            <Select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
                <MenuItem value="ascending">Ascending</MenuItem>
                <MenuItem value="descending">Descending</MenuItem>
            </Select>
            
            <InputLabel>Advanced Filter</InputLabel>
                <Select multiple value={selectedCategories}
                    onChange={(e) => setSelectedCategories(e.target.value)}
                    renderValue={(selected) => selected.join(", ")} 
                >
                {allCategories.map((cat) => (
                <MenuItem key={cat} value={cat}>
                <Checkbox checked={selectedCategories.includes(cat)} />
                <Typography>{cat.charAt(0).toUpperCase() + cat.slice(1)}</Typography>
                </MenuItem>
                ))}
                </Select>
        </Box>


        <Grid container spacing={3} padding={3} justifyContent="center" >
            {currentPets
            .map((pet, index) => (
            <Grid item key={index} >
                <Card sx={{borderRadius:"25px", width:"400px", height:"100%"}}>
                    {pet.photos && pet.photos.length > 0 ? (
                <CardMedia component="img" height="200" image={pet.photos[0]} alt={pet.name}
                sx={{objectFit:"fill"}}/>
                ) : (
                <Box height="180px" display="flex" justifyContent="center" alignItems="center" bgcolor="#f0f0f0"
                >
                    <Typography variant="h2" color="text.secondary">
                        No Image
                    </Typography>
                </Box>
                )}
            
                <CardContent sx={{textAlign:"center"}}>
                    <Typography variant="h6" fontWeight="bold" gutterBottom sx={{textAlign:"center", mt:1}}>
                        {pet.name.toUpperCase()}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{mt:1}}>
                        <strong>{pet.category.charAt(0).toUpperCase() + pet.category.slice(1)}</strong> 
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{mt:1}}>
                        <strong>Breed : {pet.breed.charAt(0).toUpperCase() + pet.breed.slice(1)}  </strong> 
                    </Typography>
                    <Typography variant="caption" color="text.secondary" display="block" sx={{ mt: 1 }}>
                        <strong>Posted By : </strong> {pet.postedBy?.email || "Anonymous"}
                    </Typography>
                    
                    <Typography variant="caption" color="text.secondary" display="block" sx={{ mt: 1 }}>
                        <strong>Location : </strong>{pet?.location}
                    </Typography>
                    <Typography variant="caption" color="text.secondary" display="block" sx={{ mt: 1 }}>
                        <strong>Illness : </strong>{pet?.illness}
                    </Typography>
                    <Typography variant="caption" color="text.secondary" display="block" sx={{ mt: 1 }}>
                        <strong>Vaccination : </strong>{pet?.vacination}
                    </Typography>
                    <Typography variant="caption" color="text.secondary" display="block" sx={{ mt: 1 }}>
                        <strong>Price : </strong>Rs.{pet?.price}
                    </Typography>

                    <Button
                    variant="contained"
                    fullWidth
                    sx={{mt: 2, borderRadius: "30px", fontWeight: "bold",color:"white",backgroundColor:"#1D7A82"}}
                    onClick={()=>handleContact(pet)}
                    >
                        Contact Owner
                    </Button>
                </CardContent>
                </Card>
            </Grid>
            ))}
        </Grid>

        <Box sx={{display:"flex", justifyContent:"center" , alignItems:"center"}}>

            <Button disabled={currentPage === 1} 
            onClick={() => setCurrentPage((prev) => prev-1)} 
            color="primary"
            >
            Previous
            </Button>

            <Typography> {currentPage} </Typography>

            <Button disabled={currentPage === totalPages} 
            onClick={() => setCurrentPage((prev) => prev+1)} 
            color="primary"
            >
            Next
            </Button>
        </Box>

    </>
  );
}
