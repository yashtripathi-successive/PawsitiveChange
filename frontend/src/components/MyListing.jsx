import { useEffect, useState } from "react";
import { Box, Typography, Card, CardContent, CardMedia, Grid, Button, CardActions,  Dialog, DialogTitle, DialogContent, DialogActions, TextField } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function MyListing() {
  const [pets, setPets] = useState([]);
  const [editPet, setEditPet] = useState(null); 
  const navigate = useNavigate();
  const token = sessionStorage.getItem("token");

  const FETCH_PET_BY_USER = `
    query Query {
    getPetByUser {
    _id
    name
    category
    breed
    postedBy {
      name
    }
    location
    illness
    vacination
    price
    photos
    }
  }`

  const DELETE_PET_PER_USER =`
  mutation Mutation($deletePetByUserId: ID!) {
  deletePetByUser(id: $deletePetByUserId) {
    _id
    name
    category
    breed
    postedBy {
      name
    }
    location
    illness
    vacination
    price
    photos
    }
  }`

  const UPDATE_PET = `
  mutation Mutation($id: ID!, $name: String!, $category: String!, $breed: String!, $location: String!, $illness: String!, $vacination: String!, $price: String!) {
  updatePet(_id: $id, name: $name, category: $category, breed: $breed, location: $location, illness: $illness, vacination: $vacination, price: $price) {
    _id
    name
    category
    breed
    location
    illness
    vacination
    price
    photos
   }
  }`

  useEffect(() => {
    if (!token) navigate("/login");

    const fetchMyPets = async () => {
      try {
        const res = await fetch("http://localhost:4000/graphql", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ query: FETCH_PET_BY_USER,
        }),
        });

        const result = await res.json();
        console.log("GRAPHQL RESULT:", result);
        if (result.errors) {
          console.error(result.errors);
        } else {
          setPets(result.data.getPetByUser);
        }
      } catch (err) {
        console.error(err);
      }
    };

    fetchMyPets();
  }, [token, navigate]);

  const handleDelete = async (id) => {
    try {
      const res = await fetch("http://localhost:4000/graphql", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          query: DELETE_PET_PER_USER,
          variables: { deletePetByUserId: id },
        }),
      });

      const result = await res.json();
      console.log("DELETE RESULT:", result);

      // if (!result.errors) {
      //   setPets(result.data.deletePetByUserId); 
      // }

      if (!result.errors) {
        const deletedPet = result.data.deletePetByUser;
        setPets((prev) => prev.filter((p) => p._id !== deletedPet._id));
      }
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };

  const handleEdit = (pet) => {
    setEditPet({ ...pet }); 
  };

 const handleSaveEdit = async () => {
  try {
    const res = await fetch("http://localhost:4000/graphql", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        query: UPDATE_PET,
        variables: {
          id: editPet._id,
          name: editPet.name,
          category: editPet.category,
          breed: editPet.breed,
          location: editPet.location,
          illness: editPet.illness,
          vacination: editPet.vacination,
          price: String(editPet.price), 
        },
      }),
    });

    const result = await res.json();
    if (!result.errors) {
      const updated = result.data.updatePet;
      setPets((prev) =>
        prev.map((p) => (p._id === updated._id ? updated : p))
      );
      setEditPet(null); 
    } else {
      console.error(result.errors);
    }
  } catch (err) {
    console.error("Update failed:", err);
  }
};


  

  if (!pets.length) {
    return (
      <Box sx={{ py: 6, textAlign: "center" }}>
        <Typography variant="h4">You have not listed any pets yet.</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ py: 6, px: 3 }}>
      <Typography variant="h4" gutterBottom sx={{display:"flex", justifyContent:"center"}}>
        My Listings
      </Typography>
      <Grid container spacing={3} sx={{display:"flex", justifyContent:"center", marginTop:"20px"}} >
        {pets.map((pet) => (
          <Grid item xs={12} sm={6} md={4} key={pet._id}>
            <Card sx={{borderRadius:"25px", width:"200px", height:"100%"}}>
              {pet.photos && pet.photos[0] && (
                <CardMedia component="img" height="200" image={pet.photos[0]} alt={pet.name}/>
                )}
              <CardContent>
                <Typography variant="h6" sx={{textAlign:"center"}}><strong>{pet.name}</strong></Typography>
                <Typography variant="body2" sx={{textAlign:"center"}}><strong>{pet.category}</strong></Typography>
                <Typography variant="body2" sx={{textAlign:"center"}}><strong>{pet.breed}</strong></Typography>
                <Typography variant="body2" sx={{textAlign:"center"}}><strong>Location: </strong>{pet.location}</Typography>
                <Typography variant="body2" sx={{textAlign:"center"}}><strong>Illness: </strong>{pet.illness}</Typography>
                <Typography variant="body2" sx={{textAlign:"center"}}><strong>Vaccination: </strong>{pet.vacination}</Typography>
                <Typography variant="body2" sx={{textAlign:"center"}}><strong>Price: </strong>Rs.{pet.price}</Typography>
                <CardActions sx={{display:"flex", justifyContent:"center"}}>    
                  <Button color="primary" variant="contained" onClick={() => handleEdit(pet)}> Edit </Button>           
                  <Button color="primary" variant="contained" onClick={() => handleDelete(pet._id)}> Delete </Button>
                </CardActions>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

        <Dialog open={Boolean(editPet)} onClose={() => setEditPet(null)} fullWidth maxWidth="sm">
        <DialogTitle>Edit Pet</DialogTitle>
        <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 1 }}>
          <TextField label="Name" value={editPet?.name}
            onChange={(e) => setEditPet({ ...editPet, name: e.target.value })}
          />
          <TextField label="Category" value={editPet?.category}
            onChange={(e) => setEditPet({ ...editPet, category: e.target.value })}
          />
          <TextField label="Breed" value={editPet?.breed}
            onChange={(e) => setEditPet({ ...editPet, breed: e.target.value })}
          />
          <TextField label="Location" value={editPet?.location}
            onChange={(e) => setEditPet({ ...editPet, location: e.target.value })}
          />
          <TextField label="Illness" value={editPet?.illness}
            onChange={(e) => setEditPet({ ...editPet, illness: e.target.value })}
          />
          <TextField label="Vaccination" value={editPet?.vacination}
            onChange={(e) => setEditPet({ ...editPet, vacination: e.target.value })}
          />
          <TextField label="Price" type="number"
            value={editPet?.price}
            onChange={(e) => setEditPet({ ...editPet, price: e.target.value })}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditPet(null)}>Cancel</Button>
          <Button onClick={handleSaveEdit} variant="contained" color="primary">Save</Button>
        </DialogActions>
      </Dialog>
    
    </Box>
  );
}
import {

} from "@mui/material";
