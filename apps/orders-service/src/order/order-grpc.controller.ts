import { Controller } from '@nestjs/common';
import { OrderService } from './order.service';
import { GrpcMethod } from '@nestjs/microservices';
import {
  ORDER_SERVICE_NAME,
  OrderById,
  OrderStatusUpdate,
} from 'internal-protos';
import { Observable } from 'rxjs';

@Controller()
export class OrdeGrpcController {
  constructor(private readonly orderService: OrderService) {}

  @GrpcMethod(ORDER_SERVICE_NAME, 'SubscribeOrderStatus')
  subscribeOrderStatus(data: OrderById): Observable<OrderStatusUpdate> {
    const id = parseInt(data.id);
    const subject = this.orderService.registerStatusSubject(id);

    const order = this.orderService.findOne(id);
    if (order) {
      subject.next({
        orderId: data.id,
        status: order.status,
        timestamp: new Date().toISOString(),
        message: 'Conexão estabelecida',
      });
    }

    return subject.asObservable();
  }
}
