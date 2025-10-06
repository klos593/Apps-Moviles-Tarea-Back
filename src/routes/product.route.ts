import {Router} from "express"
import getProduct from "../controllers/get.controller"
import createProduct from "../controllers/post.controller"

export const productRouter = Router()

productRouter.get(`/products`, getProduct)
productRouter.post('/products' , createProduct)

