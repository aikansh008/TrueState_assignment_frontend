import React, { useState, useEffect } from "react";
import { fetchSales, fetchMetadata, fetchStats, exportSales as exportSalesAPI } from "./services/api";
import copyIcon from "./assets/copy.png";
import chartSquareIcon from "./assets/chart-square.png";
import profileIcon from "./assets/profile-2user.png";
import playCircleIcon from "./assets/play-circle.png";
import archiveIcon from "./assets/archive-book.png";
import documentIcon from "./assets/document-text.png";
import searchIcon from "./assets/search-normal.png";
import tickCircleIcon from "./assets/tick-circle.png";
import closeCircleIcon from "./assets/close-circle.png";
import checkIcon from "./assets/check.png";
import "./App.css";

function App() {
  // State management
  const [salesData, setSalesData] = useState([]);
  const [metadata, setMetadata] = useState(null);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Filter states
  const [filters, setFilters] = useState({
    search: "",
    customerRegion: [],
    gender: [],
    productCategory: [],
    tags: [],
    paymentMethod: [],
    brand: [],
    orderStatus: [],
    ageRange: [],
    ageMin: "",
    ageMax: "",
    startDate: "",
    endDate: "",
    sortBy: "date",
    page: 1
  });
  
  const [viewMode, setViewMode] = useState("paginated"); // "paginated" or "full"
  
  // Sidebar dropdown states
  const [servicesOpen, setServicesOpen] = useState(true);
  const [invoicesOpen, setInvoicesOpen] = useState(true);
  
  // Pagination state
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0
  });
  
  // Performance tracking
  const [performanceMetrics, setPerformanceMetrics] = useState({
    responseTime: null,
    cacheStatus: null,
    dbLatency: null
  });
  
  // Fetch metadata on mount
  useEffect(() => {
    loadMetadata();
    loadStats();
  }, []);
  
  // Fetch sales data when filters or viewMode change
  useEffect(() => {
    loadSalesData();
  }, [filters, viewMode]);
  
  const loadMetadata = async () => {
    try {
      const data = await fetchMetadata();
      setMetadata(data);
    } catch (err) {
      console.error("Failed to load metadata:", err);
    }
  };
  
  const loadStats = async () => {
    try {
      const data = await fetchStats();
      setStats(data);
    } catch (err) {
      console.error("Failed to load stats:", err);
    }
  };
  
  const loadSalesData = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const startTime = performance.now();
      
      if (viewMode === "full") {
        // Load all data without pagination
        await loadFullData();
      } else {
        // Build query params manually to capture response headers
        const queryParams = new URLSearchParams();
        if (filters.page) queryParams.append('page', filters.page);
        if (filters.search) queryParams.append('search', filters.search);
        if (filters.customerRegion.length) queryParams.append('customerRegion', filters.customerRegion.join(','));
        if (filters.gender.length) queryParams.append('gender', filters.gender.join(','));
        if (filters.productCategory.length) queryParams.append('productCategory', filters.productCategory.join(','));
        if (filters.tags.length) queryParams.append('tags', filters.tags.join(','));
        if (filters.paymentMethod.length) queryParams.append('paymentMethod', filters.paymentMethod.join(','));
        if (filters.brand.length) queryParams.append('brand', filters.brand.join(','));
        if (filters.orderStatus.length) queryParams.append('orderStatus', filters.orderStatus.join(','));
        if (filters.ageMin) queryParams.append('ageMin', filters.ageMin);
        if (filters.ageMax) queryParams.append('ageMax', filters.ageMax);
        if (filters.startDate) queryParams.append('startDate', filters.startDate);
        if (filters.endDate) queryParams.append('endDate', filters.endDate);
        if (filters.sortBy) queryParams.append('sortBy', filters.sortBy);
        
        const url = `https://truestate-assignment-backend-1.onrender.com/api/sales?${queryParams.toString()}`;
        const fetchResponse = await fetch(url);
        
        if (!fetchResponse.ok) {
          throw new Error(`Failed to fetch sales: ${fetchResponse.statusText}`);
        }
        
        const response = await fetchResponse.json();
        const endTime = performance.now();
        
        // Extract performance headers
        setPerformanceMetrics({
          responseTime: fetchResponse.headers.get('X-Response-Time') || `${Math.round(endTime - startTime)}ms`,
          cacheStatus: fetchResponse.headers.get('X-Cache') || 'UNKNOWN',
          dbLatency: fetchResponse.headers.get('X-DB-Latency') || 'N/A'
        });
        
        setSalesData(response.data || []);
        setPagination({
          page: response.page,
          limit: response.limit,
          total: response.total,
          totalPages: response.totalPages
        });
      }
    } catch (err) {
      setError(err.message);
      console.error("Failed to load sales data:", err);
    } finally {
      setLoading(false);
    }
  };
  
  const loadFullData = async () => {
    // Fetch all pages and combine
    const queryParams = new URLSearchParams();
    if (filters.search) queryParams.append('search', filters.search);
    if (filters.customerRegion.length) queryParams.append('customerRegion', filters.customerRegion.join(','));
    if (filters.gender.length) queryParams.append('gender', filters.gender.join(','));
    if (filters.productCategory.length) queryParams.append('productCategory', filters.productCategory.join(','));
    if (filters.tags.length) queryParams.append('tags', filters.tags.join(','));
    if (filters.paymentMethod.length) queryParams.append('paymentMethod', filters.paymentMethod.join(','));
    if (filters.brand.length) queryParams.append('brand', filters.brand.join(','));
    if (filters.orderStatus.length) queryParams.append('orderStatus', filters.orderStatus.join(','));
    if (filters.ageMin) queryParams.append('ageMin', filters.ageMin);
    if (filters.ageMax) queryParams.append('ageMax', filters.ageMax);
    if (filters.startDate) queryParams.append('startDate', filters.startDate);
    if (filters.endDate) queryParams.append('endDate', filters.endDate);
    if (filters.sortBy) queryParams.append('sortBy', filters.sortBy);
    
    // First, get total count
    const firstPageUrl = `https://truestate-assignment-backend-1.onrender.com/api/sales?${queryParams.toString()}&page=1`;
    const firstResponse = await fetch(firstPageUrl);
    const firstData = await firstResponse.json();
    
    const totalPages = firstData.totalPages;
    let allData = [...firstData.data];
    
    // Fetch remaining pages in parallel (max 10 at a time to avoid overwhelming)
    const pagePromises = [];
    for (let page = 2; page <= Math.min(totalPages, 100); page++) { // Limit to 100 pages max (1000 records)
      const pageUrl = `https://truestate-assignment-backend-1.onrender.com/api/sales?${queryParams.toString()}&page=${page}`;
      pagePromises.push(fetch(pageUrl).then(r => r.json()));
      
      // Fetch in batches of 10
      if (pagePromises.length === 10 || page === totalPages) {
        const results = await Promise.all(pagePromises);
        results.forEach(result => {
          allData = [...allData, ...result.data];
        });
        pagePromises.length = 0; // Clear array
      }
    }
    
    setSalesData(allData);
    setPagination({
      page: 1,
      limit: allData.length,
      total: firstData.total,
      totalPages: 1
    });
    
    setPerformanceMetrics({
      responseTime: `${allData.length} records loaded`,
      cacheStatus: 'FULL VIEW',
      dbLatency: 'N/A'
    });
  };
  
  const handleFilterChange = (field, value) => {
    setFilters(prev => ({
      ...prev,
      [field]: value,
      page: 1
    }));
  };
  
  const handleMultiSelect = (field, value) => {
    const currentValues = filters[field] || [];
    let newValues;
    
    if (value === "__ALL__") {
      newValues = [];
    } else if (currentValues.includes(value)) {
      newValues = currentValues.filter(v => v !== value);
    } else {
      newValues = [...currentValues, value];
    }
    
    handleFilterChange(field, newValues);
  };
  
  const handlePageChange = (page) => {
    setFilters(prev => ({
      ...prev,
      page
    }));
  };
  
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
    return date.toISOString().split('T')[0];
  };
  
  const formatNumber = (num) => {
    return new Intl.NumberFormat('en-IN').format(num);
  };
  
  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text).then(() => {
      // Optional: Show a brief success message
      console.log('Copied to clipboard:', text);
    }).catch(err => {
      console.error('Failed to copy:', err);
    });
  };
  
  const handleExport = async (format) => {
    try {
      // Get export info first
      const params = new URLSearchParams();
      if (filters.search) params.append('search', filters.search);
      if (filters.customerRegion.length) params.append('customerRegion', filters.customerRegion.join(','));
      if (filters.gender.length) params.append('gender', filters.gender.join(','));
      if (filters.productCategory.length) params.append('productCategory', filters.productCategory.join(','));
      if (filters.tags.length) params.append('tags', filters.tags.join(','));
      if (filters.paymentMethod.length) params.append('paymentMethod', filters.paymentMethod.join(','));
      if (filters.ageMin) params.append('ageMin', filters.ageMin);
      if (filters.ageMax) params.append('ageMax', filters.ageMax);
      if (filters.startDate) params.append('startDate', filters.startDate);
      if (filters.endDate) params.append('endDate', filters.endDate);
      
      const response = await fetch(`https://truestate-assignment-backend-1.onrender.com/api/sales/export/info?${params.toString()}`);
      const info = await response.json();
      
      if (confirm(`${info.message}\n\nProceed with ${format.toUpperCase()} export?`)) {
        exportSalesAPI(filters, format);
      }
    } catch (err) {
      console.error('Export info failed:', err);
      exportSalesAPI(filters, format);
    }
  };
  
  return (
    <div className="app-root">
      {/* LEFT SIDEBAR */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="sidebar-logo">V</div>
          <div>
            <div className="sidebar-title">Vault</div>
            <div className="sidebar-subtitle">Ananya Yadav</div>
          </div>
        </div>

        <div className="sidebar-section">
          <div className="sidebar-section-title">
            <img src={chartSquareIcon} alt="" className="sidebar-icon" />
            Dashboard
          </div>
          <button className="sidebar-item sidebar-item-active">Overview</button>
        </div>

        <button className="sidebar-section-item">
          <img src={profileIcon} alt="" className="sidebar-icon" />
          Nexus
        </button>

        <button className="sidebar-section-item">
          <img src={playCircleIcon} alt="" className="sidebar-icon" />
          Intake
        </button>

        <div className="sidebar-section">
          <div className="sidebar-section-title sidebar-dropdown" onClick={() => setServicesOpen(!servicesOpen)}>
            <div style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
              <img src={archiveIcon} alt="" className="sidebar-icon" />
              <span>Services</span>
            </div>
            <svg className="dropdown-arrow" style={{transform: servicesOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s'}} width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          {servicesOpen && (
            <>
              <button className="sidebar-item">
                <img src={playCircleIcon} alt="" className="sidebar-icon-small" />
                Pre-active
              </button>
              <button className="sidebar-item">
                <img src={archiveIcon} alt="" className="sidebar-icon-small" />
                Active
              </button>
              <button className="sidebar-item">
                <img src={closeCircleIcon} alt="" className="sidebar-icon-small" />
                Blocked
              </button>
              <button className="sidebar-item">
                <img src={tickCircleIcon} alt="" className="sidebar-icon-small" />
                Closed
              </button>
            </>
          )}
        </div>

        <div className="sidebar-section">
          <div className="sidebar-section-title sidebar-dropdown" onClick={() => setInvoicesOpen(!invoicesOpen)}>
            <div style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
              <img src={documentIcon} alt="" className="sidebar-icon" />
              <span>Invoices</span>
            </div>
            <svg className="dropdown-arrow" style={{transform: invoicesOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s'}} width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          {invoicesOpen && (
            <>
              <button className="sidebar-item sidebar-item-active">
                <img src={documentIcon} alt="" className="sidebar-icon-small" />
                Proforma Invoices
              </button>
              <button className="sidebar-item">
                <img src={documentIcon} alt="" className="sidebar-icon-small" />
                Final Invoices
              </button>
            </>
          )}
        </div>
      </aside>

      {/* RIGHT MAIN */}
      <div className="main">
        {/* TOP BAR */}
        <header className="topbar">
          <div>
            <h1 className="topbar-title">Sales Management System</h1>
           
          </div>

          <div className="topbar-search-wrapper">
            <img src={searchIcon} alt="Search" className="search-icon" />
            <input
              className="topbar-search-input"
              placeholder="Name, Phone no."
              value={filters.search}
              onChange={(e) => handleFilterChange('search', e.target.value)}
            />
          </div>
        </header>

        {/* CONTENT WRAPPER */}
        <div className="content">
          {/* FILTER + SUMMARY CARD AREA */}
          <div className="filters-card">
            <div className="filters-row">
              <button className="filter-icon-btn" onClick={() => {
                setFilters({
                  search: "",
                  customerRegion: [],
                  gender: [],
                  productCategory: [],
                  tags: [],
                  paymentMethod: [],
                  brand: [],
                  orderStatus: [],
                  ageRange: [],
                  ageMin: "",
                  ageMax: "",
                  startDate: "",
                  endDate: "",
                  sortBy: "date",
                  page: 1
                });
              }} title="Clear all filters">≡</button>

              <Filter 
                label="Customer Region" 
                options={metadata?.regions || []}
                selected={filters.customerRegion}
                onChange={(val) => handleMultiSelect('customerRegion', val)}
              />
              <Filter 
                label="Gender" 
                options={metadata?.genders || []}
                selected={filters.gender}
                onChange={(val) => handleMultiSelect('gender', val)}
              />
              <Filter 
                label="Age Range" 
                options={['18-25', '26-35', '36-45', '46-55', '56+']}
                selected={filters.ageRange}
                onChange={(val) => {
                  if (val === '__ALL__') {
                    setFilters(prev => ({
                      ...prev,
                      ageRange: [],
                      ageMin: '',
                      ageMax: '',
                      page: 1
                    }));
                  } else {
                    // Toggle selection
                    const currentRanges = filters.ageRange || [];
                    let newRanges;
                    if (currentRanges.includes(val)) {
                      newRanges = currentRanges.filter(v => v !== val);
                    } else {
                      newRanges = [...currentRanges, val];
                    }
                    
                    // Calculate combined min/max from all selected ranges
                    let minAge = '';
                    let maxAge = '';
                    
                    if (newRanges.length > 0) {
                      const allMins = [];
                      const allMaxs = [];
                      
                      newRanges.forEach(range => {
                        if (range === '18-25') { allMins.push(18); allMaxs.push(25); }
                        else if (range === '26-35') { allMins.push(26); allMaxs.push(35); }
                        else if (range === '36-45') { allMins.push(36); allMaxs.push(45); }
                        else if (range === '46-55') { allMins.push(46); allMaxs.push(55); }
                        else if (range === '56+') { allMins.push(56); allMaxs.push(999); }
                      });
                      
                      minAge = Math.min(...allMins).toString();
                      maxAge = allMaxs.includes(999) ? '' : Math.max(...allMaxs).toString();
                    }
                    
                    setFilters(prev => ({
                      ...prev,
                      ageRange: newRanges,
                      ageMin: minAge,
                      ageMax: maxAge,
                      page: 1
                    }));
                  }
                }}
              />
              <Filter 
                label="Product Category" 
                options={metadata?.categories || []}
                selected={filters.productCategory}
                onChange={(val) => handleMultiSelect('productCategory', val)}
              />
              <Filter 
                label="Tags" 
                options={metadata?.tags?.slice(0, 20) || []}
                selected={filters.tags}
                onChange={(val) => handleMultiSelect('tags', val)}
              />
              <div style={{flexBasis: '100%', height: '0'}}></div>
              <Filter 
                label="Payment Method" 
                options={metadata?.paymentMethods || []}
                selected={filters.paymentMethod}
                onChange={(val) => handleMultiSelect('paymentMethod', val)}
              />
              <Filter 
                label="Brand" 
                options={metadata?.brands?.slice(0, 20) || []}
                selected={filters.brand || []}
                onChange={(val) => handleMultiSelect('brand', val)}
              />
              <Filter 
                label="Order Status" 
                options={metadata?.orderStatuses || []}
                selected={filters.orderStatus || []}
                onChange={(val) => handleMultiSelect('orderStatus', val)}
              />

              {/* <div className="filter-date">
                <span className="filter-date-icon">📅</span>
                <span>Date</span>
                <input
                  type="date"
                  value={filters.startDate}
                  onChange={(e) => handleFilterChange('startDate', e.target.value)}
                  style={{border: 'none', background: 'transparent', marginLeft: '4px', fontSize: '11px', width: '100px'}}
                />
                {filters.startDate && filters.endDate && ' - '}
                {filters.endDate && (
                  <input
                    type="date"
                    value={filters.endDate}
                    onChange={(e) => handleFilterChange('endDate', e.target.value)}
                    style={{border: 'none', background: 'transparent', fontSize: '11px', width: '100px'}}
                  />
                )}
              </div> */}

              <div className="filter-sort">
                <span className="filter-sort-label">
                  Sort by: {filters.sortBy === 'date' ? 'Date (Newest first)' : filters.sortBy === 'quantity' ? 'Quantity' : 'Customer Name (A–Z)'}
                </span>
                <select 
                  className="filter-select-small" 
                  value={filters.sortBy}
                  onChange={(e) => handleFilterChange('sortBy', e.target.value)}
                >
                  <option value="date">Date (Newest first)</option>
                  <option value="quantity">Quantity</option>
                  <option value="name">Customer Name (A–Z)</option>
                </select>
              </div>
              
              <button 
                onClick={() => {
                  setViewMode(viewMode === "paginated" ? "full" : "paginated");
                  setFilters(prev => ({ ...prev, page: 1 }));
                }}
                className="filter-select-small"
                style={{marginLeft: '10px', cursor: 'pointer', fontWeight: '500', backgroundColor: viewMode === "full" ? '#24252E' : '#F3F3F3', color: viewMode === "full" ? '#ffffff' : '#252b3b'}}
                title="Toggle between paginated and full view"
              >
                {viewMode === "paginated" ? "📄 Full View" : "📑 Paginated"}
              </button>
              
              <button 
                onClick={() => handleExport('csv')}
                className="filter-select-small"
                style={{cursor: 'pointer', fontWeight: '500'}}
                title="Export current filtered data as CSV"
              >
                📥 CSV
              </button>
              <button 
                onClick={() => handleExport('xlsx')}
                className="filter-select-small"
                style={{cursor: 'pointer', fontWeight: '500'}}
                title="Export current filtered data as Excel"
              >
                📥 Excel
              </button>
            </div>

            {/* SUMMARY CARDS */}
            <div className="summary-row">
              <SummaryCard
                title="Total units sold"
                value={loading ? "..." : formatNumber(stats?.totalQuantity || 0)}
                extra="Last 24 hrs"
              />
              <SummaryCard
                title="Total Amount"
                value={loading ? "..." : formatCurrency(stats?.totalRevenue || 0)}
                extra={`(${formatNumber(stats?.totalOrders || 0)} SRs)`}
              />
              <SummaryCard
                title="Total Discount"
                value={loading ? "..." : `₹${formatNumber(Math.round(stats?.totalRevenue * (stats?.avgDiscount || 0) / 100) || 0)}`}
                extra={`(${formatNumber(stats?.totalOrders || 0)} SRs)`}
              />
            </div>
          </div>

          {/* TABLE */}
          <div className="table-card">
            <div className="table-header-title">
              {loading ? "Loading..." : error ? `Error: ${error}` : (
                <span>
                  Full table view ({pagination.total.toLocaleString()} records)
                  {performanceMetrics.responseTime && (
                    <span style={{marginLeft: '10px', fontSize: '10px', color: '#7a8194'}}>
                      ⚡ {performanceMetrics.responseTime} 
                      {performanceMetrics.cacheStatus && ` • ${performanceMetrics.cacheStatus}`}
                    </span>
                  )}
                </span>
              )}
            </div>
            <div className="table-wrapper">
              <table className="sales-table">
                <thead>
                  <tr>
                    <th>Transaction ID</th>
                    <th>Date</th>
                    <th>Customer ID</th>
                    <th>Customer name</th>
                    <th>Phone Number</th>
                    <th>Gender</th>
                    <th>Age</th>
                    <th>Product Category</th>
                    <th>Quantity</th>
                    <th>Total Amount</th>
                    <th>Customer region</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan="11" style={{textAlign: 'center', padding: '20px'}}>
                        Loading sales data...
                      </td>
                    </tr>
                  ) : error ? (
                    <tr>
                      <td colSpan="11" style={{textAlign: 'center', padding: '20px', color: 'red'}}>
                        {error}
                      </td>
                    </tr>
                  ) : salesData.length === 0 ? (
                    <tr>
                      <td colSpan="11" style={{textAlign: 'center', padding: '20px'}}>
                        No data found. Try adjusting your filters.
                      </td>
                    </tr>
                  ) : (
                    salesData.map((row, idx) => (
                      <tr key={row._id || idx}>
                        <td>{row["Transaction ID"]}</td>
                        <td>{formatDate(row["Date"])}</td>
                        <td className="bold-cell">{row["Customer ID"]}</td>
                        <td className="bold-cell">{row["Customer Name"]}</td>
                        <td>
                          <div style={{display: 'flex', alignItems: 'center', gap: '6px'}}>
                            <span>{row["Phone Number"]}</span>
                            <button 
                              onClick={() => copyToClipboard(row["Phone Number"])}
                              className="copy-btn"
                              title="Copy phone number"
                            >
                              <img src={copyIcon} alt="Copy" style={{width: '14px', height: '14px'}} />
                            </button>
                          </div>
                        </td>
                        <td className="bold-cell">{row["Gender"]}</td>
                        <td className="bold-cell">{row["Age"]}</td>
                        <td className="bold-cell">{row["Product Category"]}</td>
                        <td className="bold-cell">{String(row["Quantity"]).padStart(2, '0')}</td>
                        <td className="bold-cell">{formatCurrency(row["Final Amount"])}</td>
                        <td className="bold-cell">{row["Customer Region"]}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* PAGINATION */}
            {viewMode === "paginated" && (
              <div className="pagination">
                {Array.from({length: Math.min(6, pagination.totalPages)}, (_, i) => {
                  let pageNum;
                  if (pagination.totalPages <= 6) {
                    pageNum = i + 1;
                  } else if (pagination.page <= 3) {
                    pageNum = i + 1;
                  } else if (pagination.page >= pagination.totalPages - 2) {
                    pageNum = pagination.totalPages - 5 + i;
                  } else {
                    pageNum = pagination.page - 2 + i;
                  }
                  
                  if (pageNum < 1 || pageNum > pagination.totalPages) return null;
                  
                  return (
                    <button
                      key={pageNum}
                      onClick={() => handlePageChange(pageNum)}
                      className={
                        "page-btn" + (pageNum === pagination.page ? " page-btn-active" : "")
                      }
                    >
                      {pageNum}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function Filter({ label, options, selected, onChange }) {
  const getDisplayText = () => {
    if (!selected || selected.length === 0) {
      return "All";
    }
    if (selected.length === 1) {
      return selected[0];
    }
    return `${selected.length} selected`;
  };

  return (
    <>
      <span className="filter-label">{label}</span>
      <select 
        className="filter-select"
        onChange={(e) => onChange(e.target.value)}
        value=""
        style={{ 
          color: selected && selected.length > 0 ? '#24252E' : '#515162',
          fontWeight: selected && selected.length > 0 ? '500' : '400'
        }}
      >
        <option value="" disabled hidden>{getDisplayText()}</option>
        <option value="__ALL__">All</option>
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {selected && selected.includes(opt) ? "✓ " : ""}{opt}
          </option>
        ))}
      </select>
    </>
  );
}

function SummaryCard({ title, value, extra }) {
  return (
    <div className="summary-card">
      <div className="summary-title">{title}</div>
      <div className="summary-value">{value}</div>
      <div className="summary-extra">{extra}</div>
    </div>
  );
}

export default App;
