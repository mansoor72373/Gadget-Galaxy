import { Column, CreateDateColumn, Entity, Index, PrimaryGeneratedColumn } from 'typeorm';
export type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
@Entity({ name: 'orders' })
@Index('idx_orders_customer', ['customerId'])
export class OrderEntity {
  @PrimaryGeneratedColumn() id!: number;
  @Column({ name: 'customer_id', type: 'integer' }) customerId!: number;
  @Column({ type: 'varchar', length: 20, default: 'pending' }) status!: OrderStatus;
  @Column({ type: 'jsonb' }) items!: Array<{ productId: number; name: string; image: string; price: number; quantity: number }>;
  @Column({ type: 'numeric', precision: 10, scale: 2 }) total!: number;
  @Column({ name: 'shipping_address', type: 'jsonb' }) shippingAddress!: { name: string; email: string; address: string; city: string; postalCode: string; country: string };
  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' }) createdAt!: Date;
}
