import { createServer, IncomingMessage, Server } from "http";
import { json } from "stream/consumers";
import { routeHandler } from "./routes/route";
import config from "./Config/Config";




const server : Server = createServer((req :IncomingMessage,res)=>{
    // console.log(req.url) //'/','/user','/products'
    //  console.log(req.method) // "Get","post","Delet"

routeHandler(req,res)})


server.listen(config.port, () => { 
console.log(`the server is running on port ${config.port}`)
})