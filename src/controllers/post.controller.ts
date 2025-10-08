import { PrismaClient } from "@prisma/client";
import { Request, Response } from "express";

const prisma = new PrismaClient();

export const createProduct = async (req: Request, res: Response) => {
  const { title, image, price, description } = req.body ?? {};
    
  try {
    const created = await prisma.product.create({
    data: { title, image, price, description },
  })
    res.status(201).json(created);
  } catch (error) {
    res.status(500).json({ error: "Errror creando producto" })
  }
}