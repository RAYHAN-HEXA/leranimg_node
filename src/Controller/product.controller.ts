import type { IncomingMessage, ServerResponse } from "http";
import { readProduct } from "../service/product.service";
import type { Iproduct } from "../types/product.type";
import { parseBody } from "../utility/parseBody";


export const productController = async(req : IncomingMessage, res  : ServerResponse) =>{
    console.log("request" , req)
    const url = req.url
    const method = req.method;
    //products  => products/1 => ['','prodcuts','1']
    const urlParts = url?.split('/');
    // console.log(urlParts)

    const  id = 
    urlParts && urlParts[1] === 'products' ? Number(urlParts[2]) : null ;

    console.log("this is actila id ", id)

   if("/products" === url &&  method === "GET"){
// const prodcuts = [
//     {
//         id : 1,
//         name : 'rayhan'

//     }

// ];
 const products =  readProduct();

     res.writeHead(200,{"content-type":"application/json"});
     res.end(JSON.stringify({message : "products retrived succesfully", data:{products}}))
   }
   else if(method === "GET" && id !== null){ // get single  product 
     const body =await parseBody(req);
     console.log("body",body)
    const products =  readProduct();
     const product = products.find((p : Iproduct) => p.id === id )
     console.log(product)
     res.writeHead(200,{"content-type":"application/json"});
     res.end(JSON.stringify({message : "product retrived succesfully", data:{product}}))
   }
else if(method === "POST" && url === "/products"){
     const body =await parseBody(req);
     console.log("body",body)
  res.writeHead(200,{"content-type":"application/json"});
     res.end(JSON.stringify({message : "product retrived succesfully", 
      // data:{product}
    
    }))
}


   }


