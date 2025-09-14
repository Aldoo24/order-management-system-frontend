import { LoginRequestType } from "@/types/auth/auth";
import { LoginResponseType } from "@/types/auth/authResponse";
import { UseMutationHookOptions } from "@/types/useMutationTypes";
import { useMutation } from "@tanstack/react-query";
import { login } from "./apiService";
import { setToken } from "@/utils/auth";

export const useLogin = (
    options?: UseMutationHookOptions<LoginResponseType, Error, LoginRequestType>
) => {
  return useMutation({
    mutationFn: login,
    onSuccess: ({ token }) => {
      setToken(token);
    },
    ...options,
  });
}