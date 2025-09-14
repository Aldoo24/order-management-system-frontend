import { CreateProductType, GetProductsParamsType, UpdateProductType } from "@/types/product/productRequests";
import httpService from "../httpService";
import { MessageResponseType, PaginatedReponseType } from "@/types/genericResponse";
import { ProductResponseType } from "@/types/product/productResponses";

export const getAllProducts = async (params?: GetProductsParamsType): Promise<PaginatedReponseType<ProductResponseType>> => {
    try {
        const response = await httpService.get('products', { params });
        return response.data;
    } catch (error) {
        console.log(`Auth error: ${error}`);
        throw error;
    }
}

export const deleteProduct = async (productId: number): Promise<MessageResponseType> => {
    try {
        const response = await httpService.delete(`products/${productId}`);
        return response.data;
    } catch (error) {
        console.log(`Auth error: ${error}`);
        throw error;
    }
}

export const createProduct = async (body: CreateProductType): Promise<MessageResponseType> => {
    try {
        const response = await httpService.post('products', body);
        return response.data;
    } catch (error) {
        console.log(`Auth error: ${error}`);
        throw error;
    }
}

export const updateProduct = async (body: UpdateProductType): Promise<MessageResponseType> => {
    try {
        const response = await httpService.patch(`products/${body.id}`, body);
        return response.data;
    } catch (error) {
        console.log(`Auth error: ${error}`);
        throw error;
    }
}