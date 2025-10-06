import { Prisma, PrismaClient } from '@prisma/client'
import express from 'express'
import {productRouter} from "./routes/product.route"

const prisma = new PrismaClient()

const app = express()

app.use("/", productRouter)

app.listen(3000, () =>
  console.log("Listening on port 3000"),
)
