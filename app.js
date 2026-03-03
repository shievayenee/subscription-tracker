import express from 'express';
import { DB_URI, PORT } from './config/env.js';
import userRouter from './routes/user.routes.js';
import subscriptionRouter from './routes/subscription.routes.js';
import authRouter from './routes/auth.routes.js';
import connectToDatabase from './database/mongodb.js';
import errorMiddleware from './middleware/error.middleware.js';
import cookieParser from 'cookie-parser';
const app = express();
app.use('/api/v1/auth',authRouter);
app.use('/api/v1/users', userRouter);
app.use('/api/v1/subscriptions',subscriptionRouter);
app.use(errorMiddleware);
app.use(express.json());
app.use(express.urlencoded({false}));
app.use(cookieParser());

app.get('/',(req,res) =>{
    res.send('welcome to the sub tracker');
});
app.listen(PORT,async()=>{
    console.log(`port running :${PORT}`);
    await connectToDatabase();
}); 



export default app;