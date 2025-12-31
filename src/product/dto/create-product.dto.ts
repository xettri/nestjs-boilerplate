import {
  IsString,
  IsNumber,
  Min,
  MaxLength,
  IsOptional,
  IsNotEmpty,
} from 'class-validator';

export class CreateProductDto {
  @IsString({ message: 'Product name must be a string' })
  @IsNotEmpty({ message: 'Product name is required' })
  @MaxLength(100, {
    message: 'Product name cannot exceed 100 characters',
  })
  name: string;

  @IsString({ message: 'SKU must be a string' })
  @IsNotEmpty({ message: 'SKU is required' })
  sku: string;

  @IsNumber({}, { message: 'Quantity must be a number' })
  @Min(0, { message: 'Quantity cannot be negative' })
  quantity: number;

  @IsOptional()
  @IsString({ message: 'Outlet ID must be a string' })
  outletId?: string;
}
