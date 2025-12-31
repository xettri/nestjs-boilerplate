import { Controller, Post, Body } from '@nestjs/common';
import { InventoryService } from './inventory.service';

@Controller('inventory')
export class InventoryController {
  constructor(private service: InventoryService) { }

  @Post('add')
  addStock(@Body() body: { productId: string; qty: number }) {
    return this.service.addStock(body.productId, body.qty);
  }

  @Post('remove')
  removeStock(@Body() body: { productId: string; qty: number }) {
    return this.service.removeStock(body.productId, body.qty);
  }
}
