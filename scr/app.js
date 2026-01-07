import express from "express";
import {config} from "dotenv";
import userRouter from "./routers/users.js";
config()

const app = express()
app.use(express.json())

app.use(userRouter)

app.listen(process.env.PORT, ()=> console.log(`Server is running... `))
