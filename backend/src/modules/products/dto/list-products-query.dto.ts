import { Transform, Type } from 'class-transformer';
import { IsBoolean, IsIn, IsNumber, IsOptional, IsString, Max, Min } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class ListProductsQueryDto {
  @ApiPropertyOptional({ example: 'phone', description: 'Search product names and descriptions' }) @IsOptional() @IsString() search?: string;

  @ApiPropertyOptional({ type: [String], example: ['Apple', 'Samsung'] })
  @IsOptional()
  @Transform(({ value }) => value === undefined ? undefined : Array.isArray(value) ? value : [value])
  @IsString({ each: true })
  brand?: string[];

  @ApiPropertyOptional({ minimum: 0 }) @IsOptional() @Type(() => Number) @IsNumber() @Min(0) minPrice?: number;
  @ApiPropertyOptional({ minimum: 0 }) @IsOptional() @Type(() => Number) @IsNumber() @Min(0) maxPrice?: number;
  @ApiPropertyOptional({ minimum: 0, maximum: 5 }) @IsOptional() @Type(() => Number) @IsNumber() @Min(0) @Max(5) minRating?: number;
  @ApiPropertyOptional() @IsOptional() @Transform(({ value }) => value === 'true' ? true : value === 'false' ? false : value) @IsBoolean() inStock?: boolean;
  @ApiPropertyOptional({ enum: ['price-asc', 'price-desc', 'rating-desc'] }) @IsOptional() @IsIn(['price-asc', 'price-desc', 'rating-desc']) sort?: 'price-asc' | 'price-desc' | 'rating-desc';
}
