import CustomersPage from "@/pages/customers";
import OrderPage from "@/pages/orders";
import ProductsPage from "@/pages/products";
import { RouteObject } from "react-router-dom";

export const protectedRoutes: RouteObject[] = [
    {
        path: '/',
        Component: OrderPage
    },
    {
        path: '/:customerName',
        Component: OrderPage
    },
    {
        path: '/customers',
        Component: CustomersPage
    },
    {
        path: '/products',
        Component: ProductsPage
    }
]