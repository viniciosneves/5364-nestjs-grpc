import { join } from "path";

export {
  Product,
  ProductById,
  ProductServiceClient,
  PRODUCT_PACKAGE_NAME,
  PRODUCT_SERVICE_NAME,
} from "../generated/src/product";

export const PRODUCT_PROTO_PATH = join(__dirname, "product.proto");
