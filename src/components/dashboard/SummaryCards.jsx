import React from "react";
import { Card, CardContent } from "@/components/ui/card";

export default function SummaryCards({ stats, currentData, loading }) {
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };
  
  const formatNumber = (num) => {
    return new Intl.NumberFormat('en-IN').format(num);
  };
  
  // Calculate current page stats
  const currentPageQuantity = currentData?.reduce((sum, record) => sum + (record["Quantity"] || 0), 0) || 0;
  const currentPageAmount = currentData?.reduce((sum, record) => sum + (record["Final Amount"] || 0), 0) || 0;
  const currentPageCount = currentData?.length || 0;
  
  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
        {[1, 2, 3, 4].map(i => (
          <Card key={i} className="border border-slate-200 shadow-sm rounded-xl">
            <CardContent className="py-3 px-4 flex flex-col gap-1">
              <p className="text-[11px] text-slate-500">Loading...</p>
              <p className="text-base font-semibold">-</p>
              <p className="text-[11px] text-slate-500">-</p>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }
  
  return (
    <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
      <SummaryCard
        title="Total Revenue"
        value={formatCurrency(stats?.totalRevenue || 0)}
        helper={`Across ${formatNumber(stats?.totalOrders || 0)} orders`}
      />
      <SummaryCard
        title="Average Order Value"
        value={formatCurrency(stats?.avgOrderValue || 0)}
        helper={`Per transaction`}
      />
      <SummaryCard
        title="Total Units Sold"
        value={formatNumber(stats?.totalQuantity || 0)}
        helper={`Current page: ${currentPageQuantity}`}
      />
      <SummaryCard
        title="Avg Discount"
        value={`${(stats?.avgDiscount || 0).toFixed(1)}%`}
        helper={`Applied on orders`}
      />
    </div>
  );
}

function SummaryCard({ title, value, helper }) {
  return (
    <Card className="border border-slate-200 shadow-sm rounded-xl">
      <CardContent className="py-3 px-4 flex flex-col gap-1">
        <p className="text-[11px] text-slate-500">{title}</p>
        <p className="text-base font-semibold">{value}</p>
        <p className="text-[11px] text-slate-500">{helper}</p>
      </CardContent>
    </Card>
  );
}
