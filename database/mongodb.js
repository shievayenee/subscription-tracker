import moongose from "mongoose";
import { DB_URI,NODE_ENV } from "../config/env.js";
if(!DB_URI){
    throw new Error("please define the mongodb variable");
}
const connectToDatabase=async()=>{
    try{
        await moongose.connect(DB_URI);
        console.log(`coonected to database in${NODE_ENV} mode`);
    }
    catch(error){
        console.error('error connecting to db',error)
        process.exit(1);
    }

}
export default connectToDatabase;