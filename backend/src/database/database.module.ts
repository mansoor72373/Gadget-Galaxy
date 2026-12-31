import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductEntity } from '../modules/products/entities/product.entity';
import { CreateProducts1710000000000 } from './migrations/1710000000000-create-products';
import { AddProductImages1710000001000 } from './migrations/1710000001000-add-product-images';
import { AddCommerce1710000002000 } from './migrations/1710000002000-add-commerce';
import { UserEntity } from '../modules/auth/user.entity';
import { CategoryEntity } from '../modules/categories/category.entity';
import { OrderEntity } from '../modules/orders/order.entity';
import { ManagerInvitationEntity } from '../modules/auth/manager-invitation.entity';
import { ManagerInvitations1710000003000 } from './migrations/1710000003000-manager-invitations';
import { ProductReviewEntity } from '../modules/products/entities/product-review.entity';
import { ProductReviews1710000004000 } from './migrations/1710000004000-product-reviews';

@Module({
  imports: [TypeOrmModule.forRootAsync({
    imports: [ConfigModule],
    inject: [ConfigService],
    useFactory: (config: ConfigService) => {
      const databaseUrl = config.get<string>('DATABASE_URL');
      if (!databaseUrl) throw new Error('DATABASE_URL is required. Add your PostgreSQL connection URL to backend/.env.');
      return {
        type: 'postgres' as const,
        url: databaseUrl,
        entities: [ProductEntity, UserEntity, CategoryEntity, OrderEntity, ManagerInvitationEntity, ProductReviewEntity],
        migrations: [CreateProducts1710000000000, AddProductImages1710000001000, AddCommerce1710000002000, ManagerInvitations1710000003000, ProductReviews1710000004000],
        migrationsRun: true,
        synchronize: false,
        ssl: databaseUrl.includes('sslmode=require') ? { rejectUnauthorized: false } : undefined,
        retryAttempts: 5,
        retryDelay: 3000,
      };
    },
  })],
})
export class DatabaseModule {}
