import { MessageResponseType, PaginatedReponseType } from "@/types/genericResponse"
import { createOrder, deleteOrder, getAllOrders, updateOrder } from "./api"
import { OrderReponseType } from "@/types/order/orderResponses"
import { useMutation, useQuery, UseQueryOptions } from "@tanstack/react-query"
import { CreateOrderType, GetOrdersParamsType, UpdateOrderType } from "@/types/order/orderRequests"
import { UseMutationHookOptions } from "@/types/useMutationTypes"
import queryClient from "../queryClient"
import { addToast } from "@heroui/toast"

export const useAllOrders = (
  params?: GetOrdersParamsType,
  options?: UseQueryOptions<PaginatedReponseType<OrderReponseType>, Error>
) => {
  return useQuery<PaginatedReponseType<OrderReponseType>, Error>({
    queryKey: ['orders', params],
    queryFn: () => getAllOrders(params),
    ...options
  });
}

export const useDeleteOrder = (
    options?: UseMutationHookOptions<MessageResponseType, Error, number>
) => {
  return useMutation({
    mutationFn: deleteOrder,
    onSuccess: async ({ message }) => {
      await queryClient.invalidateQueries({ queryKey: ['orders'] });
      addToast({
        title: "Successful delete",
        description: message,
        color: "success"
      });
    },
    ...options,
  });
}

export const useCreateOrder = (
    options?: UseMutationHookOptions<MessageResponseType, Error, CreateOrderType>
) => {
  return useMutation({
    mutationFn: createOrder,
    onSuccess: async ({ message }) => {
      await queryClient.invalidateQueries({ queryKey: ['orders'] });
      addToast({
        title: "Creation successful!",
        description: message,
        color: "success"
      });
    },
    ...options,
  });
}

export const useUpdateOrder = (
    options?: UseMutationHookOptions<MessageResponseType, Error, UpdateOrderType>
) => {
  return useMutation({
    mutationFn: updateOrder,
    onSuccess: async ({ message }) => {
      await queryClient.invalidateQueries({ queryKey: ['orders'] });
      addToast({
        title: "Update successful!",
        description: message,
        color: "success"
      });
    },
    ...options,
  });
}