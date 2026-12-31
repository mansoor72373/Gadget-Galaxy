import { Body, Controller, Get, Module, Param, ParseIntPipe, Post, Delete } from '@nestjs/common';
import { IsString, MaxLength, MinLength } from 'class-validator';
import { InjectRepository, TypeOrmModule } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Public, Roles } from '../shared/auth';
import { CategoryEntity } from './category.entity';
import { ApiBearerAuth, ApiCookieAuth, ApiOperation, ApiProperty, ApiTags } from '@nestjs/swagger';
class CategoryDto { @ApiProperty({ example: 'Smartphones', minLength: 2, maxLength: 100 }) @IsString() @MinLength(2) @MaxLength(100) name!: string; @ApiProperty({ maxLength: 500, required: false }) @IsString() @MaxLength(500) description = ''; }
@Controller('categories')
@ApiTags('Categories and brands')
class CategoriesController {
  constructor(@InjectRepository(CategoryEntity) private readonly categories: Repository<CategoryEntity>) {}
  @Public() @Get() @ApiOperation({ summary: 'List catalog brands and categories' }) list() { return this.categories.find({ order: { name: 'ASC' } }); }
  @Roles('admin', 'manager') @Post() @ApiCookieAuth('cookie-session') @ApiBearerAuth('bearer-session') @ApiOperation({ summary: 'Create a catalog brand/category (staff only)' }) async create(@Body() input: CategoryDto) {
    const name = input.name.trim();
    const slug = name.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    return this.categories.save(this.categories.create({ name, slug, description: input.description.trim() }));
  }
  @Roles('admin', 'manager') @Delete(':id') @ApiCookieAuth('cookie-session') @ApiBearerAuth('bearer-session') @ApiOperation({ summary: 'Remove a catalog brand/category (staff only)' }) async remove(@Param('id', ParseIntPipe) id: number) {
    await this.categories.delete(id); return { deleted: true };
  }
}
@Module({ imports: [TypeOrmModule.forFeature([CategoryEntity])], controllers: [CategoriesController] })
export class CategoriesModule {}
