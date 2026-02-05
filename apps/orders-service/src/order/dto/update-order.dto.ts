export class UpdateOrderDto {
  status: 'PENDING' | 'PROCESSING' | 'DONE';
  message: string;
}
