import { Controller, Get, Inject, OnModuleInit } from '@nestjs/common';
import { Observable } from 'rxjs';
import { ClientGrpc } from '@nestjs/microservices';

interface ProductById {
  id: number;
}

interface Product {
  id: number;
  name: string;
}

interface ProductService {
  findOne(data: ProductById): Observable<Product>;
}

@Controller()
export class AppController implements OnModuleInit {
  private productService: ProductService;
  private clientGrpc: ClientGrpc;

  constructor(@Inject('PRODUCT_PACKAGE') private c) {
    this.clientGrpc = c as ClientGrpc;
  }

  onModuleInit() {
    this.productService =
      this.clientGrpc.getService<ProductService>('ProductService');
  }

  @Get()
  getHello() {
    return this.productService.findOne({ id: 2 });
  }
}
