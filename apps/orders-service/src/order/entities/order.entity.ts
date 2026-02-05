export class Order {
  id: number;
  items: string[];
  status: 'PENDING' | 'PROCESSING' | 'DONE';
}
