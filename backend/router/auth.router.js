import express from 'express'
import { LinkedInCallback, LinkedInLogin, loggedIn, loginUser, registerUser } from '../controller/auth.controller.js'
import { isAuthenticated } from '../middleware/auth.middleware.js'
import { upload } from '../middleware/multer.config.js'

const userRouter = express.Router()

userRouter.post('/register-user',upload.single("profileImage"),registerUser)
userRouter.post('/login-user',loginUser)
userRouter.get('/is-login',isAuthenticated,loggedIn)
userRouter.get('/linkedin-login',LinkedInLogin)
userRouter.get('/linkedin/callback',LinkedInCallback)

export default userRouter;