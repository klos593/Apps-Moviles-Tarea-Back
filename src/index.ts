import { Prisma, PrismaClient } from '@prisma/client'
import express from 'express'
import {productRouter} from "./routes/product.route"

const PORT = 3000;

const prisma = new PrismaClient()

const app = express()
app.use(express.json())

app.use("/", productRouter)

app.listen(PORT, () =>
  console.log("Listening on port 3000"),
)
