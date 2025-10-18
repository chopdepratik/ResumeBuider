import express from "express"
import { isAuthenticated } from "../middleware/auth.middleware.js"
import { createResume, deleteResume, deleteSection, getResume, updateResume} from "../controller/resume.controller.js";

const resumeRouter = express.Router()

resumeRouter.post('/create-resume',isAuthenticated, createResume)
resumeRouter.get('/get-resume',isAuthenticated, getResume)
resumeRouter.patch("/update-resume/:section", isAuthenticated, updateResume);
resumeRouter.patch('/update-resume/:section/:index',isAuthenticated, updateResume)
resumeRouter.delete('/delete-resume',isAuthenticated, deleteResume)
resumeRouter.delete('/delete-section/:section',isAuthenticated,deleteSection)


export default resumeRouter;