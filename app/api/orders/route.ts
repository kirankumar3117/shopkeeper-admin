import { NextResponse } from "next/server";

const orders = [
  {
    id: "#1021",
    customer: "Ravi Kumar",
    item: "Biryani Pack",
    amount: "₹499",
    status: "completed",
  },
  {
    id: "#1022",
    customer: "Sneha",
    item: "Groceries Combo",
    amount: "₹1,299",
    status: "pending",
  },
  {
    id: "#1023",
    customer: "Ajay",
    item: "Family Biryani",
    amount: "₹899",
    status: "progress",
  },
  {
    id: "#1024",
    customer: "Rahul",
    item: "Veg Combo",
    amount: "₹699",
    status: "completed",
  },
  {
    id: "#1025",
    customer: "Meena",
    item: "Rice Pack",
    amount: "₹399",
    status: "pending",
  },
];

export async function GET() {
  return NextResponse.json(orders);
}
