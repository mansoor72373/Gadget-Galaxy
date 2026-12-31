import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, SelectQueryBuilder } from 'typeorm';
import { ListProductsQueryDto } from './dto/list-products-query.dto';
import { ProductEntity } from './entities/product.entity';
import { SaveProductDto } from './dto/save-product.dto';
import { CategoryEntity } from '../categories/category.entity';
import { ProductReviewEntity } from './entities/product-review.entity';
import { OrderEntity } from '../orders/order.entity';
import type { RequestUser } from '../shared/auth';
import type { CreateProductReviewDto } from './dto/create-product-review.dto';
import { UserEntity } from '../auth/user.entity';

@Injectable()
export class ProductsService {
  constructor(@InjectRepository(ProductEntity) private readonly productsRepository: Repository<ProductEntity>, @InjectRepository(ProductReviewEntity) private readonly reviews: Repository<ProductReviewEntity>) {}

  async listReviews(productId: number) {
    await this.findById(productId);
    return this.reviews.find({ where: { productId }, order: { createdAt: 'DESC' } });
  }

  async createReview(productId: number, user: RequestUser, input: CreateProductReviewDto) {
    return this.productsRepository.manager.transaction(async (manager) => {
      const product = await manager.findOne(ProductEntity, { where: { id: productId }, lock: { mode: 'pessimistic_write' } });
      if (!product) throw new NotFoundException('We could not find that product. It may have been removed.');
      const order = await manager.findOne(OrderEntity, { where: { id: input.orderId, customerId: user.id, status: 'delivered' } });
      if (!order || !order.items.some((item) => item.productId === productId)) throw new BadRequestException('You can review this product after its order has been delivered.');
      const customer = await manager.findOne(UserEntity, { where: { id: user.id } });
      if (!customer) throw new BadRequestException('Your customer account could not be verified.');
      const reviewRepository = manager.getRepository(ProductReviewEntity);
      const existing = await reviewRepository.findOne({ where: { productId, customerId: user.id } });
      const review = reviewRepository.create({ id: existing?.id, productId, customerId: user.id, customerName: customer.displayName, orderId: input.orderId, rating: input.rating, title: input.title?.trim() || null, body: input.body?.trim() || null });
      await reviewRepository.save(review);
      const summary = await reviewRepository.createQueryBuilder('review').select('AVG(review.rating)', 'average').addSelect('COUNT(review.id)', 'count').where('review.product_id = :productId', { productId }).getRawOne<{ average: string | null; count: string }>();
      product.rating = Number(Number(summary?.average || 0).toFixed(1));
      product.reviews = Number(summary?.count || 0);
      await manager.save(product);
      return review;
    });
  }

  async list(query: ListProductsQueryDto): Promise<ProductEntity[]> {
    const products = this.productsRepository.createQueryBuilder('product');
    this.applyFilters(products, query);

    switch (query.sort) {
      case 'price-asc': products.orderBy('product.price', 'ASC'); break;
      case 'price-desc': products.orderBy('product.price', 'DESC'); break;
      case 'rating-desc': products.orderBy('product.rating', 'DESC'); break;
      default: products.orderBy('product.featured', 'DESC').addOrderBy('product.id', 'ASC');
    }

    return products.getMany();
  }

  async findById(id: number): Promise<ProductEntity> {
    const product = await this.productsRepository.findOne({ where: { id } });
    if (!product) throw new NotFoundException('We could not find that product. It may have been removed.');
    return product;
  }

  async create(input: SaveProductDto): Promise<ProductEntity> {
    await this.validateCategory(input.categoryId);
    const product = this.productsRepository.create({ ...input, rating: 0, reviews: 0, inStock: input.stockQuantity > 0, images: input.images || [] });
    return this.productsRepository.save(product);
  }

  async update(id: number, input: SaveProductDto): Promise<ProductEntity> {
    await this.validateCategory(input.categoryId);
    const product = await this.findById(id);
    Object.assign(product, input, { inStock: input.stockQuantity > 0, images: input.images || [] });
    return this.productsRepository.save(product);
  }

  private async validateCategory(categoryId?: number | null): Promise<void> {
    if (categoryId === undefined || categoryId === null) return;
    if (!await this.productsRepository.manager.findOne(CategoryEntity, { where: { id: categoryId } })) throw new NotFoundException('Select a category that still exists.');
  }

  async remove(id: number): Promise<{ deleted: true }> {
    await this.findById(id);
    await this.productsRepository.delete(id);
    return { deleted: true };
  }

  private applyFilters(products: SelectQueryBuilder<ProductEntity>, query: ListProductsQueryDto): void {
    if (query.search?.trim()) {
      products.andWhere('(LOWER(product.name) LIKE :search OR LOWER(product.description) LIKE :search)', { search: `%${query.search.trim().toLowerCase()}%` });
    }
    if (query.brand?.length) products.andWhere('LOWER(product.brand) IN (:...brands)', { brands: query.brand.map((brand) => brand.toLowerCase()) });
    if (query.minPrice !== undefined) products.andWhere('product.price >= :minPrice', { minPrice: query.minPrice });
    if (query.maxPrice !== undefined) products.andWhere('product.price <= :maxPrice', { maxPrice: query.maxPrice });
    if (query.minRating !== undefined) products.andWhere('product.rating >= :minRating', { minRating: query.minRating });
    if (query.inStock === true) products.andWhere('product.inStock = true');
  }
}
