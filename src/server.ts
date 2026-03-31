import { AppDataSource } from "./config/data-source";
import app from "./app";


AppDataSource.initialize().then(()=>{
         app.listen(5000, () => { 
                  console.log("Server is running on port 5000")
         })
})