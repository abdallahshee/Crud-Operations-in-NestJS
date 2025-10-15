import { Controller, Get } from "@nestjs/common";
import { ProductsService } from "./products.service";
import { Product } from "src/Models/Product";

@Controller('products')
export class ProductsController {

    constructor(private productService: ProductsService) { }
    @Get()
    getAllProducts(): Product[] {
        return this.productService.findAll()
    }
}