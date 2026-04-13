import { dbConnection, syncModels } from "./db/connections.js"
import userRouter from './modules/user/user.controller.js'
import authRouter from "./modules/auth/auth.controller.js"
import blogRouter from './modules/blog/blog.controller.js'
import { User
 } from "./db/models/user.model.js"

 import { Blog } from "./db/models/blog.model.js"
export const bootStrap = async (app, express)=>{
    app.use(express.json());
    dbConnection();
    syncModels();


    app.use('/auth', authRouter)
    app.use('/user', userRouter)
    app.use('/blog',  blogRouter)

}