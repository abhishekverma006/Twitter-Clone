import { app } from './app.js';
import connectDB from './db/db.js';
import dotenv from 'dotenv';

dotenv.config({
    path: './.env'
})


connectDB()
.then(()=>{
    app.listen(process.env.PORT , ()=>{
        console.log(`Server listen at port : ${process.env.PORT}`)
    })
})
.catch((error)=>{
    console.log("MongoDB db Connection failed !!", err);
})