const API_BASE_URL = 'https://truestate-assignment-backend-1.onrender.com/api';

/**
 * Fetch sales data with filters, search, sorting, and pagination
 */
export async function fetchSales(params = {}) {
  const queryParams = new URLSearchParams();
  
  // Pagination
  if (params.page) queryParams.append('page', params.page);
  
  // Search
  if (params.search) queryParams.append('search', params.search);
  
  // Filters
  if (params.customerRegion && params.customerRegion.length > 0) {
    queryParams.append('customerRegion', params.customerRegion.join(','));
  }
  if (params.gender && params.gender.length > 0) {
    queryParams.append('gender', params.gender.join(','));
  }
  if (params.productCategory && params.productCategory.length > 0) {
    queryParams.append('productCategory', params.productCategory.join(','));
  }
  if (params.tags && params.tags.length > 0) {
    queryParams.append('tags', params.tags.join(','));
  }
  if (params.paymentMethod && params.paymentMethod.length > 0) {
    queryParams.append('paymentMethod', params.paymentMethod.join(','));
  }
  if (params.brand && params.brand.length > 0) {
    queryParams.append('brand', params.brand.join(','));
  }
  if (params.orderStatus && params.orderStatus.length > 0) {
    queryParams.append('orderStatus', params.orderStatus.join(','));
  }
  if (params.deliveryType && params.deliveryType.length > 0) {
    queryParams.append('deliveryType', params.deliveryType.join(','));
  }
  if (params.customerType && params.customerType.length > 0) {
    queryParams.append('customerType', params.customerType.join(','));
  }
  
  // Age range
  if (params.ageMin) queryParams.append('ageMin', params.ageMin);
  if (params.ageMax) queryParams.append('ageMax', params.ageMax);
  
  // Date range
  if (params.startDate) queryParams.append('startDate', params.startDate);
  if (params.endDate) queryParams.append('endDate', params.endDate);
  
  // Sorting
  if (params.sortBy) queryParams.append('sortBy', params.sortBy);
  
  const url = `${API_BASE_URL}/sales?${queryParams.toString()}`;
  const response = await fetch(url);
  
  if (!response.ok) {
    throw new Error(`Failed to fetch sales: ${response.statusText}`);
  }
  
  return response.json();
}

/**
 * Fetch metadata (regions, categories, genders, brands, tags, etc.)
 */
export async function fetchMetadata() {
  const response = await fetch(`${API_BASE_URL}/sales/metadata`);
  
  if (!response.ok) {
    throw new Error(`Failed to fetch metadata: ${response.statusText}`);
  }
  
  return response.json();
}

/**
 * Fetch sales statistics (total revenue, orders, avg order value, etc.)
 */
export async function fetchStats() {
  const response = await fetch(`${API_BASE_URL}/sales/stats`);
  
  if (!response.ok) {
    throw new Error(`Failed to fetch stats: ${response.statusText}`);
  }
  
  return response.json();
}

/**
 * Get export info (how many records will be exported)
 */
export async function getExportInfo(params = {}) {
  const queryParams = new URLSearchParams();
  
  // Add all filter params
  if (params.search) queryParams.append('search', params.search);
  if (params.customerRegion && params.customerRegion.length > 0) {
    queryParams.append('customerRegion', params.customerRegion.join(','));
  }
  if (params.gender && params.gender.length > 0) {
    queryParams.append('gender', params.gender.join(','));
  }
  if (params.productCategory && params.productCategory.length > 0) {
    queryParams.append('productCategory', params.productCategory.join(','));
  }
  if (params.tags && params.tags.length > 0) {
    queryParams.append('tags', params.tags.join(','));
  }
  if (params.ageMin) queryParams.append('ageMin', params.ageMin);
  if (params.ageMax) queryParams.append('ageMax', params.ageMax);
  if (params.startDate) queryParams.append('startDate', params.startDate);
  if (params.endDate) queryParams.append('endDate', params.endDate);
  
  const url = `${API_BASE_URL}/sales/export/info?${queryParams.toString()}`;
  const response = await fetch(url);
  
  if (!response.ok) {
    throw new Error(`Failed to fetch export info: ${response.statusText}`);
  }
  
  return response.json();
}

/**
 * Export sales data as CSV or Excel
 */
export function exportSales(params = {}, format = 'csv') {
  const queryParams = new URLSearchParams();
  
  queryParams.append('format', format);
  queryParams.append('limit', params.limit || 10000);
  
  // Add all filter params
  if (params.search) queryParams.append('search', params.search);
  if (params.customerRegion && params.customerRegion.length > 0) {
    queryParams.append('customerRegion', params.customerRegion.join(','));
  }
  if (params.gender && params.gender.length > 0) {
    queryParams.append('gender', params.gender.join(','));
  }
  if (params.productCategory && params.productCategory.length > 0) {
    queryParams.append('productCategory', params.productCategory.join(','));
  }
  if (params.tags && params.tags.length > 0) {
    queryParams.append('tags', params.tags.join(','));
  }
  if (params.ageMin) queryParams.append('ageMin', params.ageMin);
  if (params.ageMax) queryParams.append('ageMax', params.ageMax);
  if (params.startDate) queryParams.append('startDate', params.startDate);
  if (params.endDate) queryParams.append('endDate', params.endDate);
  if (params.sortBy) queryParams.append('sortBy', params.sortBy);
  
  const url = `${API_BASE_URL}/sales/export?${queryParams.toString()}`;
  
  // Open in new window to trigger download
  window.open(url, '_blank');
}

/**
 * Check API health
 */
export async function checkHealth() {
  const response = await fetch(`${API_BASE_URL}/health`);
  
  if (!response.ok) {
    throw new Error(`Health check failed: ${response.statusText}`);
  }
  
  return response.json();
}

/**
 * Get filter summary (alternative to metadata)
 */
export async function fetchFiltersSummary() {
  const response = await fetch(`${API_BASE_URL}/filters/summary`);
  
  if (!response.ok) {
    throw new Error(`Failed to fetch filters summary: ${response.statusText}`);
  }
  
  return response.json();
}
