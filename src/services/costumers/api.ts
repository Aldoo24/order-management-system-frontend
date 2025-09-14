import { CreateCustomerType, GetCustomerParamsType, UpdateCustomerType } from "@/types/customer/customerRequests";
import httpService from "../httpService";
import { MessageResponseType, PaginatedReponseType } from "@/types/genericResponse";
import { CustomerResponseType } from "@/types/customer/customerResponses";

export const getAllCustomers = async (params?: GetCustomerParamsType): Promise<PaginatedReponseType<CustomerResponseType>> => {
    try {
        const response = await httpService.get('customers', { params });
        return response.data;
    } catch (error) {
        console.log(`Auth error: ${error}`);
        throw error;
    }
}

export const deleteCustomer = async (customerId: number): Promise<MessageResponseType> => {
    try {
        const response = await httpService.delete(`customers/${customerId}`);
        return response.data;
    } catch (error) {
        console.log(`Auth error: ${error}`);
        throw error;
    }
}


export const createCustomer = async (data: CreateCustomerType): Promise<MessageResponseType> => {
    try {
        const response = await httpService.post('customers', data);
        return response.data;
    } catch (error) {
        console.log(`Auth error: ${error}`);
        throw error;
    }
}

export const updateCustomer = async (data: UpdateCustomerType): Promise<MessageResponseType> => {
    try {
        const response = await httpService.patch(`customers/${data.id}`, data);
        return response.data;
    } catch (error) {
        console.log(`Auth error: ${error}`);
        throw error;
    }
}