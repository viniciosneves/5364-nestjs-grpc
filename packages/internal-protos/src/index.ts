import { join } from "path";

export {
  Product,
  ProductById,
  ProductServiceClient,
  PRODUCT_PACKAGE_NAME,
  PRODUCT_SERVICE_NAME,
} from "../generated/src/product";

export {
  OrderById,
  OrderStatusUpdate,
  ORDER_PACKAGE_NAME,
  ORDER_SERVICE_NAME,
  OrderServiceClient,
} from "../generated/src/order";

export const PRODUCT_PROTO_PATH = join(__dirname, "product.proto");
export const ORDER_PROTO_PATH = join(__dirname, "order.proto");
