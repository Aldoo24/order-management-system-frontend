import { LoginRequestType } from "@/types/auth/auth";
import { LoginResponseType } from "@/types/auth/authResponse";
import httpService from "../httpService";

export const login = async (body: LoginRequestType): Promise<LoginResponseType> => {
    try {
        const response = await httpService.post('login', body);
        return response.data;
    } catch (error) {
        console.log(`Auth error: ${error}`);
        throw error;
    }
}