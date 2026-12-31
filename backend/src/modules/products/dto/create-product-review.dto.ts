import { IsInt, IsOptional, IsString, Max, MaxLength, Min, MinLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
export class CreateProductReviewDto {
  @ApiProperty({ minimum: 1, example: 42, description: 'Must be a delivered order that contains this product' }) @IsInt() @Min(1) orderId!: number;
  @ApiProperty({ minimum: 1, maximum: 5, example: 5 }) @IsInt() @Min(1) @Max(5) rating!: number;
  @ApiPropertyOptional({ minLength: 2, maxLength: 120 }) @IsOptional() @IsString() @MinLength(2) @MaxLength(120) title?: string;
  @ApiPropertyOptional({ minLength: 5, maxLength: 3000 }) @IsOptional() @IsString() @MinLength(5) @MaxLength(3000) body?: string;
}
