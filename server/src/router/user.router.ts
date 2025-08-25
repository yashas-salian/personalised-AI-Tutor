import { Hono } from "hono";
import { userController } from "../controller/user.controller";

export const userRouter = new Hono()

userRouter.post('/register' , userController.register)
userRouter.post('/login' , userController.login)
// userRouter.get('/getUser' , userController.getUserById)