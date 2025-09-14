import { OrderBy } from "@/enum/orderBy";

export type GetProductsParamsType = {
   page?: number;
   limit?: number;
   order_by?: OrderBy;
   direction?: string;
   search?: string;
   category?: string;
}

export type CreateProductType = {
   sku: string;
   name: string;
   description: string;
   quantity: number;
   price: number;
   category: string;
}

export type UpdateProductType = {
   id: number;
   sku?: string;
   name?: string;
   description?: string;
   quantity?: number;
   price?: number;
   category?: string;
}