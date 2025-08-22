import express from "express"
import cors from 'cors'
import { connectDB } from "./config/db.js"
import foodRouter from "./routes/foodRoute.js"
import 'dotenv/config'

// app config
const app = express()
const port = process.env.FOOD_SERVICE_PORT || 4002;

// middlewares
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ limit: '10mb', extended: true }))
app.use(cors())

// db connection
connectDB()

// api endpoints
app.use("/api/food", foodRouter)

app.get("/health", (req, res) => {
  res.status(200).send("Food Service is healthy");
});

app.listen(port, () => console.log(`Food Service started on http://localhost:${port}`))