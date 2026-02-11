"use client";

import { useEffect, useMemo } from "react";
import Card from "@/components/ui/Card";
import { useOrderStore } from "@/store/orderStore";
import RevenueChart from "@/components/dashboard/RevenueChart";


export default function DashboardPage() {
  const { orders, loading, fetchOrders } = useOrderStore();

  useEffect(() => {
    if (orders.length === 0) {
      fetchOrders();
    }
  }, [orders.length, fetchOrders]);

  const analytics = useMemo(() => {
    const totalOrders = orders.length;

    const completedOrders = orders.filter(
      (o) => o.status === "completed"
    ).length;

    const activeOrders = orders.filter(
      (o) => o.status === "progress"
    ).length;

    const pendingOrders = orders.filter(
      (o) => o.status === "pending"
    ).length;

    const totalRevenue = orders
      .filter((o) => o.status === "completed")
      .reduce((sum, order) => {
        const numericAmount = Number(
          order.amount.replace(/[₹,]/g, "")
        );
        return sum + numericAmount;
      }, 0);

    return {
      totalOrders,
      completedOrders,
      activeOrders,
      pendingOrders,
      totalRevenue,
    };
  }, [orders]);

  const revenueData = useMemo(() => {
  const grouped: Record<string, number> = {};

  orders.forEach((order) => {
    if (order.status !== "completed") return;

    const amount = Number(
      order.amount.replace(/[₹,]/g, "")
    );

    const today = new Date().toLocaleDateString(); 
    // Mocking same-day data (we'll improve later)

    if (!grouped[today]) grouped[today] = 0;
    grouped[today] += amount;
  });

  return Object.keys(grouped).map((date) => ({
    date,
    revenue: grouped[date],
  }));
}, [orders]);


  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>

      {loading && (
        <p className="text-gray-500 mb-4">
          Loading analytics...
        </p>
      )}

      {/* Analytics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card>
          <p className="text-sm text-gray-500 mb-2">
            Total Revenue
          </p>
          <h2 className="text-2xl font-bold">
            ₹{analytics.totalRevenue.toLocaleString()}
          </h2>
        </Card>

        <Card>
          <p className="text-sm text-gray-500 mb-2">
            Total Orders
          </p>
          <h2 className="text-2xl font-bold">
            {analytics.totalOrders}
          </h2>
        </Card>

        <Card>
          <p className="text-sm text-gray-500 mb-2">
            Active Orders
          </p>
          <h2 className="text-2xl font-bold">
            {analytics.activeOrders}
          </h2>
        </Card>

        <Card>
          <p className="text-sm text-gray-500 mb-2">
            Pending Orders
          </p>
          <h2 className="text-2xl font-bold">
            {analytics.pendingOrders}
          </h2>
        </Card>
        <Card>
  <h2 className="text-lg font-semibold mb-16">
    Revenue Overview
  </h2>

  <RevenueChart data={revenueData} />
</Card>

      </div>
    </div>
  );
}
