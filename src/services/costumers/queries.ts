import { CreateCustomerType, GetCustomerParamsType, UpdateCustomerType } from "@/types/customer/customerRequests";
import { CustomerResponseType } from "@/types/customer/customerResponses";
import { MessageResponseType, PaginatedReponseType } from "@/types/genericResponse";
import { useInfiniteQuery, useMutation, useQuery, UseQueryOptions } from "@tanstack/react-query";
import { createCustomer, deleteCustomer, getAllCustomers, updateCustomer } from "./api";
import { UseMutationHookOptions } from "@/types/useMutationTypes";
import queryClient from "../queryClient";
import { addToast } from "@heroui/toast";

export const useAllCustomers = (
  params?: GetCustomerParamsType,
  options?: UseQueryOptions<PaginatedReponseType<CustomerResponseType>, Error>
) => {
  return useQuery<PaginatedReponseType<CustomerResponseType>, Error>({
    queryKey: ['users', params],
    queryFn: () => getAllCustomers(params),
    ...options
  });
}

export const useAllCustomersInfinite = (
  params?: any,
  options?: any
) => {
  return useInfiniteQuery({
    queryKey: ['users', params],
    queryFn: ({ pageParam = 1 }) => getAllCustomers({ page: pageParam as number, limit: params?.take ?? 10 }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      if (!lastPage.links.next) return undefined;

      const url = new URL(lastPage.links.next);
      return Number(url.searchParams.get("page"));
    },
    getPreviousPageParam: (firstPage) => {
      if (!firstPage.links.prev) return undefined;

      const url = new URL(firstPage.links.prev);
      return Number(url.searchParams.get("page"));
    },
    ...options
  })
}

export const useDeleteCustomer = (
    options?: UseMutationHookOptions<MessageResponseType, Error, number>
) => {
  return useMutation({
    mutationFn: deleteCustomer,
    onSuccess: async ({ message }) => {
      await queryClient.invalidateQueries({ queryKey: ['users'] });
      addToast({
        title: "Successful delete",
        description: message,
        color: "success"
      });
    },
    ...options,
  });
}

export const useCreateCustomer = (
    options?: UseMutationHookOptions<MessageResponseType, Error, CreateCustomerType>
) => {
  return useMutation({
    mutationFn: createCustomer,
    onSuccess: async ({ message }) => {
      await queryClient.invalidateQueries({ queryKey: ['users'] });
      addToast({
        title: "Creation successful!",
        description: message,
        color: "success"
      });
    },
    ...options,
  });
}

export const useUpdateCustomer = (
    options?: UseMutationHookOptions<MessageResponseType, Error, UpdateCustomerType>
) => {
  return useMutation({
    mutationFn: updateCustomer,
    onSuccess: async ({ message }) => {
      await queryClient.invalidateQueries({ queryKey: ['users'] });
      addToast({
        title: "Update successful!",
        description: message,
        color: "success"
      });
    },
    ...options,
  });
}