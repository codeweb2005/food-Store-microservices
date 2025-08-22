import express from "express"
import cors from 'cors'
import { connectDB } from "./config/db.js"
import userRouter from "./routes/userRoute.js"
import 'dotenv/config'

// app config
const app = express()
const port = process.env.AUTH_SERVICE_PORT || 4001;

// middlewares
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ limit: '10mb', extended: true }))
app.use(cors())

// db connection
connectDB()

// api endpoints
app.use("/api/user", userRouter)


app.get("/health", (req, res) => {
  res.status(200).send("Auth Service is healthy");
});

app.listen(port, () => console.log(`Auth Service started on http://localhost:${port}`))