import { createBrowserRouter } from "react-router";
import { lazy } from "react";

import { AppLayout } from "@/layouts/app-layout";

const DashboardPage = lazy(() => import("@/pages/dashboard"));
const OrdersPage = lazy(() => import("@/pages/orders"));
const ProductsPage = lazy(() => import("@/pages/products"));
const CustomersPage = lazy(() => import("@/pages/customers"));
const SettingsPage = lazy(() => import("@/pages/settings"));
const NotFoundPage = lazy(() => import("@/pages/not-found"));

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: <DashboardPage />,
      },
      {
        path: "orders",
        element: <OrdersPage />,
      },
      {
        path: "products",
        element: <ProductsPage />,
      },
      {
        path: "customers",
        element: <CustomersPage />,
      },
      {
        path: "settings",
        element: <SettingsPage />,
      },
      {
        path: "*",
        element: <NotFoundPage />,
      },
    ],
  },
]);
