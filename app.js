import express from "express";
import http from "http";
import {engine } from "express-handlebars"
import { Server } from "socket.io";
import viewsRouter from "./src/routes/views.router.js";


const app = express();
const server = http.createServer(app);

//input-output
const io = new Server(server);

app.use(express.static("public"))

//handlebars
app.engine("handlebars", engine());
app.set("view engine", "handlebars");
app.set("views", "./src/views")

//persistencia en memoria de los mensajes de chat

const mensajes = [
    {
        user: "Admin",
        message: "Bienvenidos al sistema de chat"
    }
]

//webSockets desde el servidor
io.on("connection", (socket)=>{
    //emitimos historial de mensajes al cliente
    socket.emit("mHistory",mensajes)

    console.log(`Nuevo Cliente conectado! ${socket.id}`)
    //on es para escuchar un evento, emit para crearlo
    socket.on("new message",(data)=>{
        mensajes.push(data)
        console.log(mensajes)
        //retransmitimos el nuevo mensaje a todos los clientes
     io.emit("broadcast new message", data)
    })

    
    
});


//endpoints
app.use("/", viewsRouter)

server.listen(8080, ()=>{
    console.log("Server Iniciado correctamente")
})