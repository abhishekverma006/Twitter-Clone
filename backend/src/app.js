import express from 'express';
import cookieParser from 'cookie-parser'
import cors from 'cors';


const app = express();

// middlewares

app.use(express.json({limit:"16kb"}))
app.use(express.urlencoded({extended:true,limit:"16kb"}))
app.use(express.static("public"))
app.use(cookieParser())

const corsOptions = {
    origin : "http://localhost:5173",
    credentials : true
}

app.use(cors(corsOptions));

// routes import
import userRouter from './routes/user.routes.js';
import tweetRouter from './routes/tweet.routes.js';

// routes declaration
app.use("/api/v1/users" , userRouter)
app.use('/api/v1/tweet', tweetRouter)

export {app} ;