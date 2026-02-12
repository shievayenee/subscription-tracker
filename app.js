import express from 'express';
import { port } from './config/env.js';
import userRouter from './routes/user.routes.js';
import subscriptionRouter from './routes/subscription.routes.js';
import authRouter from './routes/auth.routes.js';

const app = express();
app.use('/api/v1/auth',authRouter);
app.get('/',(req,res) =>{
    res.send('welcome to the sub tracker');
});
app.listen(5500,()=>{
    console.log('port running ${PORT}');
}); 

export default app;