import type { Metadata } from "next";
import OrderPage from "@/components/order-page";

export const metadata: Metadata = {
  title: "Order Now — Assignment & Data Analysis",
  description: "Place an order for assignment writing, SPSS analysis or SmartPLS help. Upload your data files and get an order ID instantly.",
};

export default function OrderRoute() {
  return <OrderPage />;
}
