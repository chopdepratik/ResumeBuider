import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import userRouter from "./router/auth.router.js";
import resumeRouter from "./router/resume.router.js";

dotenv.config();

const app = express();
app.use(express.json());

app.use('/api/v1/user',userRouter)
app.use('/api/v2/resume',resumeRouter)

const PORT = process.env.PORT || 5000;
const mongoUrl = process.env.MONGOURL;



 
mongoose
  .connect(mongoUrl)
  .then(() => {
    console.log("✅ Connected to Database Successfully");
    app.listen(PORT, () => {
      console.log(`Server running successfully on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error(" Database connection failed:", error.message);
  });
