import { Module } from '@nestjs/common';
import { InventoryService } from './inventory.service';
import { InventoryController } from './inventory.controller';
import { ProductsModule } from '../product/products.module';

@Module({
  imports: [ProductsModule],
  providers: [InventoryService],
  controllers: [InventoryController],
})
export class InventoryModule { }
