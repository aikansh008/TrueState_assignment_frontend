import React from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Pagination({ currentPage, totalPages, total, onPageChange }) {
  const getPageNumbers = () => {
    const pages = [];
    const maxPagesToShow = 7;
    
    if (totalPages <= maxPagesToShow) {
      // Show all pages if total is less than max
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      // Always show first page
      pages.push(1);
      
      if (currentPage > 3) {
        pages.push('...');
      }
      
      // Show pages around current page
      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);
      
      for (let i = start; i <= end; i++) {
        pages.push(i);
      }
      
      if (currentPage < totalPages - 2) {
        pages.push('...');
      }
      
      // Always show last page
      pages.push(totalPages);
    }
    
    return pages;
  };
  
  const pageNumbers = getPageNumbers();
  
  return (
    <div className="h-12 border-t border-slate-200 flex items-center justify-between px-4 bg-white">
      <div className="text-[11px] text-slate-500">
        Showing page {currentPage} of {totalPages.toLocaleString()} 
        <span className="ml-1">({total.toLocaleString()} total records)</span>
      </div>
      
      <div className="flex items-center gap-1">
        <Button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          variant="outline"
          size="icon"
          className="h-7 w-7 border-slate-200 text-slate-600 disabled:opacity-50"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
        </Button>
        
        {pageNumbers.map((page, idx) => (
          page === '...' ? (
            <span key={`ellipsis-${idx}`} className="px-2 text-slate-400">...</span>
          ) : (
            <Button
              key={page}
              onClick={() => onPageChange(page)}
              variant={page === currentPage ? "default" : "outline"}
              size="icon"
              className={`h-7 w-7 text-[11px] ${
                page === currentPage
                  ? "bg-[#27327a] text-white hover:bg-[#202864]"
                  : "border-slate-200 text-slate-600"
              }`}
            >
              {page}
            </Button>
          )
        ))}
        
        <Button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          variant="outline"
          size="icon"
          className="h-7 w-7 border-slate-200 text-slate-600 disabled:opacity-50"
        >
          <ChevronRight className="h-3.5 w-3.5" />
        </Button>
      </div>
    </div>
  );
}
