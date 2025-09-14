import { MessageResponseType, PaginatedReponseType } from "@/types/genericResponse";
import { CreateProductType, GetProductsParamsType, UpdateProductType } from "@/types/product/productRequests";
import { useInfiniteQuery, useMutation, useQuery, UseQueryOptions } from "@tanstack/react-query";
import { createProduct, deleteProduct, getAllProducts, updateProduct } from "./api";
import { ProductResponseType } from "@/types/product/productResponses";
import { UseMutationHookOptions } from "@/types/useMutationTypes";
import queryClient from "../queryClient";
import { addToast } from "@heroui/toast";

export const useAllProducts = (
  params?: GetProductsParamsType,
  options?: UseQueryOptions<PaginatedReponseType<ProductResponseType>, Error>
) => {
  return useQuery<PaginatedReponseType<ProductResponseType>, Error>({
    queryKey: ['products', params],
    queryFn: () => getAllProducts(params),
    ...options
  });
}

export const useAllProductsInfinite = (
  params?: any,
  options?: any
) => {
  return useInfiniteQuery({
    queryKey: ['products', params],
    queryFn: ({ pageParam = 1 }) => getAllProducts({ page: pageParam as number, limit: params?.take ?? 10 }),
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

export const useDeleteProduct = (
    options?: UseMutationHookOptions<MessageResponseType, Error, number>
) => {
  return useMutation({
    mutationFn: deleteProduct,
    onSuccess: async ({ message }) => {
      await queryClient.invalidateQueries({ queryKey: ['products'] });
      addToast({
        title: "Successful delete",
        description: message,
        color: "success"
      });
    },
    ...options,
  });
}

export const useCreateProduct = (
    options?: UseMutationHookOptions<MessageResponseType, Error, CreateProductType>
) => {
  return useMutation({
    mutationFn: createProduct,
    onSuccess: async ({ message }) => {
      await queryClient.invalidateQueries({ queryKey: ['products'] });
      addToast({
        title: "Creation successful!",
        description: message,
        color: "success"
      });
    },
    ...options,
  });
}

export const useUpdateProduct = (
    options?: UseMutationHookOptions<MessageResponseType, Error, UpdateProductType>
) => {
  return useMutation({
    mutationFn: updateProduct,
    onSuccess: async ({ message }) => {
      await queryClient.invalidateQueries({ queryKey: ['products'] });
      addToast({
        title: "Update successful!",
        description: message,
        color: "success"
      });
    },
    ...options,
  });
}

