import React, { useState } from "react";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select.jsx";

import { Calendar, SlidersHorizontal, Download, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function FilterBar({ filters, metadata, onFilterChange, onExport }) {
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showAgeRange, setShowAgeRange] = useState(false);
  
  const handleMultiSelect = (field, value) => {
    const currentValues = filters[field] || [];
    const newValues = currentValues.includes(value)
      ? currentValues.filter(v => v !== value)
      : [...currentValues, value];
    
    onFilterChange({ [field]: newValues.length > 0 ? newValues : [] });
  };
  
  const handleSortChange = (sortBy) => {
    onFilterChange({ sortBy });
  };
  
  const clearFilters = () => {
    onFilterChange({
      search: "",
      customerRegion: [],
      gender: [],
      productCategory: [],
      tags: [],
      paymentMethod: [],
      brand: [],
      orderStatus: [],
      ageMin: "",
      ageMax: "",
      startDate: "",
      endDate: "",
      sortBy: "date"
    });
  };
  
  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-sm px-4 py-3 flex flex-wrap items-center gap-3 text-xs">
      {/* Clear Filters */}
      <button 
        onClick={clearFilters}
        className="h-7 w-7 rounded-full border border-slate-200 flex items-center justify-center hover:bg-slate-50"
        title="Clear all filters"
      >
        <RefreshCw className="h-3.5 w-3.5 text-slate-500" />
      </button>

      {/* Customer Region */}
      <MultiFilterSelect 
        label="Customer Region"
        options={metadata?.regions || []}
        selected={filters.customerRegion || []}
        onChange={(val) => handleMultiSelect('customerRegion', val)}
      />

      {/* Gender */}
      <MultiFilterSelect 
        label="Gender"
        options={metadata?.genders || []}
        selected={filters.gender || []}
        onChange={(val) => handleMultiSelect('gender', val)}
      />

      {/* Age Range */}
      <div className="flex items-center gap-1">
        <span className="text-[11px] text-slate-500">Age Range</span>
        <div className="flex gap-1">
          <input
            type="number"
            placeholder="Min"
            value={filters.ageMin}
            onChange={(e) => onFilterChange({ ageMin: e.target.value })}
            className="h-8 w-16 px-2 text-[11px] border border-slate-200 rounded"
            min="0"
            max="150"
          />
          <input
            type="number"
            placeholder="Max"
            value={filters.ageMax}
            onChange={(e) => onFilterChange({ ageMax: e.target.value })}
            className="h-8 w-16 px-2 text-[11px] border border-slate-200 rounded"
            min="0"
            max="150"
          />
        </div>
      </div>

      {/* Product Category */}
      <MultiFilterSelect 
        label="Product Category"
        options={metadata?.categories || []}
        selected={filters.productCategory || []}
        onChange={(val) => handleMultiSelect('productCategory', val)}
      />

      {/* Tags */}
      <MultiFilterSelect 
        label="Tags"
        options={metadata?.tags?.slice(0, 20) || []}
        selected={filters.tags || []}
        onChange={(val) => handleMultiSelect('tags', val)}
      />

      {/* Payment Method */}
      <MultiFilterSelect 
        label="Payment Method"
        options={metadata?.paymentMethods || []}
        selected={filters.paymentMethod || []}
        onChange={(val) => handleMultiSelect('paymentMethod', val)}
      />

      {/* Date Range */}
      <div className="flex items-center gap-1">
        <span className="text-[11px] text-slate-500">Date Range</span>
        <div className="flex gap-1">
          <input
            type="date"
            value={filters.startDate}
            onChange={(e) => onFilterChange({ startDate: e.target.value })}
            className="h-8 px-2 text-[11px] border border-slate-200 rounded"
          />
          <input
            type="date"
            value={filters.endDate}
            onChange={(e) => onFilterChange({ endDate: e.target.value })}
            className="h-8 px-2 text-[11px] border border-slate-200 rounded"
          />
        </div>
      </div>

      {/* Sort by */}
      <div className="flex items-center gap-1">
        <span className="text-[11px] text-slate-500">Sort by</span>
        <Select value={filters.sortBy} onValueChange={handleSortChange}>
          <SelectTrigger className="h-8 min-w-[140px] text-[11px] border-slate-200">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="text-xs">
            <SelectItem value="date">Date (Newest first)</SelectItem>
            <SelectItem value="quantity">Quantity</SelectItem>
            <SelectItem value="name">Customer Name (A–Z)</SelectItem>
          </SelectContent>
        </Select>
      </div>
      
      {/* Export buttons */}
      <div className="flex gap-2 ml-auto">
        <Button
          onClick={() => onExport('csv')}
          variant="outline"
          size="sm"
          className="h-8 text-[11px]"
        >
          <Download className="h-3 w-3 mr-1" />
          Export CSV
        </Button>
        <Button
          onClick={() => onExport('xlsx')}
          variant="outline"
          size="sm"
          className="h-8 text-[11px]"
        >
          <Download className="h-3 w-3 mr-1" />
          Export Excel
        </Button>
      </div>
    </div>
  );
}

function MultiFilterSelect({ label, options, selected, onChange }) {
  return (
    <div className="flex items-center gap-1">
      <span className="text-[11px] text-slate-500">{label}</span>
      <Select onValueChange={onChange}>
        <SelectTrigger className="h-8 min-w-[120px] text-[11px] border-slate-200">
          <SelectValue placeholder={selected.length > 0 ? `${selected.length} selected` : "All"} />
        </SelectTrigger>
        <SelectContent className="text-xs max-h-64 overflow-y-auto">
          <SelectItem value="__clear__" className="font-semibold">Clear Selection</SelectItem>
          {options.map((option) => (
            <SelectItem 
              key={option} 
              value={option}
              className={selected.includes(option) ? "bg-blue-50" : ""}
            >
              {selected.includes(option) && "✓ "}
              {option}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
