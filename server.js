const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const port = process.env.PORT || 3000

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static("public"));

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  socket.on("joinRoom", (room) => {
    socket.join(room);
    socket.to(room).emit("message", `🔔 ${socket.id} joined room ${room}`);
  });

  socket.on("chatMessage", ({ room, msg, user }) => {
    io.to(room).emit("message", `${user || socket.id}: ${msg}`);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

server.listen(port, () => {
  console.log("Server running on http://localhost:5000");
});