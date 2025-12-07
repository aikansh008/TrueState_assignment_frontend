import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default function SalesTable({ data, loading, error }) {
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };
  
  const formatDate = (dateString) => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: '2-digit'
    });
  };
  
  if (loading) {
    return (
      <>
        <div className="border-b border-slate-200 px-4 py-2 text-[11px] text-slate-500">
          Full table view
        </div>
        <div className="flex-1 flex items-center justify-center p-8">
          <div className="text-slate-500 text-sm">Loading sales data...</div>
        </div>
      </>
    );
  }
  
  if (error) {
    return (
      <>
        <div className="border-b border-slate-200 px-4 py-2 text-[11px] text-slate-500">
          Full table view
        </div>
        <div className="flex-1 flex items-center justify-center p-8">
          <div className="text-red-500 text-sm">Error: {error}</div>
        </div>
      </>
    );
  }
  
  if (!data || data.length === 0) {
    return (
      <>
        <div className="border-b border-slate-200 px-4 py-2 text-[11px] text-slate-500">
          Full table view
        </div>
        <div className="flex-1 flex items-center justify-center p-8">
          <div className="text-slate-500 text-sm">No sales data found. Try adjusting your filters.</div>
        </div>
      </>
    );
  }
  
  return (
    <>
      <div className="border-b border-slate-200 px-4 py-2 text-[11px] text-slate-500">
        Full table view
      </div>
      <div className="flex-1 overflow-auto">
        <Table className="min-w-full text-xs">
          <TableHeader className="bg-[#f5f6fb]">
            <TableRow className="border-b border-slate-200">
              <TableHead className="font-semibold">Transaction ID</TableHead>
              <TableHead className="font-semibold">Date</TableHead>
              <TableHead className="font-semibold">Customer ID</TableHead>
              <TableHead className="font-semibold">Customer name</TableHead>
              <TableHead className="font-semibold">Phone Number</TableHead>
              <TableHead className="font-semibold">Gender</TableHead>
              <TableHead className="font-semibold">Age</TableHead>
              <TableHead className="font-semibold">Product Category</TableHead>
              <TableHead className="font-semibold">Product Name</TableHead>
              <TableHead className="font-semibold">Brand</TableHead>
              <TableHead className="font-semibold">Quantity</TableHead>
              <TableHead className="font-semibold">Final Amount</TableHead>
              <TableHead className="font-semibold">Customer region</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((record, idx) => (
              <TableRow
                key={record._id || idx}
                className="border-b border-slate-100 hover:bg-[#f5f6fb]"
              >
                <TableCell>{record["Transaction ID"] || '-'}</TableCell>
                <TableCell>{formatDate(record["Date"])}</TableCell>
                <TableCell>{record["Customer ID"] || '-'}</TableCell>
                <TableCell className="font-medium">{record["Customer Name"] || '-'}</TableCell>
                <TableCell>{record["Phone Number"] || '-'}</TableCell>
                <TableCell>{record["Gender"] || '-'}</TableCell>
                <TableCell>{record["Age"] || '-'}</TableCell>
                <TableCell>{record["Product Category"] || '-'}</TableCell>
                <TableCell className="max-w-[150px] truncate" title={record["Product Name"]}>
                  {record["Product Name"] || '-'}
                </TableCell>
                <TableCell>{record["Brand"] || '-'}</TableCell>
                <TableCell>{record["Quantity"] || '-'}</TableCell>
                <TableCell className="font-semibold">{formatCurrency(record["Final Amount"] || 0)}</TableCell>
                <TableCell>{record["Customer Region"] || '-'}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </>
  );
}
