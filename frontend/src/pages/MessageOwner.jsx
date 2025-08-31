import { Alert, Box, Button, Card, CardContent, Snackbar, TextField, Typography } from '@mui/material'
import { jwtDecode } from 'jwt-decode'
import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import {createClient} from "graphql-ws"

const MessageOwner = () => {

  const [chatInput,setChatInput] = useState('')
  const navigate = useNavigate()
  const location = useLocation()
  const [notification,setNotification] = useState(false)

  

    const token = sessionStorage.getItem("token")
    const {id} = jwtDecode(token)
    console.log("location - data checking - senderid",id)



    const pet = location.state?.selectedOwner
    console.log("location - data checking - postedby or receiverid",pet?.postedBy?._id)
    console.log("location - data checking - petid",pet._id)
  
  
     const SEND_MESSAGE=`
     mutation Mutation($senderId: ID!, $receiverId: ID!, $petId: ID!, $message: String!) {
     sendMessage(senderId: $senderId, receiverId: $receiverId, petId: $petId, message: $message) {
      _id
      senderId
      receiverId
      petId
      message
      }
     }`

  const handleMessageSubmission = async (e) => {
    e.preventDefault()
     const token = sessionStorage.getItem("token");
          const res= await fetch("http://localhost:4000/graphql", {
              method: "POST",
              headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
              body: JSON.stringify({ query: SEND_MESSAGE,
              variables: {
                  senderId: id,
                  receiverId: pet.postedBy._id,
                  petId: pet._id,
                  message: chatInput,
                  },
              }),
          });

          const data = await res.json()
          console.log(data)

    setChatInput("")
    setNotification(true)
    setTimeout(()=>{
      navigate("/browsepets")
    },5000)



  }
   return (
    <Box display="flex" justifyContent="center" alignItems="center" minHeight="90vh">
      <Card sx={{ width: 400, p: 2, borderRadius: 3, boxShadow: 4 }}>
        <CardContent>
          <Typography variant="h5" textAlign="center" gutterBottom>
            Send Your Message
          </Typography>

          <form onSubmit={handleMessageSubmission}>
            <TextField label="Message" name="message" fullWidth multiline
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              required
              sx={{mt:2}}
            />

            <Button
              type="submit"
              variant="contained"
              fullWidth
              sx={{ mt: 2, borderRadius: 2 ,backgroundColor:"#1D7A82",color:"white"}}
            >
              Send Message
            </Button>
          </form>
        </CardContent>
      </Card>

       <Snackbar
        open={notification}
        autoHideDuration={3000}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        onClose={() => setNotification(false)}
      >
        <Alert severity="success" onClose={() => setNotification(false)}>
          Message sent successfully!
        </Alert>
      </Snackbar>
    </Box>
  )
}

export default MessageOwner
