import { createServer, IncomingMessage, Server } from "http";
import { json } from "stream/consumers";
import { routeHandler } from "./routes/route";




const server : Server = createServer((req :IncomingMessage,res)=>{
    // console.log(req.url) //'/','/user','/products'
    //  console.log(req.method) // "Get","post","Delet"

routeHandler(req,res)})


server.listen( 5000,() => { 
    console.log("server is running on port 5000")
})