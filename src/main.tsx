import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import App from "./App.tsx";
import "@/styles/globals.css";
import { PrivateRoute, PublicRoute } from "./navigator/route.helper.tsx";
import Login from "./pages/login.tsx";
import { protectedRoutes } from "./navigator/protected.routes.ts";
import DefaultLayout from "./layouts/default.tsx";
import { QueryClientProvider } from "@tanstack/react-query";
import queryClient from "./services/queryClient.ts";
import { Loader } from "./components/loader.tsx";

const router = createBrowserRouter([
  {
    path: '/',
    Component: App,
    children: [
      {
        path: '',
        Component: PrivateRoute,
        children: [
          {
            path: '',
            Component: DefaultLayout,
            children: protectedRoutes,
          }
        ]
      },
      {
        path: '/',
        Component: PublicRoute,
        children: [
          {
            path: 'login',
            Component: Login,
          }
        ]
      }
    ]
  }
])

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} fallbackElement={<Loader/>}/>
    </QueryClientProvider>
  </React.StrictMode>,
);
