import { symlink } from "node:fs";
import type { ServerResponse } from "node:http";


export const sendResponse = (res: ServerResponse ,
    StatusCode : number,
    success : boolean,message : string, data? : any
 )=>{

    const Response = {
        success,
        message,
        data
    }
res.writeHead(200,{"content-type":"application/json"});
     res.end(JSON.stringify(Response))
}