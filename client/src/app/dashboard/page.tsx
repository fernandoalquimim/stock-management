"use client";

import CardPopularProducts from "@/app/_components/CardPopularProducts";
import CardSalesSummary from "@/app/_components/CardSalesSummary";
import CardPurchaseSummary from "@/app/_components/CardPurchaseSummary";
import CardExpenseSummary from "@/app/_components/CardExpenseSummary";

export default function Dashboard() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 xl:overflow-auto gap-10 pb-4 custom-grid-rows">
      <CardPopularProducts />
      <CardSalesSummary />
      <CardPurchaseSummary />
      <CardExpenseSummary />
      <div className="md:row-span-1 xl:row-span-2 bg-gray-500" />
      <div className="md:row-span-1 xl:row-span-2 bg-gray-500" />
      <div className="md:row-span-1 xl:row-span-2 bg-gray-500" />
    </div>
  );
}
