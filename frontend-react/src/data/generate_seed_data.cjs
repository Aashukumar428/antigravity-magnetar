const fs = require('fs');

const categories = ['Sports', 'Electronics', 'Services', 'Stationery', 'Furniture', 'IT Equipment', 'Industrial', 'Medical'];
const brands = ['Nivia', 'Cosco', 'Yonex', 'SG', 'SS', 'Dell', 'HP', 'Lenovo', 'Samsung', 'Generic'];
const warehouses = ['Main Warehouse', 'Store Warehouse', 'Branch Warehouse', 'Transit Warehouse'];
const servicesList = ['Installation', 'Repair', 'Training', 'AMC', 'Consultation', 'Freight', 'Delivery', 'Maintenance'];
const gstSlabs = [0, 5, 12, 18, 28];

const items = [];
let idCounter = 1;

// Helpers
const randomFrom = (arr) => arr[Math.floor(Math.random() * arr.length)];
const randomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const generateItemCode = (prefix) => `${prefix}-${String(idCounter).padStart(4, '0')}`;

// Requirements
let counters = {
  goods: 0,
  services: 0,
  active: 0,
  inactive: 0,
  draft: 0,
  discontinued: 0,
  healthy: 0,
  lowStock: 0,
  outOfStock: 0,
  negativeStock: 0,
  deadStock: 0,
  topSelling: 0,
  gst: { 0:0, 5:0, 12:0, 18:0, 28:0 }
};

// Generate 40 Services
for (let i = 0; i < 40; i++) {
  const isDraft = counters.draft < 2;
  const isInactive = !isDraft && counters.inactive < 5;
  const isDisc = !isDraft && !isInactive && counters.discontinued < 3;
  const status = isDraft ? 'DRAFT' : (isInactive ? 'INACTIVE' : (isDisc ? 'DISCONTINUED' : 'ACTIVE'));
  
  if (status === 'ACTIVE') counters.active++;
  else if (status === 'INACTIVE') counters.inactive++;
  else if (status === 'DRAFT') counters.draft++;
  else counters.discontinued++;

  let gst = 18;
  if (counters.gst[0] < 2) gst = 0;
  else if (counters.gst[5] < 5) gst = 5;
  else if (counters.gst[12] < 10) gst = 12;
  else if (counters.gst[28] < 5) gst = 28;
  counters.gst[gst]++;

  const serviceName = randomFrom(servicesList) + " " + randomFrom(['Basic', 'Premium', 'Pro', 'Standard', 'Enterprise', 'Pack']);
  
  items.push({
    item_id: idCounter,
    item_type: 'SERVICE',
    item_name: serviceName,
    sku: generateItemCode('SRV'),
    item_code: `CODE${idCounter}`,
    category_name: 'Services',
    brand_name: '-',
    unit_short_name: 'NOS',
    gst_rate_override: gst,
    current_stock: 0,
    available_stock: 0,
    cost_price: null,
    selling_price: randomInt(500, 5000),
    mrp: randomInt(600, 6000),
    inventory_value: null,
    status: status,
    is_top_selling: false,
    is_dead_stock: false
  });
  idCounter++;
  counters.services++;
}

// Generate 220 Goods
for (let i = 0; i < 220; i++) {
  const isDraft = counters.draft < 12; // 2 from services, 10 from goods
  const isInactive = !isDraft && counters.inactive < 25; // 5 from services, 20 from goods
  const isDisc = !isDraft && !isInactive && counters.discontinued < 13; // 3 from services, 10 goods
  const status = isDraft ? 'DRAFT' : (isInactive ? 'INACTIVE' : (isDisc ? 'DISCONTINUED' : 'ACTIVE'));

  if (status === 'ACTIVE') counters.active++;
  else if (status === 'INACTIVE') counters.inactive++;
  else if (status === 'DRAFT') counters.draft++;
  else counters.discontinued++;

  let currentStock = 0;
  let reorder = 50;
  
  let isNegative = counters.negativeStock < 5;
  let isOut = !isNegative && counters.outOfStock < 15;
  let isLow = !isNegative && !isOut && counters.lowStock < 30;
  let isHealthy = !isNegative && !isOut && !isLow && counters.healthy < 100;
  
  if (isNegative) {
    currentStock = randomInt(-20, -1);
    counters.negativeStock++;
  } else if (isOut) {
    currentStock = 0;
    counters.outOfStock++;
  } else if (isLow) {
    currentStock = randomInt(1, 49);
    counters.lowStock++;
  } else if (isHealthy) {
    currentStock = randomInt(51, 500);
    counters.healthy++;
  } else {
    currentStock = randomInt(50, 100); // Default remaining
  }

  let isDead = counters.deadStock < 20;
  if (isDead) counters.deadStock++;
  let isTop = !isDead && counters.topSelling < 15;
  if (isTop) counters.topSelling++;

  let gst = 18;
  if (counters.gst[0] < 10) gst = 0;
  else if (counters.gst[5] < 40) gst = 5;
  else if (counters.gst[12] < 50) gst = 12;
  else if (counters.gst[28] < 40) gst = 28;
  counters.gst[gst]++;

  let cat = randomFrom(categories.filter(c => c !== 'Services'));
  let brand = randomFrom(brands);
  let name = `${brand} ${cat} ${randomFrom(['Pro', 'Max', 'Ultra', 'Standard', 'Basic', 'Lite', 'Edition', 'V2', 'X'])} ${randomInt(100,999)}`;
  
  // Tricky Search Names logic
  if (i === 10) name = "Nivia Basketball";
  if (i === 11) name = "Nivia Basketball Pro";
  if (i === 12) name = "Nivia Basketball Premium";
  if (i === 13) name = "Basketball Nivia Orange";

  let cost = randomInt(100, 10000);

  items.push({
    item_id: idCounter,
    item_type: 'GOODS',
    item_name: name,
    sku: generateItemCode('ITM'),
    item_code: `CODE${idCounter}`,
    category_name: cat,
    brand_name: brand,
    unit_short_name: randomFrom(['PCS', 'BOX', 'KGS', 'MTRS']),
    gst_rate_override: gst,
    current_stock: currentStock,
    available_stock: currentStock - randomInt(0, Math.max(0, currentStock - 10)), // Reserved stock logic
    cost_price: cost,
    selling_price: Math.round(cost * 1.3),
    mrp: Math.round(cost * 1.5),
    inventory_value: currentStock > 0 ? currentStock * cost : 0,
    status: status,
    is_top_selling: isTop,
    is_dead_stock: isDead
  });
  idCounter++;
}

const jsContent = `// Auto-generated 260 Item Golden Dataset for UI Testing
export const mockItems = ${JSON.stringify(items, null, 2)};
`;

fs.writeFileSync('/Users/rajkumar/Downloads/Antigravity Projects/BusinessBuddy/frontend-react/src/data/mockItems.js', jsContent);
console.log('Successfully generated mockItems.js with 260 items!');
