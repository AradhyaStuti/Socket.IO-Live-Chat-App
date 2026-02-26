import express from "express"
import http from 'http'
import {Server} from "socket.io"


const app = express()
const httpServer = http.createServer(app)
const io = new Server(httpServer)

app.set("view engine", "ejs")

app.get("/",(req,res)=>{
    res.render("index")
})

io.on("connection",(socket)=>{
    console.log("User connected: ",socket.id)

    socket.on("chatMessage",(msg)=>{
        io.emit("chatMessage",msg);
    })

    socket.on("disconnect", ()=>{
        console.log("user disconnected")
    })
})

httpServer.listen(3000,()=>{
    console.log(`Server running on PORT 3000`)
})