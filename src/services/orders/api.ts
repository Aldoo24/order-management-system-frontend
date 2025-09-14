import { CreateOrderType, GetOrdersParamsType, UpdateOrderType } from "@/types/order/orderRequests";
import httpService from "../httpService";
import { MessageResponseType, PaginatedReponseType } from "@/types/genericResponse";
import { OrderReponseType } from "@/types/order/orderResponses";

export const getAllOrders = async (params?: GetOrdersParamsType): Promise<PaginatedReponseType<OrderReponseType>> => {
    try {
        const response = await httpService.get('orders', { params });
        return response.data;
    } catch (error) {
        console.log(`Auth error: ${error}`);
        throw error;
    }
}

export const deleteOrder = async (orderId: number): Promise<MessageResponseType> => {
    try {
        const response = await httpService.delete(`orders/${orderId}`);
        return response.data;
    } catch (error) {
        console.log(`Auth error: ${error}`);
        throw error;
    }
}

export const createOrder = async (body: CreateOrderType): Promise<MessageResponseType> => {
    try {
        const response = await httpService.post('orders', body);
        return response.data;
    } catch (error) {
        console.log(`Auth error: ${error}`);
        throw error;
    }
}

export const updateOrder = async (body: UpdateOrderType): Promise<MessageResponseType> => {
    try {
        const response = await httpService.put(`orders/${body.id}`, body);
        return response.data;
    } catch (error) {
        console.log(`Auth error: ${error}`);
        throw error;
    }
}