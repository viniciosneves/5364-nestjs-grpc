import { Injectable } from '@nestjs/common';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { Order } from './entities/order.entity';
import { Subject } from 'rxjs';
import { OrderStatusUpdate } from 'internal-protos';

@Injectable()
export class OrderService {
  private orders: Order[] = [];
  private statusSubjects = new Map<number, Subject<OrderStatusUpdate>>();

  registerStatusSubject(orderId: number) {
    let subject = this.statusSubjects.get(orderId);
    if (!subject) {
      subject = new Subject<OrderStatusUpdate>();
      this.statusSubjects.set(orderId, subject);
    }

    return subject;
  }

  create(createOrderDto: CreateOrderDto) {
    const order: Order = {
      id: this.orders.length + 1,
      items: createOrderDto.items,
      status: 'PENDING',
    };
    this.orders.push(order);
    return order;
  }

  findAll() {
    return this.orders;
  }

  findOne(id: number) {
    return `This action returns a #${id} order`;
  }

  update(id: number, updateOrderDto: UpdateOrderDto) {
    const order = this.orders.find((o) => o.id == id);
    if (!order) {
      return false;
    }

    order.status = updateOrderDto.status;

    const subject = this.statusSubjects.get(id);

    if (subject) {
      subject.next({
        orderId: id.toString(),
        status: order.status,
        timestamp: new Date().toISOString(),
        message: updateOrderDto.message,
      });

      if (order.status === 'DONE') {
        subject.complete();
        this.statusSubjects.delete(id);
      }
    }

    this.orders = this.orders.map((o) => {
      if (o.id == id) {
        return {
          ...o,
          status: order.status,
        };
      }

      return o;
    });

    return {
      ...order,
      message: updateOrderDto.message,
    };
  }

  remove(id: number) {
    return `This action removes a #${id} order`;
  }
}
