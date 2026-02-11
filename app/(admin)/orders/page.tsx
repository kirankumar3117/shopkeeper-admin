"use client";

import { useMemo, useState, useEffect } from "react";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import { useOrderStore } from "@/store/orderStore";


type Status = "pending" | "progress" | "completed";

interface Order {
  id: string;
  customer: string;
  item: string;
  amount: string;
  status: Status;
}



export default function OrdersPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const [currentPage, setCurrentPage] = useState(1);
const pageSize = 5;





const { orders, loading, fetchOrders } = useOrderStore();

const filteredOrders = useMemo(() => {
  return orders.filter((order) => {
    const matchesSearch =
    order.customer.toLowerCase().includes(search.toLowerCase()) ||
    order.item.toLowerCase().includes(search.toLowerCase()) ||
    order.id.toLowerCase().includes(search.toLowerCase());
    
    const matchesStatus =
    statusFilter === "all" || order.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });
}, [orders, search, statusFilter]);

const totalPages = Math.max(
  1,
  Math.ceil(filteredOrders.length / pageSize)
);


const paginatedOrders = filteredOrders.slice(
  (currentPage - 1) * pageSize,
  currentPage * pageSize
);

useEffect(() => {
  if (currentPage !== 1) {
    setCurrentPage(1);
  }
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, [search, statusFilter]);

useEffect(() => {
  fetchOrders();
}, [fetchOrders]);


  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Orders</h1>

      {/* 🔹 Filters */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <input
          type="text"
          placeholder="Search by customer, item, or ID..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border rounded-lg px-4 py-2 w-full md:w-1/3 focus:outline-none focus:ring-2 focus:ring-gray-300"
        />

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="border rounded-lg px-4 py-2 w-full md:w-48 focus:outline-none focus:ring-2 focus:ring-gray-300"
        >
          <option value="all">All Status</option>
          <option value="pending">Pending</option>
          <option value="progress">Preparing</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      {loading && (
  <p className="text-gray-500 mb-4">Loading orders...</p>
)}


      {/* 🔹 Orders Table */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b text-gray-500 text-sm">
                <th className="py-3">Order ID</th>
                <th className="py-3">Customer</th>
                <th className="py-3">Item</th>
                <th className="py-3">Amount</th>
                <th className="py-3">Status</th>
              </tr>
            </thead>

            <tbody>
              {paginatedOrders.map((order, index) => (
                <tr
                  key={index}
                  className="border-b last:border-none hover:bg-gray-50 transition"
                >
                  <td className="py-3 font-medium">{order.id}</td>
                  <td className="py-3">{order.customer}</td>
                  <td className="py-3">{order.item}</td>
                  <td className="py-3">{order.amount}</td>
                  <td className="py-3">
                    <Badge
                      label={order.status}
                      status={order.status}
                    />
                  </td>
                </tr>
              ))}

              {paginatedOrders.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className="text-center py-6 text-gray-500"
                  >
                    No orders found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
      {/* 🔹 Pagination */}
<div className="flex justify-between items-center mt-6">
  <p className="text-sm text-gray-500">
    Page {currentPage} of {totalPages}
  </p>

  <div className="flex gap-2">
    <button
      disabled={currentPage === 1}
      onClick={() => setCurrentPage((p) => p - 1)}
      className="px-3 py-1 border rounded disabled:opacity-50"
    >
      Previous
    </button>

    <button
      disabled={currentPage === totalPages}
      onClick={() => setCurrentPage((p) => p + 1)}
      className="px-3 py-1 border rounded disabled:opacity-50"
    >
      Next
    </button>
  </div>
</div>

    </div>
  );
}
