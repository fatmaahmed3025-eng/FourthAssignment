import express from 'express';
import userRouter from './module/user/user.controller.js';
export const myFunction = () => {
    const app = express();
    app.use(express.json());
    app.use(userRouter);
    app.listen(3000, () => {
        console.log("Server is runnig on port 3000");
    })   
}