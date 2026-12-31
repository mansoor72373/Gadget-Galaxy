import { Column, CreateDateColumn, Entity, Index, PrimaryGeneratedColumn, UpdateDateColumn, ValueTransformer } from 'typeorm';

const numericTransformer: ValueTransformer = {
  to: (value?: number) => value,
  from: (value: string | number) => Number(value),
};

@Entity({ name: 'products' })
@Index('idx_products_brand', ['brand'])
export class ProductEntity {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar', length: 180 })
  name!: string;

  @Column({ type: 'text' })
  description!: string;

  @Column({ type: 'numeric', precision: 10, scale: 2, transformer: numericTransformer })
  price!: number;

  @Column({ name: 'in_stock', type: 'boolean', default: true })
  inStock!: boolean;

  @Column({ name: 'stock_quantity', type: 'integer', default: 0 })
  stockQuantity!: number;

  @Column({ name: 'category_id', type: 'integer', nullable: true })
  categoryId!: number | null;

  @Column({ type: 'varchar', length: 500 })
  image!: string;

  @Column({ type: 'text', array: true, default: () => 'ARRAY[]::text[]' })
  images!: string[];

  @Column({ type: 'numeric', precision: 2, scale: 1, default: 0, transformer: numericTransformer })
  rating!: number;

  @Column({ type: 'integer', default: 0 })
  reviews!: number;

  @Column({ type: 'varchar', length: 80 })
  brand!: string;

  @Column({ type: 'boolean', default: false })
  featured!: boolean;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamptz' })
  updatedAt!: Date;
}
