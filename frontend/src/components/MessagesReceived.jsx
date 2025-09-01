import { Box, Card, CardContent, TextField, Typography, Snackbar, Alert } from '@mui/material'
import { jwtDecode } from 'jwt-decode'
import React, { useEffect, useState } from 'react'
import { createClient } from 'graphql-ws'

const MessagesReceived = () => {
  const [messages, setMessages] = useState([])
  const [notification, setNotification] = useState(null) 
  
  const token = sessionStorage.getItem("token")
  const { id } = jwtDecode(token)

  const GET_MESSAGES = `
    query GetMessages($receiverId: ID!) {
      getMessages(receiverId: $receiverId) {
        _id
        senderId
        receiverId
        petId
        message
      }
    }
  `

  const MESSAGE_SUBSCRIPTION = `
    subscription Subscription($receiverId: String!) {
      messageSent(receiverId: $receiverId) {
        _id
        senderId
        receiverId
        petId
        message
      }
    }
  `

  useEffect(() => {
    const fetchMessages = async () => {
      const res = await fetch("http://localhost:4000/graphql", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: token ? `Bearer ${token}` : "" },
        body: JSON.stringify({ query: GET_MESSAGES, variables: { receiverId : id} })
      })
      const data = await res.json()

      const msgs = data.data.getMessages || []
      setMessages(msgs)
      localStorage.setItem(`messages_${id}`, JSON.stringify(msgs))
    }
    const cached = localStorage.getItem(`messages_${id}`);
    if (cached) setMessages(JSON.parse(cached))
    fetchMessages()
  }, [id, token])

const wsClient = createClient({ url: 'ws://localhost:4000/graphql', connectionParams: { authorization: `Bearer ${token}` } });

useEffect(() => {
  const dispose = wsClient.subscribe(
    { query: MESSAGE_SUBSCRIPTION, variables: { receiverId: id } },
    {
      next: (res) => {
        const newMsg = res.data?.messageSent;
        if (newMsg) {
          setMessages(prev => {
            const updated = [newMsg, ...prev]
            localStorage.setItem(`messages_${id}`, JSON.stringify(updated))
            return updated
          }); 
          setNotification(newMsg.message); 
        }
      },
      error: (err) => console.error(err),
    }
  );

  return () => dispose();
}, [id, token]);

  return (
    <>
      <Box display="flex" flexDirection="column" justifyContent="center" alignItems="center">
        <Typography variant="h4" display="flex" justifyContent="center">Messages Received</Typography>
        {messages.map((message) => (
          <Card key={message._id} sx={{ mt: 2, width: 400 }}>
            <CardContent>
              <TextField
                label="Message"
                multiline
                fullWidth
                rows={5}
                value={message.message}
                InputProps={{ readOnly: true }}
              />
            </CardContent>
          </Card>
        ))}
      </Box>

      <Snackbar
        open={!!notification}
        autoHideDuration={4000}
        onClose={() => setNotification(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert severity="info" onClose={() => setNotification(null)}>
          New message received: {notification}
        </Alert>
      </Snackbar>
    </>
  )
}

export default MessagesReceived
