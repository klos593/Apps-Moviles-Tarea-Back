import { PrismaClient } from "@prisma/client";
import { Request, Response } from "express";

const prisma = new PrismaClient();

export const getProducts = async (req: Request, res: Response) => {
  try {
      const products = await prisma.product.findMany();
      res.json(products);
  } catch (error) {
      res.status(500).json({error: "Error recuperando productos" })
  }
}