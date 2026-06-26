export const mockCategories = [
  { id: 1, name: 'Electronics', parent: null, confidence: 0.98 },
  { id: 2, name: 'Computers', parent: 'Electronics', confidence: 0.95 },
  { id: 3, name: 'Laptop', parent: 'Computers', confidence: 0.92 },
  { id: 4, name: 'Gaming Laptop', parent: 'Laptop', confidence: 0.88 },
  { id: 5, name: 'Business Laptop', parent: 'Laptop', confidence: 0.85 },
  { id: 6, name: 'Ultrabook', parent: 'Laptop', confidence: 0.82 },
  { id: 7, name: 'Peripherals', parent: 'Electronics', confidence: 0.90 },
  { id: 8, name: 'Keyboard', parent: 'Peripherals', confidence: 0.87 },
  { id: 9, name: 'Monitor', parent: 'Peripherals', confidence: 0.85 },
  { id: 10, name: 'Furniture', parent: null, confidence: 0.95 },
];

export const mockBrands = [
  { id: 1, name: 'Dell', productLines: ['Latitude', 'Inspiron', 'Precision', 'Vostro', 'XPS'], confidence: 0.97 },
  { id: 2, name: 'HP', productLines: ['Pavilion', 'EliteBook', 'ProBook', 'Envy'], confidence: 0.96 },
  { id: 3, name: 'Apple', productLines: ['MacBook Air', 'MacBook Pro', 'iMac'], confidence: 0.99 },
  { id: 4, name: 'Lenovo', productLines: ['ThinkPad', 'IdeaPad', 'Yoga'], confidence: 0.94 },
  { id: 5, name: 'Asus', productLines: ['ZenBook', 'VivoBook', 'ROG'], confidence: 0.91 },
];

export const mockSKUPatterns = [
  { series: 'DEL-LAP', lastNumber: 154, brand: 'Dell', category: 'Laptop' },
  { series: 'DEL-ACC', lastNumber: 87, brand: 'Dell', category: 'Peripherals' },
  { series: 'HP-LAP', lastNumber: 92, brand: 'HP', category: 'Laptop' },
  { series: 'APL-MBP', lastNumber: 203, brand: 'Apple', category: 'Laptop' },
  { series: 'APL-MBA', lastNumber: 156, brand: 'Apple', category: 'Laptop' },
];

export const mockSuppliers = [
  { id: 1, name: 'Dell India Pvt Ltd', gstin: '27AABCD1234E1Z5', confidence: 0.95 },
  { id: 2, name: 'Tech Data Distribution', gstin: '27ABCDE5678F2Z6', confidence: 0.88 },
  { id: 3, name: 'Ingram Micro India', gstin: '27ABCDEF9012G3Z7', confidence: 0.85 },
  { id: 4, name: 'Redington India Ltd', gstin: '27ABCDG3456H4Z8', confidence: 0.82 },
];

export const mockWarehouses = [
  { id: 1, name: 'Noida WH-01', location: 'Noida, UP', confidence: 0.95 },
  { id: 2, name: 'Mumbai WH-02', location: 'Mumbai, MH', confidence: 0.93 },
  { id: 3, name: 'Bangalore WH-03', location: 'Bangalore, KA', confidence: 0.91 },
];

export const mockCustomers = [
  { id: 1, name: 'Amazon India', type: 'Corporate', confidence: 0.97 },
  { id: 2, name: 'Infosys Ltd', type: 'Corporate', confidence: 0.95 },
  { id: 3, name: 'HCL Technologies', type: 'Corporate', confidence: 0.94 },
  { id: 4, name: 'TCS', type: 'Corporate', confidence: 0.93 },
  { id: 5, name: 'Flipkart', type: 'Corporate', confidence: 0.92 },
];
