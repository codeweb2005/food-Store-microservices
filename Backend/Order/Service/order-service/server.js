import express from "express"
import cors from 'cors'
import { connectDB } from "./config/db.js"
import orderRouter from "./routes/orderRoute.js"
import 'dotenv/config'

// app config
const app = express()
const port = process.env.ORDER_SERVICE_PORT || 4003;

// middlewares
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ limit: '10mb', extended: true }))
app.use(cors())

// db connection
connectDB()

// api endpoints
app.use("/api/order", orderRouter)

app.get("/health", (req, res) => {
  res.status(200).send("Order Service is healthy");
});

app.listen(port, () => console.log(`Order Service started on http://localhost:${port}`))