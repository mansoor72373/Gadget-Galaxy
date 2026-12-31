import { Body, Controller, Delete, Get, Module, Param, ParseIntPipe, Post, Put, Query, Req } from '@nestjs/common';
import { ProductsService } from './products.service';
import { ListProductsQueryDto } from './dto/list-products-query.dto';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductEntity } from './entities/product.entity';
import { SaveProductDto } from './dto/save-product.dto';
import { Public, Roles } from '../shared/auth';
import type { RequestUser } from '../shared/auth';
import { ProductReviewEntity } from './entities/product-review.entity';
import { CreateProductReviewDto } from './dto/create-product-review.dto';
import { ApiBearerAuth, ApiCookieAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
interface AuthRequest { user: RequestUser }

@Controller('products')
@ApiTags('Products')
class ProductsController {
  @Public() @Get() @ApiOperation({ summary: 'List and filter the public product catalog' })
  getProducts(@Query() query: ListProductsQueryDto) {
    return this.productsService.list(query);
  }

  @Public() @Get(':id') @ApiOperation({ summary: 'Get one product and its current rating summary' })
  getProductById(@Param('id', ParseIntPipe) id: number) {
    return this.productsService.findById(id);
  }

  @Public() @Get(':id/reviews') @ApiOperation({ summary: 'List customer reviews for a product' })
  getProductReviews(@Param('id', ParseIntPipe) id: number) { return this.productsService.listReviews(id); }

  @Roles('customer') @Post(':id/reviews') @ApiCookieAuth('cookie-session') @ApiBearerAuth('bearer-session') @ApiOperation({ summary: 'Create or update a review after a delivered order' })
  createProductReview(@Param('id', ParseIntPipe) id: number, @Req() request: AuthRequest, @Body() input: CreateProductReviewDto) { return this.productsService.createReview(id, request.user, input); }

  @Roles('admin', 'manager')
  @Post() @ApiCookieAuth('cookie-session') @ApiBearerAuth('bearer-session') @ApiOperation({ summary: 'Create a product (admin or manager)' })
  create(@Body() input: SaveProductDto) { return this.productsService.create(input); }

  @Roles('admin', 'manager')
  @Put(':id') @ApiCookieAuth('cookie-session') @ApiBearerAuth('bearer-session') @ApiOperation({ summary: 'Update a product (admin or manager)' })
  update(@Param('id', ParseIntPipe) id: number, @Body() input: SaveProductDto) { return this.productsService.update(id, input); }

  @Roles('admin', 'manager')
  @Delete(':id') @ApiCookieAuth('cookie-session') @ApiBearerAuth('bearer-session') @ApiOperation({ summary: 'Delete a product (admin or manager)' })
  remove(@Param('id', ParseIntPipe) id: number) { return this.productsService.remove(id); }

  constructor(private readonly productsService: ProductsService) {}
}

@Module({ imports: [TypeOrmModule.forFeature([ProductEntity, ProductReviewEntity])], controllers: [ProductsController], providers: [ProductsService] })
export class ProductsModule {}
