import { Module } from '@nestjs/common';
import { OrderService } from './order.service';
import { OrderController } from './order.controller';
import { OrdeGrpcController } from './order-grpc.controller';

@Module({
  controllers: [OrderController, OrdeGrpcController],
  providers: [OrderService],
})
export class OrderModule {}
