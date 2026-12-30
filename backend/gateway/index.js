import express from "express"
import dotenv from "dotenv"
dotenv.config()
import cors from "cors"
import proxy from "express-http-proxy"
import morgan from "morgan"
const port = process.env.PORT || 8000

const app = express()
app.use(cors({
    origin:process.env.FRONTEND_URL,
    credentials: true
}))

app.use(morgan("dev"))

app.use("/api/auth",proxy(process.env.AUTH_SERVICE))
app.get("/",(req,res)=>{
    res.json({"message": "hello from gateway"})
})

app.listen(port,()=> {
    console.log(`gateway started at ${port}`)
})