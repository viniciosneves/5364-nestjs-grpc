import { Controller, Get, Inject, OnModuleInit } from '@nestjs/common';
import { ClientGrpc } from '@nestjs/microservices';
import { ProductServiceClient, Product, ProductById } from 'internal-protos';
import { Observable } from 'rxjs';

@Controller()
export class AppController implements OnModuleInit {
  private productService: ProductServiceClient;
  private clientGrpc: ClientGrpc;

  constructor(@Inject('PRODUCT_PACKAGE') private c) {
    this.clientGrpc = c as ClientGrpc;
  }

  onModuleInit() {
    this.productService =
      this.clientGrpc.getService<ProductServiceClient>('ProductService');
  }

  @Get()
  getHello(): Observable<Product> {
    const payload: ProductById = { id: 1 };
    return this.productService.findOne(payload);
  }
}
