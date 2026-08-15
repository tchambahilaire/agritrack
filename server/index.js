const express = require('express')
const app = express()
const http = require('http')
const server = http.createServer(app)
const io = require('socket.io')(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
})

io.on('connection', (socket) => {
  console.log('Un utilisateur est connecté')

  socket.on('join_room', (room) => {
    socket.join(room)
  })

  socket.on('send_message', (data) => {
    io.to(data.room).emit('receive_message', data)
  })

  socket.on('disconnect', () => {
    console.log('Un utilisateur s\'est déconnecté')
  })
})

server.listen(3001, () => {
  console.log('Serveur WebSocket en écoute sur le port 3001')
})
