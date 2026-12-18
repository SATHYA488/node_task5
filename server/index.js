import express from "express"
import nodemon from "nodemon"
import cors from "cors"
import dotenv from "dotenv"
import approutes from "./routes/approutes.js"

dotenv.config()

const app = express()
app.use(cors())
app.use(express.json())

app.use("/api/students",approutes)


const port = process.env.port || 3000

app.listen(port,()=>{
    console.log(`server running on http://localhost:${port}`);
    
})

// http://localhost:5000/api/students