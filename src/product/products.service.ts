// products.service.ts
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Product } from './schema';

@Injectable()
export class ProductsService {
  constructor(
    @InjectModel(Product.name)
    private productModel: Model<Product>,
  ) { }

  create(data: Partial<Product>) {
    return this.productModel.create(data);
  }

  findAll() {
    return this.productModel.find().exec();
  }

  updateQty(id: string, qty: number) {
    return this.productModel.findByIdAndUpdate(
      id,
      { quantity: qty },
      { new: true },
    );
  }
}
