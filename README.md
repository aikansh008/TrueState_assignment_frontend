# Sales Management System - Frontend

A modern, high-performance React frontend for the TrueState Sales Management System, featuring advanced filtering, real-time search, data export, and comprehensive analytics.

![Dashboard Screenshot](https://private-user-images.githubusercontent.com/132533740/523615474-3c6b243b-4721-44c3-9db3-ea53481c84e8.png?jwt=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJnaXRodWIuY29tIiwiYXVkIjoicmF3LmdpdGh1YnVzZXJjb250ZW50LmNvbSIsImtleSI6ImtleTUiLCJleHAiOjE3NjUxNzYwNTYsIm5iZiI6MTc2NTE3NTc1NiwicGF0aCI6Ii8xMzI1MzM3NDAvNTIzNjE1NDc0LTNjNmIyNDNiLTQ3MjEtNDRjMy05ZGIzLWVhNTM0ODFjODRlOC5wbmc_WC1BbXotQWxnb3JpdGhtPUFXUzQtSE1BQy1TSEEyNTYmWC1BbXotQ3JlZGVudGlhbD1BS0lBVkNPRFlMU0E1M1BRSzRaQSUyRjIwMjUxMjA4JTJGdXMtZWFzdC0xJTJGczMlMkZhd3M0X3JlcXVlc3QmWC1BbXotRGF0ZT0yMDI1MTIwOFQwNjM1NTZaJlgtQW16LUV4cGlyZXM9MzAwJlgtQW16LVNpZ25hdHVyZT1iODAxYjE0OGI2ZjYwOWMxNmM0OThlNDBhNWYyNDkyYzRhZWVmMGEyYmRmM2FmNzg5NWI5YWVhMjU4MTQ0NjFkJlgtQW16LVNpZ25lZEhlYWRlcnM9aG9zdCJ9.XUCdW7SkENtp-O6kVorxUQeZr5j9uKK0OnYpNG0d2TI)

## 🚀 Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **CSS3** - Custom styling (no UI library dependencies)
- **IBM Plex Sans** - Typography
- **Fetch API** - HTTP client for backend communication

## 📋 Search Implementation Summary

Implemented full-text search with:
- **Fields**: Customer Name, Phone Number
- **Debouncing**: 500ms delay to optimize API calls and reduce server load
- **Case-Insensitive**: Uses regex-based search on backend
- **State Preservation**: Maintains active filters, sorting, and pagination during search
- **Real-time Updates**: Automatically triggers on text input with debounce

**Technical Approach**: Search query is sent as a URL parameter to the backend API, which performs case-insensitive regex matching on Customer Name and Phone Number fields using MongoDB's `$or` operator.

## 🔍 Filter Implementation Summary

Implemented multi-select filtering for 8 filter types:
- **Customer Region** - Multi-select dropdown
- **Gender** - Multi-select dropdown
- **Age Range** - Predefined ranges (18-25, 26-35, 36-45, 46-55, 56+)
- **Product Category** - Multi-select dropdown
- **Tags** - Multi-select dropdown (top 20)
- **Payment Method** - Multi-select dropdown
- **Brand** - Multi-select dropdown (top 20)
- **Order Status** - Multi-select dropdown

**Technical Approach**:
- Multi-select values stored as arrays in state
- Sent to backend as comma-separated strings
- Backend converts these to MongoDB `$in` queries with regex for case-insensitive matching
- Filters work independently and in combination
- "Clear All" button resets all filter states
- Filter state preserved during pagination

![Filters Screenshot](https://private-user-images.githubusercontent.com/132533740/523615473-53a6db27-0668-48c9-858c-baf33346904a.png?jwt=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJnaXRodWIuY29tIiwiYXVkIjoicmF3LmdpdGh1YnVzZXJjb250ZW50LmNvbSIsImtleSI6ImtleTUiLCJleHAiOjE3NjUxNzYwNTYsIm5iZiI6MTc2NTE3NTc1NiwicGF0aCI6Ii8xMzI1MzM3NDAvNTIzNjE1NDczLTUzYTZkYjI3LTA2NjgtNDhjOS04NThjLWJhZjMzMzQ2OTA0YS5wbmc_WC1BbXotQWxnb3JpdGhtPUFXUzQtSE1BQy1TSEEyNTYmWC1BbXotQ3JlZGVudGlhbD1BS0lBVkNPRFlMU0E1M1BRSzRaQSUyRjIwMjUxMjA4JTJGdXMtZWFzdC0xJTJGczMlMkZhd3M0X3JlcXVlc3QmWC1BbXotRGF0ZT0yMDI1MTIwOFQwNjM1NTZaJlgtQW16LUV4cGlyZXM9MzAwJlgtQW16LVNpZ25hdHVyZT02ZjE4ZTc4NWFlY2RiYzMxZDdiZTUwNGJjMmQ1ZmZkYmMyN2JjMzQ0Y2FlYjIxYTI0OTZmNTllMjc2ZmVhMmMyJlgtQW16LVNpZ25lZEhlYWRlcnM9aG9zdCJ9.fr1HQxfPI-McqjNm-L2ccswAHY-zcMPF4Fcp8OCzZFk)

## 📊 Sorting Implementation Summary

Implemented sorting for 3 criteria:
- **Date (Newest First)** - Default sort, descending order
- **Quantity** - Ascending order
- **Customer Name (A–Z)** - Alphabetical ascending

**Technical Approach**:
- Sort parameter sent to backend API
- Backend uses MongoDB `.sort()` method
- Sorting preserved during search, filter, and pagination operations
- UI displays current sort selection in dropdown

## 📄 Pagination Implementation Summary

Implemented robust pagination system:
- **Page Size**: Fixed at 10 records per page (as per assignment requirement)
- **Smart Navigation**: Shows up to 6 page buttons with intelligent positioning
- **State Management**: Preserves search, filters, and sorting across page changes
- **Total Records Display**: Shows total count in table header
- **Performance**: Efficient database queries with skip/limit

**Technical Approach**:
- Backend enforces `limit = 10` records per page
- Frontend tracks current page in state
- API returns pagination metadata: `page`, `limit`, `total`, `totalPages`
- Page changes reset to page 1 when filters or search changes
- Visual pagination controls centered with active page highlighted

![Pagination Screenshot](https://private-user-images.githubusercontent.com/132533740/523615476-43a6d76d-d744-464c-bd69-36865082612e.png?jwt=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJnaXRodWIuY29tIiwiYXVkIjoicmF3LmdpdGh1YnVzZXJjb250ZW50LmNvbSIsImtleSI6ImtleTUiLCJleHAiOjE3NjUxNzYwNTYsIm5iZiI6MTc2NTE3NTc1NiwicGF0aCI6Ii8xMzI1MzM3NDAvNTIzNjE1NDc2LTQzYTZkNzZkLWQ3NDQtNDY0Yy1iZDY5LTM2ODY1MDgyNjEyZS5wbmc_WC1BbXotQWxnb3JpdGhtPUFXUzQtSE1BQy1TSEEyNTYmWC1BbXotQ3JlZGVudGlhbD1BS0lBVkNPRFlMU0E1M1BRSzRaQSUyRjIwMjUxMjA4JTJGdXMtZWFzdC0xJTJGczMlMkZhd3M0X3JlcXVlc3QmWC1BbXotRGF0ZT0yMDI1MTIwOFQwNjM1NTZaJlgtQW16LUV4cGlyZXM9MzAwJlgtQW16LVNpZ25hdHVyZT1jZGU2MzY4YmNlY2NiYjI1MzlmY2MzYmU0YmQ1MzdiY2EyMjhlYWY0OGEyODljNTFhNjM3MWQ0NTFiOWVhZjA3JlgtQW16LVNpZ25lZEhlYWRlcnM9aG9zdCJ9.mzG-TAM2sWofaplfeARA_0NdwqSnfBisiIyMbMsK75Y)

## ✨ Additional Features Implemented

### 1. Full View Mode
- **Toggle Button**: Switch between paginated and full view
- **Parallel Loading**: Fetches multiple pages simultaneously (up to 1000 records)
- **Dynamic UI**: Hides pagination controls in full view mode
- **Visual Indicator**: Button highlights when active

![Full View Screenshot](https://private-user-images.githubusercontent.com/132533740/523615480-99f4407f-b9dd-4561-8d6e-9e51eb783ed1.png?jwt=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJnaXRodWIuY29tIiwiYXVkIjoicmF3LmdpdGh1YnVzZXJjb250ZW50LmNvbSIsImtleSI6ImtleTUiLCJleHAiOjE3NjUxNzYwNTYsIm5iZiI6MTc2NTE3NTc1NiwicGF0aCI6Ii8xMzI1MzM3NDAvNTIzNjE1NDgwLTk5ZjQ0MDdmLWI5ZGQtNDU2MS04ZDZlLTllNTFlYjc4M2VkMS5wbmc_WC1BbXotQWxnb3JpdGhtPUFXUzQtSE1BQy1TSEEyNTYmWC1BbXotQ3JlZGVudGlhbD1BS0lBVkNPRFlMU0E1M1BRSzRaQSUyRjIwMjUxMjA4JTJGdXMtZWFzdC0xJTJGczMlMkZhd3M0X3JlcXVlc3QmWC1BbXotRGF0ZT0yMDI1MTIwOFQwNjM1NTZaJlgtQW16LUV4cGlyZXM9MzAwJlgtQW16LVNpZ25hdHVyZT0xYWVmOTVjYzBhOGY2NThhOGY1OTg1OWQ3MDRlNTEyYjczYjIzMWI0NDJlNTRmOTMwNGM4MzVjZWJhMTljODBkJlgtQW16LVNpZ25lZEhlYWRlcnM9aG9zdCJ9.cjxt9XbrQU4w3EDTPLkMoek-Gapq11YkmuzUlr3fW1c)

### 2. Data Export
- **CSV Export**: Download filtered data in CSV format
- **Excel Export**: Download filtered data in XLSX format
- **Preview Dialog**: Shows record count before export
- **Current Filters Applied**: Exports only the filtered/searched data

![Export Screenshot](https://private-user-images.githubusercontent.com/132533740/523616743-d6db80c7-a981-46c0-a4d9-80b66eb5d3d1.png?jwt=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJnaXRodWIuY29tIiwiYXVkIjoicmF3LmdpdGh1YnVzZXJjb250ZW50LmNvbSIsImtleSI6ImtleTUiLCJleHAiOjE3NjUxNzYzMjAsIm5iZiI6MTc2NTE3NjAyMCwicGF0aCI6Ii8xMzI1MzM3NDAvNTIzNjE2NzQzLWQ2ZGI4MGM3LWE5ODEtNDZjMC1hNGQ5LTgwYjY2ZWI1ZDNkMS5wbmc_WC1BbXotQWxnb3JpdGhtPUFXUzQtSE1BQy1TSEEyNTYmWC1BbXotQ3JlZGVudGlhbD1BS0lBVkNPRFlMU0E1M1BRSzRaQSUyRjIwMjUxMjA4JTJGdXMtZWFzdC0xJTJGczMlMkZhd3M0X3JlcXVlc3QmWC1BbXotRGF0ZT0yMDI1MTIwOFQwNjQwMjBaJlgtQW16LUV4cGlyZXM9MzAwJlgtQW16LVNpZ25hdHVyZT1iZTNhYjkxNjA0Y2M4Y2MyNzAwZGRiMTE2N2RmYzZiNzg1NmYzNWFhOTY5NDAwMGY0YmRjYzc0YzcyNjMyNDJlJlgtQW16LVNpZ25lZEhlYWRlcnM9aG9zdCJ9.VOF_M1KZwBRr1ZK6AdK0cAPlsoF8vavd3akxtgkeDk8)

### 3. Copy to Clipboard
- **Phone Number Copy**: One-click copy button next to each phone number
- **Custom Icon**: Uses copy.png from assets folder
- **Visual Feedback**: Hover effect and opacity transition
- **Native Clipboard API**: Browser-native functionality


### 4. Performance Metrics Display
- **Response Time**: Shows API response time in milliseconds
- **Cache Status**: Displays HIT/MISS from Redis cache
- **Real-time Updates**: Updates with each data fetch
- **Compact Display**: Shown in table header with lightning icon

![Performance Metrics Screenshot](https://private-user-images.githubusercontent.com/132533740/523617382-a9a617c7-2a9e-4e9f-9cde-4e08c4fa6414.png?jwt=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJnaXRodWIuY29tIiwiYXVkIjoicmF3LmdpdGh1YnVzZXJjb250ZW50LmNvbSIsImtleSI6ImtleTUiLCJleHAiOjE3NjUxNzY0NTMsIm5iZiI6MTc2NTE3NjE1MywicGF0aCI6Ii8xMzI1MzM3NDAvNTIzNjE3MzgyLWE5YTYxN2M3LTJhOWUtNGU5Zi05Y2RlLTRlMDhjNGZhNjQxNC5wbmc_WC1BbXotQWxnb3JpdGhtPUFXUzQtSE1BQy1TSEEyNTYmWC1BbXotQ3JlZGVudGlhbD1BS0lBVkNPRFlMU0E1M1BRSzRaQSUyRjIwMjUxMjA4JTJGdXMtZWFzdC0xJTJGczMlMkZhd3M0X3JlcXVlc3QmWC1BbXotRGF0ZT0yMDI1MTIwOFQwNjQyMzNaJlgtQW16LUV4cGlyZXM9MzAwJlgtQW16LVNpZ25hdHVyZT1kZGQyNjI4OTI2OTE4NzZiMzY4NWY4ZDM5NjczZjU5OGM4OWRmNmEzZjkzZDI2NTJlYmU5MzMwYTAyY2ViNzMwJlgtQW16LVNpZ25lZEhlYWRlcnM9aG9zdCJ9.5SkhWe9RasF-57vay7bXxJYkS3u9-zTFpNBuX_06DiQ)

### 5. Summary Statistics Cards
- **Total Units Sold**: Sum of all quantities
- **Total Amount**: Total revenue with currency formatting
- **Total Discount**: Calculated discount amount
- **Live Updates**: Automatically updates based on filters
- **Record Count**: Shows number of sales records in calculation

![Summary Cards Screenshot](https://private-user-images.githubusercontent.com/132533740/523615473-53a6db27-0668-48c9-858c-baf33346904a.png?jwt=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJnaXRodWIuY29tIiwiYXVkIjoicmF3LmdpdGh1YnVzZXJjb250ZW50LmNvbSIsImtleSI6ImtleTUiLCJleHAiOjE3NjUxNzY0OTQsIm5iZiI6MTc2NTE3NjE5NCwicGF0aCI6Ii8xMzI1MzM3NDAvNTIzNjE1NDczLTUzYTZkYjI3LTA2NjgtNDhjOS04NThjLWJhZjMzMzQ2OTA0YS5wbmc_WC1BbXotQWxnb3JpdGhtPUFXUzQtSE1BQy1TSEEyNTYmWC1BbXotQ3JlZGVudGlhbD1BS0lBVkNPRFlMU0E1M1BRSzRaQSUyRjIwMjUxMjA4JTJGdXMtZWFzdC0xJTJGczMlMkZhd3M0X3JlcXVlc3QmWC1BbXotRGF0ZT0yMDI1MTIwOFQwNjQzMTRaJlgtQW16LUV4cGlyZXM9MzAwJlgtQW16LVNpZ25hdHVyZT0yZTQ3NDk1YzE3ZjhlODBmZTFmNmE0ZGZjYTY0N2I4Yzc1NjU5YTM2Nzc5M2MxNjNlNGI3MDIyYmQ0NWQ3NWE3JlgtQW16LVNpZ25lZEhlYWRlcnM9aG9zdCJ9.Doz7FpV7qFUYyIo_j_mhKIKhPTYm7903jBIfh74cVEQ)

### 6. Advanced UI/UX
- **IBM Plex Sans Typography**: Professional font family
- **Custom Color Scheme**: #F3F3F3 (backgrounds), #515162 (text), #CFDBE8 (borders)
- **Responsive Layout**: Clean, organized filter row with line breaks
- **Bold Data Cells**: Enhanced readability with font-weight 500 for key fields
- **Hover Effects**: Table row highlighting for better scanning
- **Centered Pagination**: Improved visual balance

## 📁 Project Structure

```
frontend/
├── src/
│   ├── App.jsx              # Main application component with all logic
│   ├── App.css              # Global styles and component styling
│   ├── main.jsx             # Application entry point
│   ├── index.css            # Base CSS reset and body styles
│   ├── assets/
│   │   ├── copy.png         # Copy icon for phone numbers
│   │   └── react.svg        # React logo
│   └── services/
│       └── api.js           # API service layer (fetchSales, fetchMetadata, etc.)
├── public/                  # Static assets
├── package.json             # Dependencies and scripts
├── vite.config.js           # Vite configuration
└── README.md                # This file
```

## 🎯 Component Architecture

### Main Component (App.jsx)
- **State Management**: React hooks for filters, salesData, metadata, stats, pagination, loading, error
- **Effect Hooks**: Auto-fetch data on filter/viewMode changes
- **Event Handlers**: handleFilterChange, handleMultiSelect, handlePageChange, copyToClipboard, handleExport
- **Sub-components**: Filter, SummaryCard (defined inline)

### API Service (services/api.js)
- **fetchSales**: Get paginated sales data with all filters
- **fetchMetadata**: Get filter options (regions, genders, categories, etc.)
- **fetchStats**: Get summary statistics
- **exportSales**: Download CSV/Excel export
- **getExportInfo**: Preview export record count

## 🎨 Design Specifications

### Color Palette
- **Background**: `#f5f6fb` - Main app background
- **Dropdown Background**: `#F3F3F3` - Filter selects and buttons
- **Table Header**: `#F3F3F3` - Column headers background
- **Text**: `#515162` - Primary text color
- **Borders**: `#CFDBE8` (summary cards), `#e4e6ee` (tables), `#d3d7e5` (inputs)
- **Active Button**: `#24252E` - Pagination active state
- **Hover**: `#27327a` - Interactive elements

### Typography
- **Font Family**: "IBM Plex Sans", system-ui, -apple-system, sans-serif
- **Table Headers**: 400 weight, 11px size
- **Table Data**: 11px size, 400 weight (normal), 500 weight (bold cells)
- **Labels**: 11px, 500 weight
- **Summary Values**: 17px, 700 weight

### Layout
- **Sidebar**: 220px width, navigation elements
- **Topbar**: 56px height, search and title
- **Filters Row**: Flexbox with wrap, 8px gap, line break before Payment Method
- **Table**: 100% width, horizontal scroll support
- **Pagination**: Centered, 6 visible buttons max

## 🔌 API Integration

### Base URL
```
https://truestate-assignment-backend-1.onrender.com
```

### Endpoints
- `GET /api/sales` - Fetch paginated sales data
- `GET /api/sales/metadata` - Fetch filter dropdown options
- `GET /api/sales/stats` - Fetch summary statistics
- `GET /api/sales/export/info` - Preview export count
- `GET /api/sales/export?format=csv|xlsx` - Download export

### Query Parameters Example
```javascript
{
  page: 1,
  search: "John",
  customerRegion: "North,South",
  gender: "Male,Female",
  productCategory: "Electronics",
  tags: "premium,organic",
  paymentMethod: "Credit Card",
  brand: "BrandName",
  orderStatus: "Completed",
  ageMin: 25,
  ageMax: 45,
  sortBy: "date"
}
```

## 🔧 Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```
   
   Application will open at `http://localhost:5173`

4. **Build for production**
   ```bash
   npm run build
   ```
   
   Production files will be in `dist/` folder

## 🎮 Usage Guide

### Basic Operations
1. **Search**: Type customer name or phone number in top search bar
2. **Filter**: Select values from dropdown filters (multiple selections supported)
3. **Sort**: Choose sort criteria from "Sort by" dropdown
4. **Paginate**: Click page numbers to navigate through records
5. **Clear Filters**: Click hamburger menu button (≡) to reset all filters

### Advanced Operations
1. **Full View**: Click "📄 Full View" button to load all matching records
2. **Export**: Click "📥 CSV" or "📥 Excel" to download filtered data
3. **Copy Phone**: Click copy icon (📋) next to any phone number
4. **View Stats**: Check summary cards for total units, amount, and discount

## 📊 Performance Optimizations

- **Search Debouncing**: 500ms delay prevents excessive API calls
- **Parallel Page Fetching**: Full view loads multiple pages simultaneously
- **React State Management**: Efficient re-rendering with hooks
- **Backend Caching**: Redis cache support (HIT/MISS displayed)
- **Pagination**: Only 10 records loaded at a time by default

## ✅ Assignment Requirements Checklist

### Functional Requirements
- ✅ **Search**: Customer Name, Phone Number (case-insensitive, performant)
- ✅ **Multi-Select Filters**: Customer Region, Gender, Age Range, Product Category, Tags, Payment Method, Brand, Order Status
- ✅ **Sorting**: Date (Newest First), Quantity, Customer Name (A–Z)
- ✅ **Pagination**: 10 items per page with Next/Previous navigation
- ✅ **State Preservation**: All operations maintain search/filter/sort state

### UI Requirements
- ✅ **Search Bar**: Top-right in header
- ✅ **Filter Panel**: Below header with 8 filter types
- ✅ **Transaction Table**: Clean grid with all required fields
- ✅ **Sorting Dropdown**: Integrated in filter row
- ✅ **Pagination Controls**: Centered below table

### Engineering Requirements
- ✅ **Clear Separation**: Frontend/backend responsibilities separated
- ✅ **Clean Code**: Readable, maintainable, modular
- ✅ **State Management**: Predictable React hooks
- ✅ **No Duplicate Logic**: Single source of truth for filters/sorting
- ✅ **Best Practices**: Modern React patterns, proper component structure

### Edge Cases Handled
- ✅ **No search results**: "No data found" message displayed
- ✅ **Conflicting filters**: Backend handles multiple filter combinations
- ✅ **Invalid ranges**: Age ranges predefined, backend validates
- ✅ **Large filter combinations**: All 8 filters work together
- ✅ **Missing fields**: Proper null/undefined handling

## 📝 Additional Notes

- Backend enforces 10 records per page as per assignment requirement
- Full view mode limited to 1000 records for performance
- All filters support case-insensitive matching via backend regex
- Phone number copy uses native Clipboard API (requires HTTPS in production)
- Date range filter UI prepared but commented out (can be enabled)

## 📸 Screenshots Placeholder

Replace the placeholder comments in the README with actual screenshot URLs:

1. **Dashboard Overview** - Main interface with all components
2. **Filter System** - All 8 filters in action
3. **Full View Mode** - Toggle and full data display
4. **Export Preview** - Confirmation dialog
5. **Summary Cards** - Statistics display
6. **Copy Feature** - Phone number copy icon
7. **Pagination** - Page navigation controls
8. **Performance Metrics** - Response time and cache status

## 🤝 Contributing

This is an assignment project. For production use:
1. Fork the repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Open Pull Request

## 📄 License

This project is part of the TruEstate SDE Intern Assignment.

---

**Developed with ⚡ React + Vite**
