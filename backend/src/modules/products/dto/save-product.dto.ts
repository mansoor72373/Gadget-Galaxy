import { IsArray, IsBoolean, IsInt, IsNumber, IsOptional, IsString, MaxLength, Min, MinLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
export class SaveProductDto {
  @ApiProperty({ example: 'Galaxy S24', minLength: 2, maxLength: 180 }) @IsString() @MinLength(2) @MaxLength(180) name!: string;
  @ApiProperty({ maxLength: 5000 }) @IsString() @MaxLength(5000) description!: string;
  @ApiProperty({ minimum: 0, example: 799.99 }) @IsNumber({ maxDecimalPlaces: 2 }) @Min(0) price!: number;
  @ApiProperty({ minimum: 0, example: 20 }) @IsInt() @Min(0) stockQuantity!: number;
  @ApiProperty({ maxLength: 500 }) @IsString() @MaxLength(500) image!: string;
  @ApiPropertyOptional({ type: [String], description: 'Additional image URLs or supported data URLs' }) @IsOptional() @IsArray() @IsString({ each: true }) images?: string[];
  @ApiProperty({ example: 'Samsung', maxLength: 80 }) @IsString() @MinLength(1) @MaxLength(80) brand!: string;
  @ApiPropertyOptional() @IsOptional() @IsBoolean() featured?: boolean;
  @ApiPropertyOptional({ minimum: 1, nullable: true }) @IsOptional() @IsInt() @Min(1) categoryId?: number | null;
}
