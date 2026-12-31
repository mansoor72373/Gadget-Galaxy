import { Column, CreateDateColumn, Entity, Index, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';

@Entity({ name: 'product_reviews' })
@Index('uq_product_reviews_customer_product', ['customerId', 'productId'], { unique: true })
@Index('idx_product_reviews_product_created', ['productId', 'createdAt'])
export class ProductReviewEntity {
  @PrimaryGeneratedColumn() id!: number;
  @Column({ name: 'product_id', type: 'integer' }) productId!: number;
  @Column({ name: 'customer_id', type: 'integer' }) customerId!: number;
  @Column({ name: 'customer_name', type: 'varchar', length: 120 }) customerName!: string;
  @Column({ name: 'order_id', type: 'integer' }) orderId!: number;
  @Column({ type: 'integer' }) rating!: number;
  @Column({ type: 'varchar', length: 120, nullable: true }) title!: string | null;
  @Column({ type: 'text', nullable: true }) body!: string | null;
  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' }) createdAt!: Date;
  @UpdateDateColumn({ name: 'updated_at', type: 'timestamptz' }) updatedAt!: Date;
}
