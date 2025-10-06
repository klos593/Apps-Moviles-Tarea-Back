import {Request, Response, Router} from "express"
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

const getProduct = async(req: Request, res: Response) => {
  const result = await prisma.product.findMany();
  res.json(result);
}

export default getProduct;