import express from "express";
import http from "http";
import path from "path";
import { Server } from "socket.io";

const app = express();
const server = http.createServer(app);

// io will handle all the socket requests 
const io = new Server(server , {
    cors: {
        origin: "http://127.0.0.1:5500",
        methods: ["GET", "POST"]
      }
}
)

const dir = import.meta.dirname
// console.log(dir)
// console.log(process.cwd())



// app will handle all the http requests
app.get("/" , (req , res) => {
    res.sendFile(path.resolve(dir , "public" , "index.html"));
})

io.on("connection" , (socket) => {
    console.log("new user connected" , socket.id)
    socket.on("message" , (message) => {
        console.log(message)
        io.emit("message" , message)
    })
})


server.listen(3000 , () => console.log("server Started at port 3000"));