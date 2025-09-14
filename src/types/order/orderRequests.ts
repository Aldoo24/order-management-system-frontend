import { OrderStatus } from "@/enum/order";
import { OrderBy } from "@/enum/orderBy";

export type GetOrdersParamsType = {
   page?: number;
   limit?: number;
   order_by?: OrderBy;
   direction?: string;
   customer?: string;
}

export type CreateOrderType = {
    customer_id: string;
    products: Record<number, number>
}

export type UpdateOrderType = {
    id: number;
    status?: OrderStatus;
    products?: Record<number, number>;
}
