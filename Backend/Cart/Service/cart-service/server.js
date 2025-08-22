import express from "express"
import cors from 'cors'
import { connectDB } from "./config/db.js"
import cartRouter from "./routes/cartRoute.js"
import 'dotenv/config'

// app config
const app = express()
const port = process.env.CART_SERVICE_PORT || 4004;

// middlewares
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ limit: '10mb', extended: true }))
app.use(cors())

// db connection
connectDB()

// api endpoints
app.use("/api/cart", cartRouter)

app.get("/health", (req, res) => {
  res.status(200).send("Cart Service is healthy");
});

app.listen(port, () => console.log(`Cart Service started on http://localhost:${port}`))