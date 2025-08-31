import { useRef, useState } from "react";
import {
  Box,
  Card,
  CardContent,
  TextField,
  Typography,
  Button,
  MenuItem,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function PostPet() {
  const [uploading, setUploading] = useState(false);
  const navigate = useNavigate();

  
  const [form, setForm] = useState({
    name: "",
    category: "dog",
    breed: "",
    location: "",
    illness: "",
    vacination: "",
    price: "",
    photos:[]
  })

  const breedOptions = {
    dog: ["Labrador", "German Shepherd", "Desi", "Golden Retriever", "Pug"],
    cat: ["Persian", "Siamese", "Maine Coon", "Bengal", "Desi"],
    other: ["Rabbit", "Parrot", "Hamster", "Turtle", "Fish"],
  }

  const fileInputRef = useRef()

  const handleAddImagesClick = () => {
    fileInputRef.current.click(); 
  }

  const handleFilesChange = async (e) => {
    const files = Array.from(e.target.files);
    setUploading(true);

    const uploadedUrls = [];
    for (const file of files) {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("upload_preset", "pet_upload"); 

      const res = await fetch(
      "https://api.cloudinary.com/v1_1/dqfe8dfox/image/upload",
      { method: "POST", body: formData }
      );
      const data = await res.json();
      uploadedUrls.push(data.secure_url);
    }

    setForm(prev => ({ ...prev, photos: [...prev.photos, ...uploadedUrls] }));
    setUploading(false);
  }

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "category") {
      setForm({ ...form, category: value, breed: "" });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const ADD_PET = `
    mutation Mutation($name: String!, $category: String!, $breed: String!, $location: String!, $illness: String!, $vacination: String!, $price: Int!, $photos: [String!]!) {
    addPet(name: $name, category: $category, breed: $breed, location: $location, illness: $illness, vacination: $vacination, price: $price, photos: $photos) {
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

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = sessionStorage.getItem("token");
      if (!token) {
        alert("Please login first!");
        navigate("/login");
        return;
      }

      const response = await fetch("http://localhost:4000/graphql", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`, 
        },
        body: JSON.stringify({
          query: ADD_PET,
          variables: { ...form , price: parseInt(form.price,10), photos:form.photos},
        }),
      });

      const result = await response.json();
      if (result.errors) throw new Error(result.errors[0].message);

      alert(`Pet "${result.data.addPet.name}" listed successfully! 🐾`);
      navigate("/browsepets");
    } catch (err) {
      console.error("Error adding pet:", err.message);
      alert(err.message);
    }
  };

  

  return (

    <Box display="flex" justifyContent="center" alignItems="center" minHeight="90vh">
      <Card sx={{ width: 450, p: 3, borderRadius: 3, boxShadow: 4 }}>
        <CardContent>
          <Typography variant="h5" textAlign="center" gutterBottom>
            List an Animal for Adoption 🐾
          </Typography>

          <form onSubmit={handleSubmit}>
            <TextField label="Pet Name" name="name" fullWidth margin="normal"
              value={form.name}
              onChange={handleChange}
              required
            />

            <TextField label="Category" name="category" select fullWidth margin="normal"
              value={form.category}
              onChange={handleChange}
              required
            >
              <MenuItem value="dog">Dog</MenuItem>
              <MenuItem value="cat">Cat</MenuItem>
              <MenuItem value="other">Other</MenuItem>
            </TextField>

            <TextField label="Breed" name="breed" fullWidth select margin="normal"
              value={form.breed}
              onChange={handleChange}
              required
            >
              {breedOptions[form.category].map((b, i) => (
                <MenuItem key={i} value={b}>
                  {b}
                </MenuItem>
              ))}
            </TextField>
            <TextField label="location" name="location" fullWidth margin="normal" value={form.location}
              onChange={handleChange}
              required
            />

            <TextField label="illness" name="illness" fullWidth margin="normal" value={form.illness}
              onChange={handleChange}
              required
            />

            <TextField label="vacination" name="vacination" fullWidth margin="normal" value={form.vacination}
              onChange={handleChange}
              required
            />

            <TextField label="price" name="price" fullWidth margin="normal" value={form.price}
              onChange={handleChange}
              required
            />

            <Button type="button" variant="outlined" fullWidth sx={{ mt: 2, borderRadius: 2 }} onClick={handleAddImagesClick} >
              {uploading ? "Uploading..." : "Add Images"}
            </Button>

            <input type="file" multiple ref={fileInputRef} style={{ display: "none" }} onChange={handleFilesChange} />
            <Box display="flex" gap="10px" mt={2}>
              {form.photos.map((url, i) => (
              <img key={i} src={url} alt={`pet-${i}`} style={{ width: "80px", height: "80px", objectFit: "cover" }} />
              ))}
            </Box>

            <Button type="submit" variant="contained" fullWidth sx={{ mt: 2, borderRadius: 2 ,color:"white",backgroundColor:"#1D7A82"}} >
              Submit
            </Button>
          </form>
        </CardContent>
      </Card>
    </Box>
  );
}
