import { OrderBy } from "@/enum/orderBy";

export type GetCustomerParamsType = {
    page?: number;
    limit?: number;
    order_by?: OrderBy;
    direction?: string;
    search?: string;
}

export type CreateCustomerType = {
    name: string;
    email: string;
    phone_number: string;
    address: string;
}

export type UpdateCustomerType = {
    id: string
    name?: string;
    email?: string;
    phone_number?: string;
    address?: string;
}