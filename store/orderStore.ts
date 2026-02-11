import { create } from "zustand";

export type Status = "pending" | "progress" | "completed";

export interface Order {
  id: string;
  customer: string;
  item: string;
  amount: string;
  status: Status;
}

interface OrderState {
  orders: Order[];
  loading: boolean;
  fetchOrders: () => Promise<void>;
}

export const useOrderStore = create<OrderState>((set) => ({
  orders: [],
  loading: false,

  fetchOrders: async () => {
    set({ loading: true });

    try {
      const res = await fetch("/api/orders");
      const data = await res.json();
      set({ orders: data });
    } catch (error) {
      console.error("Failed to fetch orders", error);
    } finally {
      set({ loading: false });
    }
  },
}));
