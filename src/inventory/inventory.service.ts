import { Injectable } from '@nestjs/common';
import { ProductsService } from '../product/products.service';

@Injectable()
export class InventoryService {
  constructor(
    private readonly productService: ProductsService,
  ) { }

  async addStock(productId: string, qty: number) {
    return this.productService.updateQty(productId, qty);
  }

  async removeStock(productId: string, qty: number) {
    return this.productService.updateQty(productId, -qty);
  }
}
