import type { IncomingMessage, ServerResponse } from "http";
import { insertProduct, readProduct } from "../service/product.service";
import type { Iproduct } from "../types/product.type";
import { parseBody } from "../utility/parseBody";
import { parse } from "path";
import { sendResponse } from "../utility/sendResponse";


export const productController = async(req : IncomingMessage, res  : ServerResponse) =>{
    // console.log("request" , req)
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
 try {
  const products =  readProduct();
 return sendResponse(res,200,true,"products retrived succesfully",products)

 } catch (error) {
  return sendResponse(res,500,false,"Something went wrong ",error)

 }
   
   }
   else if(method === "GET" && id !== null){ // get single  product 
  
    //  console.log("body",body)
    try {
      const products =  readProduct();

     const product = products.find((p : Iproduct) => p.id === id )
     if(!product){
   return sendResponse(res,404,false,"products not  found ",null)
    }

    sendResponse(res,200,true,"products retrived succesfully",products)
      
    } catch (error) {
        return sendResponse(res,500,false,"Something went wrong ",error)

    }
    //  console.log(product)
    
   }
else if(method === "POST" && url === "/products"){
try {

  // created product by post method 
      const products =  readProduct();

     const body =await parseBody(req);
    //  console.log("body",body)
    const newProduct ={
      id : Date.now(),
      ...JSON.parse(body),

    };
// console.log(newProduct)
products.push(newProduct);
// console.log(products)

insertProduct(products);

   return sendResponse(res,200,true,"products retrived succesfully",products)

  
} catch (error) {
        return sendResponse(res,500,false,"Something went wrong ",error)

  
}
}else if (method ==="PUT" && id !==null){

  //Client যখন PUT request পাঠায়, তখন নতুন data সাধারণত request-এর body-এর মধ্যে থাকে। 

  try {
    const body = await parseBody(req);

  const prodcuts = readProduct();

  const index = prodcuts.findIndex((p:Iproduct) => p.id === id );

  // console.log(index);
if(index<0){
   res.writeHead(404,{"content-type":"application/json"});
     res.end(JSON.stringify({message : "product not found", 
      data:null
    
    }))
}

// console.log()
prodcuts[index] = {id : prodcuts[index].id ,...body};
insertProduct(prodcuts);
 return sendResponse(res,200,true,"products retrived succesfully",prodcuts[index])

    
  } catch (error) {
            return sendResponse(res,500,false,"Something went wrong ",error)

  }

    



}
else if (method === "DELETE" && id !==null){
  
  try {
    const body = parseBody(req);

  const prodcuts = readProduct();
  

  const index =  prodcuts.findIndex((p:Iproduct)=> p.id === id)
if(index<0){
  return sendResponse(res,404,false,"products  not found ",null)

  }
    prodcuts.splice(index,1) // for delete a  a index  (product index, how many product)
    console.log(prodcuts);
    insertProduct(prodcuts)

return sendResponse(res,200,true,"products retrived succesfully",prodcuts)

   
    
  } catch (error) {
            return sendResponse(res,500,false,"Something went wrong ",error)

  }




}
}