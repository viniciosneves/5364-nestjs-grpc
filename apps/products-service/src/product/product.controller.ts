import { Controller } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import type { Product, ProdutById } from './product.interface';

@Controller('product')
export class ProductController {
  @GrpcMethod('ProductService', 'FindOne')
  findOne(data: ProdutById): Product | undefined {
    const items = [
      { id: 1, name: 'Camera' },
      { id: 2, name: 'Celular' },
    ];
    return items.find(({ id }) => id === data.id);
  }
}
