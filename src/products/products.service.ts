import { Injectable } from '@nestjs/common';
import { IDTO } from 'src/Models/DTO';
import { IRepository } from 'src/Models/IRepository';
import { Product } from 'src/Models/Product';

const products: Product[] = [
    {
        productId: '1',
        productName: 'Banana',
        productPrice: 234
    },
    {
        productId: '2',
        productName: 'Orange',
        productPrice: 2345
    }]

@Injectable()
export class ProductsService implements IRepository<Product> {
    findAll(): Array<Product> {
        return products
    }
    findOne: (id: string) => Product;

    saveOne: (dto: IDTO) => Product | string;

    deleteOne: (id: string) => string;

    updateOne: (id: string, dto: IDTO) => string | Product;
}
