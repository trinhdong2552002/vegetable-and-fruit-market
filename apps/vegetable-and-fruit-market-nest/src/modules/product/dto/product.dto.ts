import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsBoolean,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';

export class ProductDto {
  @ApiProperty({ example: 'Organic Hass Avocados' })
  @IsNotEmpty()
  @IsString()
  name: string;

  @ApiProperty({ example: 4.5 })
  @IsNumber()
  price: number;

  @ApiProperty({ example: 140 })
  @IsNumber()
  stock: number;

  @ApiProperty({ example: 'kg' })
  @IsString()
  unit: string;

  @ApiPropertyOptional({ example: 1 })
  @IsOptional()
  @IsNumber()
  weight?: number;

  @ApiPropertyOptional({ example: 5 })
  @IsOptional()
  @IsNumber()
  rating?: number;

  @ApiPropertyOptional({ example: 'https://example.com/images/avocado.jpg' })
  @IsOptional()
  @IsString()
  imageUrl?: string;

  @ApiPropertyOptional({ example: true })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;

  @ApiProperty({ example: '00000000-0000-0000-0000-000000000000' })
  @IsString()
  categoryId: string;
}
