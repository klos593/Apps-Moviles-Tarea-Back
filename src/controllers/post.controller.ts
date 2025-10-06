import {Request, Response, Router} from "express"
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

const createProduct = async(req: Request, res: Response) => {
  const { title, image, price, description } = req.body

  const created = await prisma.product.create({
      data: { title, image, price, description },
    });
}
export default createProduct;