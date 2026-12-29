import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CategoryDto {
  @ApiProperty({ example: 'Tropical Fruits', description: 'Category name' })
  @IsNotEmpty({ message: 'Name cannot be empty.' })
  @IsString({ message: 'Name must be a string' })
  name: string;

  @ApiPropertyOptional({
    example: 'Fresh mangoes, dragon fruit, pineapples, and papayas.',
    description: 'Category description',
  })
  @IsOptional()
  @IsString({ message: 'Description must be a string' })
  description?: string;

  @ApiPropertyOptional({
    example: 'https://example.com/images/tropical-fruits.jpg',
    description: 'Category image URL',
  })
  @IsOptional()
  @IsString({ message: 'ImageUrl must be a string' })
  imageUrl?: string;
}
