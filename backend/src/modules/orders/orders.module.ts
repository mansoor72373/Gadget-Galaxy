import { Body, Controller, Get, Injectable, Module, Param, ParseIntPipe, Patch, Post, Req, BadRequestException, NotFoundException } from '@nestjs/common';
import { InjectRepository, TypeOrmModule } from '@nestjs/typeorm';
import { IsEmail, IsInt, IsString, MaxLength, Min, MinLength, ValidateNested, IsArray, ArrayMinSize, IsIn } from 'class-validator';
import { Type } from 'class-transformer';
import { Repository, DataSource } from 'typeorm';
import type { RequestUser } from '../shared/auth';
import { Roles } from '../shared/auth';
import { ProductEntity } from '../products/entities/product.entity';
import { OrderEntity, OrderStatus } from './order.entity';
import { ApiBearerAuth, ApiCookieAuth, ApiOperation, ApiProperty, ApiTags } from '@nestjs/swagger';
class OrderLineDto { @ApiProperty({ example: 12, minimum: 1 }) @IsInt() @Min(1) productId!: number; @ApiProperty({ example: 1, minimum: 1 }) @IsInt() @Min(1) quantity!: number; }
class AddressDto { @ApiProperty({ example: 'Alex Morgan' }) @IsString() @MinLength(2) @MaxLength(120) name!: string; @ApiProperty({ example: 'alex@example.com' }) @IsEmail() email!: string; @ApiProperty({ example: '10 Main Street' }) @IsString() @MinLength(4) @MaxLength(250) address!: string; @ApiProperty({ example: 'Austin' }) @IsString() @MinLength(2) @MaxLength(100) city!: string; @ApiProperty({ example: '78701' }) @IsString() @MinLength(2) @MaxLength(30) postalCode!: string; @ApiProperty({ example: 'United States' }) @IsString() @MinLength(2) @MaxLength(80) country!: string; }
class CreateOrderDto { @ApiProperty({ type: [OrderLineDto], minItems: 1 }) @IsArray() @ArrayMinSize(1) @ValidateNested({ each: true }) @Type(() => OrderLineDto) items!: OrderLineDto[]; @ApiProperty({ type: AddressDto }) @ValidateNested() @Type(() => AddressDto) shippingAddress!: AddressDto; }
class StatusDto { @ApiProperty({ enum: ['processing', 'shipped', 'delivered', 'cancelled'] }) @IsIn(['processing', 'shipped', 'delivered', 'cancelled']) status!: OrderStatus; }
interface AuthRequest { user: RequestUser }
@Injectable()
class OrdersService {
  constructor(@InjectRepository(OrderEntity) private readonly orders: Repository<OrderEntity>, private readonly dataSource: DataSource) {}
  list(user: RequestUser) { return user.role === 'customer' ? this.orders.find({ where: { customerId: user.id }, order: { createdAt: 'DESC' } }) : this.orders.find({ order: { createdAt: 'DESC' } }); }
  async create(user: RequestUser, input: CreateOrderDto) {
    const quantities = new Map<number, number>();
    for (const line of input.items) quantities.set(line.productId, (quantities.get(line.productId) || 0) + line.quantity);
    return this.dataSource.transaction(async (manager) => {
      const items: OrderEntity['items'] = []; let total = 0;
      for (const [productId, quantity] of quantities) {
        const product = await manager.findOne(ProductEntity, { where: { id: productId }, lock: { mode: 'pessimistic_write' } });
        if (!product || product.stockQuantity < quantity) throw new BadRequestException('One or more items no longer have enough stock. Review your bag.');
        product.stockQuantity -= quantity; product.inStock = product.stockQuantity > 0;
        await manager.save(product);
        const price = Number(product.price); total += price * quantity;
        items.push({ productId, name: product.name, image: product.image, price, quantity });
      }
      return manager.save(OrderEntity, manager.create(OrderEntity, { customerId: user.id, status: 'pending', items, total: Number(total.toFixed(2)), shippingAddress: input.shippingAddress }));
    });
  }
  async updateStatus(id: number, status: OrderStatus) {
    return this.dataSource.transaction(async (manager) => {
      const order = await manager.findOne(OrderEntity, { where: { id }, lock: { mode: 'pessimistic_write' } });
      if (!order) throw new NotFoundException('We could not find that order.');
      if (order.status === 'cancelled' || order.status === 'delivered') throw new BadRequestException('This order can no longer be changed.');
      const allowed: Record<OrderStatus, OrderStatus[]> = { pending: ['processing', 'cancelled'], processing: ['shipped', 'cancelled'], shipped: ['delivered', 'cancelled'], delivered: [], cancelled: [] };
      if (!allowed[order.status].includes(status)) throw new BadRequestException('Move the order through the next fulfillment step, or cancel it.');
      if (status === 'cancelled') {
        for (const line of order.items) {
          const product = await manager.findOne(ProductEntity, { where: { id: line.productId }, lock: { mode: 'pessimistic_write' } });
          if (product) { product.stockQuantity += line.quantity; product.inStock = true; await manager.save(product); }
        }
      }
      order.status = status; return manager.save(order);
    });
  }
}
@Controller('orders')
@ApiTags('Orders')
class OrdersController {
  constructor(private readonly service: OrdersService) {}
  @Get() @ApiCookieAuth('cookie-session') @ApiBearerAuth('bearer-session') @ApiOperation({ summary: 'List the current customer’s orders, or all orders for staff' }) list(@Req() req: AuthRequest) { return this.service.list(req.user); }
  @Post() @ApiCookieAuth('cookie-session') @ApiBearerAuth('bearer-session') @ApiOperation({ summary: 'Create an order using current catalog prices and stock' }) create(@Req() req: AuthRequest, @Body() input: CreateOrderDto) { return this.service.create(req.user, input); }
  @Roles('admin', 'manager') @Patch(':id/status') @ApiCookieAuth('cookie-session') @ApiBearerAuth('bearer-session') @ApiOperation({ summary: 'Advance or cancel order fulfillment (staff only)' }) update(@Param('id', ParseIntPipe) id: number, @Body() input: StatusDto) { return this.service.updateStatus(id, input.status); }
}
@Module({ imports: [TypeOrmModule.forFeature([OrderEntity, ProductEntity])], controllers: [OrdersController], providers: [OrdersService] })
export class OrdersModule {}
