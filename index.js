const express= require("express");
const app= express();
const PORT= 4000;
const http= require("http");
const {Server}=require("socket.io");
const server = http.createServer(app);
const io = new Server(server);
app.use(express.static("public"));

io.on("connection",(socket)=>{
    console.log("A user connected: ",socket.id);
    socket.on("chatMessage",(message)=>{
        console.log("User message",message);
        io.emit("chatMessage",message)
    });
    socket.on("disconnect",()=>{
        console.log("A user disconnect chat: ",socket.id);
    });
});

module.exports=server;

// server.listen(PORT,()=>{
//     console.log(`Server is running
//         with: http://localhost:${PORT}`);
// })

