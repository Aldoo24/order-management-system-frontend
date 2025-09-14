import { OrderStatus } from "@/enum/order";

export type Customer = {
    id: number;
    name: string;
    email: string;
    role: string;
    created_at: string;
    updated_at: string;
}

export type Product = {
    product_id: number;
    quantity: number;
    product_price: number;
    total: number;
    product_name: string;
    created_at: string;
    updated_at: string;
}

export type OrderReponseType = {
    id: number;
    customer: Customer;
    items: Product[];
    status: OrderStatus;
    quantity: number;
    total: number;
    created_at: string;
    updated_at: string;
}