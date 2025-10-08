import {Router} from "express"
import {getProducts} from "../controllers/get.controller"
import {createProduct} from "../controllers/post.controller"

export const productRouter = Router()

productRouter.get(`/products`, getProducts)
productRouter.post('/products' , createProduct)

