import { createServer, IncomingMessage, Server } from "http";
import { json } from "stream/consumers";


const server : Server = createServer((req :IncomingMessage,res)=>{
    // console.log(req.url) //'/','/user','/products'
    //  console.log(req.method) // "Get","post","Delet"

    const url = req.url
    const method = req.method;
    if("/"=== url &&  method === "GET"){
        // console.log("This is root  Route")
        res.writeHead(200,{"content-type":"application/json"});
        res.end(JSON.stringify({message : "this is root route"}))
    }
    else if(url?.startsWith("/products")){
        res.writeHead(200,{"content-type":"application/json"});
        res.end(JSON.stringify({message : "this is prodcuts routes"}))

    }
    else{
         res.writeHead(404,{"content-type":"text/plain"});
        res.end("route not found ")
    }
})


server.listen( 5000,() => { 
    console.log("server is running on port 5000")
})