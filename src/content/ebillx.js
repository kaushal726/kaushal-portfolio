// Facts about e-BillX, all read from its backend source. Change them only when that code changes.

export const smallNumbers = ["92 endpoints", "17 collections", "34 indexes", "138 tests"];

export const systemLayers = [
  {
    title: "In the browser",
    icon: "home",
    parts: [
      {
        name: "Screens",
        detail: "React 19 and TypeScript, with Chakra UI for the components. Built together with a teammate.",
      },
      {
        name: "Server data",
        detail: "React Query fetches, caches and refetches, so no screen keeps its own stale copy.",
      },
      {
        name: "Local state",
        detail: "Redux Toolkit holds only what the server doesn’t know: the open drawer, the profile, the layout.",
      },
    ],
  },
  {
    title: "Before any module",
    icon: "shield",
    parts: [
      {
        name: "Rate limit",
        detail:
          "300 requests a minute for each login. Sign-in and password reset allow ten wrong tries in 15 minutes, which makes guessing slow.",
      },
      {
        name: "Headers",
        detail: "Helmet sets the security headers and hpp drops repeated query parameters.",
      },
      {
        name: "Gzip",
        detail: "Every response is compressed, which matters on a shop’s phone connection.",
      },
      {
        name: "Origins",
        detail:
          "Only listed websites may call the API with cookies. The list lives in the environment, not in the code.",
      },
      {
        name: "Identity",
        detail:
          "A signed token (JWT) in an httpOnly, Secure cookie, tied to a session in the database. End the session and that login stops working at once.",
      },
      {
        name: "Plan check",
        detail: "An expired subscription stops here, before any business code runs.",
      },
    ],
  },
  {
    title: "The modular monolith",
    icon: "hexagon",
    parts: [
      {
        name: "12 modules",
        detail:
          "Products, sales, purchases, payments and eight more. Each has its own routes and controller, and all of them sit behind the same gate.",
      },
      {
        name: "PDF invoices",
        detail: "Drawn on the server with PDFKit, straight from the saved bill.",
      },
      {
        name: "Excel",
        detail:
          "Seven modules import and export. A file is read in its own thread, so a big or broken one can’t hold up other shops.",
      },
      {
        name: "Email",
        detail: "Password codes go out through Resend: six digits, ten minutes, five tries.",
      },
      {
        name: "Scheduled jobs",
        detail:
          "An outside scheduler calls a protected endpoint, so jobs still run when a sleeping server has to wake up.",
      },
    ],
  },
  {
    title: "The database",
    icon: "database",
    parts: [
      {
        name: "MongoDB",
        detail: "17 collections. Items live inside their bill, because a bill is always read whole.",
      },
      {
        name: "Transactions",
        detail: "Every write that touches money or stock uses one: sales, purchases, payments and stock corrections.",
      },
      {
        name: "Expiring codes",
        detail:
          "A password reset code is good for ten minutes and a login for five days. After that the database deletes them by itself, using a TTL index.",
      },
    ],
  },
];

export const methodCounts = [
  { method: "GET", count: 48 },
  { method: "POST", count: 26 },
  { method: "PATCH", count: 9 },
  { method: "DELETE", count: 9 },
];

export const endpointGroups = [
  {
    name: "Sales",
    endpoints: [
      { method: "POST", path: "/sale/create" },
      { method: "GET", path: "/sale/list" },
      { method: "GET", path: "/sale/next-invoice-number" },
      { method: "GET", path: "/sale/staff-incentive-summary" },
      { method: "GET", path: "/sale/staff-incentive/:staffId" },
      { method: "GET", path: "/sale/:saleId" },
      { method: "PUT", path: "/sale/update/:saleId" },
      { method: "DELETE", path: "/sale/delete/:saleId" },
      { method: "GET", path: "/sale/:saleId/invoice" },
    ],
  },
  {
    name: "Purchases",
    endpoints: [
      { method: "POST", path: "/purchase/create" },
      { method: "GET", path: "/purchase/list" },
      { method: "GET", path: "/purchase/export" },
      { method: "GET", path: "/purchase/template/sample" },
      { method: "POST", path: "/purchase/import" },
      { method: "GET", path: "/purchase/:purchaseId/invoice" },
      { method: "GET", path: "/purchase/:purchaseId" },
      { method: "PATCH", path: "/purchase/update/:purchaseId" },
      { method: "DELETE", path: "/purchase/delete/:purchaseId" },
    ],
  },
  {
    name: "Products",
    endpoints: [
      { method: "POST", path: "/products/createProduct" },
      { method: "GET", path: "/products/getProducts" },
      { method: "GET", path: "/products/analytics" },
      { method: "GET", path: "/products/search" },
      { method: "GET", path: "/products/export" },
      { method: "GET", path: "/products/template/sample" },
      { method: "POST", path: "/products/import" },
      { method: "PATCH", path: "/products/updateProduct/:productId" },
      { method: "DELETE", path: "/products/deleteProduct/:productId" },
    ],
  },
  {
    name: "Payments",
    endpoints: [
      { method: "POST", path: "/payment/create" },
      { method: "GET", path: "/payment/analytics" },
      { method: "GET", path: "/payment/summary" },
      { method: "GET", path: "/payment/dues" },
      { method: "GET", path: "/payment/ledger" },
      { method: "GET", path: "/payment/list" },
      { method: "GET", path: "/payment/:paymentId" },
      { method: "DELETE", path: "/payment/delete/:paymentId" },
    ],
  },
  {
    name: "Customers",
    endpoints: [
      { method: "POST", path: "/customers/createCustomer" },
      { method: "GET", path: "/customers/getCustomer" },
      { method: "GET", path: "/customers/search" },
      { method: "GET", path: "/customers/export" },
      { method: "GET", path: "/customers/template/sample" },
      { method: "POST", path: "/customers/import" },
      { method: "PATCH", path: "/customers/updateCustomer/:customerId" },
      { method: "DELETE", path: "/customers/deleteCustomer/:customerId" },
    ],
  },
  {
    name: "Suppliers",
    endpoints: [
      { method: "POST", path: "/supplier/create" },
      { method: "GET", path: "/supplier/list" },
      { method: "GET", path: "/supplier/export" },
      { method: "GET", path: "/supplier/template/sample" },
      { method: "POST", path: "/supplier/import" },
      { method: "PATCH", path: "/supplier/update/:supplierId" },
      { method: "DELETE", path: "/supplier/delete/:supplierId" },
    ],
  },
  {
    name: "Stock history",
    endpoints: [
      { method: "GET", path: "/stock-history/list" },
      { method: "GET", path: "/stock-history/product/:productId" },
      { method: "POST", path: "/stock-history/adjust" },
    ],
  },
  {
    name: "Categories",
    endpoints: [
      { method: "POST", path: "/category/create" },
      { method: "GET", path: "/category/list" },
      { method: "GET", path: "/category/search" },
      { method: "GET", path: "/category/template/sample" },
      { method: "GET", path: "/category/export" },
      { method: "POST", path: "/category/import" },
      { method: "PATCH", path: "/category/update/:categoryId" },
      { method: "DELETE", path: "/category/delete/:categoryId" },
    ],
  },
  {
    name: "Brands",
    endpoints: [
      { method: "POST", path: "/brand/create" },
      { method: "GET", path: "/brand/list" },
      { method: "GET", path: "/brand/search" },
      { method: "GET", path: "/brand/template/sample" },
      { method: "GET", path: "/brand/export" },
      { method: "POST", path: "/brand/import" },
      { method: "PATCH", path: "/brand/update/:brandId" },
      { method: "DELETE", path: "/brand/delete/:brandId" },
    ],
  },
  {
    name: "Staff",
    endpoints: [
      { method: "POST", path: "/staff/create" },
      { method: "GET", path: "/staff/list" },
      { method: "GET", path: "/staff/template/sample" },
      { method: "GET", path: "/staff/export" },
      { method: "POST", path: "/staff/import" },
      { method: "PATCH", path: "/staff/update/:staffId" },
      { method: "DELETE", path: "/staff/delete/:staffId" },
    ],
  },
  {
    name: "Attendance",
    endpoints: [
      { method: "POST", path: "/attendance/mark" },
      { method: "POST", path: "/attendance/mark-bulk" },
      { method: "GET", path: "/attendance/date" },
      { method: "GET", path: "/attendance/staff/:staffId" },
      { method: "GET", path: "/attendance/weekly-salary" },
      { method: "GET", path: "/attendance/monthly-salary" },
    ],
  },
  { name: "Dashboard", endpoints: [{ method: "GET", path: "/dashboard/stats" }] },
  {
    name: "Sign in",
    endpoints: [
      { method: "POST", path: "/auth/login" },
      { method: "POST", path: "/auth/signup" },
      { method: "POST", path: "/auth/logout" },
      { method: "POST", path: "/auth/forgot-password/request" },
      { method: "POST", path: "/auth/forgot-password/reset" },
      { method: "GET", path: "/auth/view" },
      { method: "PUT", path: "/auth/edit" },
    ],
  },
];

// `references` lists the collections this one points to.
export const collections = [
  {
    name: "admins",
    summary: "One shop: owner, GSTIN, bank accounts",
    references: [],
    indexes: [{ fields: "emailId", note: "unique" }],
  },
  {
    name: "sales",
    summary: "A bill with its items and tax inside",
    references: ["admins", "customers", "products", "staff"],
    indexes: [
      { fields: "adminId, invoiceNumber", note: "unique" },
      { fields: "adminId, saleDate", note: "" },
      { fields: "adminId, customerId, saleDate", note: "" },
    ],
  },
  {
    name: "purchases",
    summary: "Goods in, with items inside",
    references: ["admins", "suppliers", "products"],
    indexes: [
      { fields: "adminId, invoiceNumber", note: "unique" },
      { fields: "adminId, purchaseDate", note: "" },
      { fields: "adminId, supplierId, purchaseDate", note: "" },
    ],
  },
  {
    name: "products",
    summary: "Price, stock, GST and unit",
    references: ["admins", "suppliers", "categories", "brands"],
    indexes: [
      { fields: "adminId, name", note: "" },
      { fields: "adminId, categoryId", note: "" },
      { fields: "adminId, supplierId", note: "" },
      { fields: "adminId, brandId", note: "" },
      { fields: "adminId", note: "" },
    ],
  },
  {
    name: "suppliers",
    summary: "Contacts and what the shop owes",
    references: ["admins"],
    indexes: [
      { fields: "adminId, mobileNumber", note: "unique" },
      { fields: "adminId", note: "" },
    ],
  },
  {
    name: "customers",
    summary: "Contacts and what they owe",
    references: ["admins"],
    indexes: [
      { fields: "adminId, mobileNumber", note: "unique" },
      { fields: "adminId", note: "" },
    ],
  },
  {
    name: "payments",
    summary: "Money in or out, split by mode",
    references: ["admins", "suppliers", "customers"],
    indexes: [{ fields: "adminId, paymentDate", note: "" }],
  },
  {
    name: "categories",
    summary: "Grouping for products",
    references: ["admins"],
    indexes: [
      { fields: "adminId, name", note: "unique" },
      { fields: "adminId", note: "" },
    ],
  },
  {
    name: "brands",
    summary: "Brand names, once per shop",
    references: ["admins"],
    indexes: [
      { fields: "adminId, name", note: "unique" },
      { fields: "adminId", note: "" },
    ],
  },
  {
    name: "staff",
    summary: "Role, salary and joining date",
    references: ["admins"],
    indexes: [{ fields: "adminId, mobileNumber", note: "unique" }],
  },
  {
    name: "attendances",
    summary: "One row per person per day",
    references: ["admins", "staff"],
    indexes: [{ fields: "adminId, staffId, date", note: "unique" }],
  },
  {
    name: "stockhistories",
    summary: "Every movement and what caused it",
    references: ["admins", "products"],
    indexes: [
      { fields: "adminId, createdAt", note: "" },
      { fields: "adminId, productId, createdAt", note: "" },
    ],
  },
  {
    name: "counters",
    summary: "The next bill number, per financial year",
    references: ["admins"],
    indexes: [{ fields: "adminId, type, financialYear", note: "unique" }],
  },
  {
    name: "subscriptions",
    summary: "Plan status and expiry",
    references: ["admins"],
    indexes: [
      { fields: "merchantId", note: "unique" },
      { fields: "expiresAt", note: "" },
    ],
  },
  {
    name: "passwordresets",
    summary: "Short-lived codes",
    references: [],
    indexes: [
      { fields: "emailId", note: "unique" },
      { fields: "expiresAt", note: "deletes itself" },
    ],
  },
  {
    name: "sessions",
    summary: "One login on one device",
    references: ["admins"],
    indexes: [
      { fields: "adminId", note: "" },
      { fields: "expiresAt", note: "deletes itself" },
    ],
  },
  {
    name: "savedrequests",
    summary: "Saves already done, so none happens twice",
    references: ["admins"],
    indexes: [
      { fields: "adminId, key", note: "unique" },
      { fields: "createdAt", note: "deletes itself" },
    ],
  },
];

export const PLANNED = "Planned";

export const scalingStages = [
  {
    name: "Today",
    icon: "check",
    status: "Built",
    title: "One API, one database",
    reason:
      "Logins are kept in the database, not in server memory. So the API can already be copied without anyone being signed out.",
    changes: [
      "Shop id first in every compound index",
      "Date indexes on bills, payments and stock",
      "Reports kept until the shop changes something",
      "Bills that collide are tried again",
    ],
  },
  {
    name: "More shops",
    icon: "home",
    status: "Planned",
    title: "Copies of the API, one shared memory",
    reason: "Rate limits are counted inside one process today. With three copies, each would count alone.",
    changes: [
      "A load balancer over several API copies",
      "Redis for shared rate limits",
      "Redis for the kept reports too",
    ],
  },
  {
    name: "Long history",
    icon: "database",
    status: "Planned",
    title: "Reports stop slowing the counter",
    reason:
      "After years of bills, reports compete with someone waiting to pay, and the last pages of a long list get slow.",
    changes: ["A read replica for reports", "Cursor pages in place of skip and limit"],
  },
  {
    name: "Rush hour",
    icon: "wave",
    status: "Planned",
    title: "Slow work moves out of the way",
    reason: "PDFs, Excel exports and emails run on the same server as the sale. At the busiest hour they should not.",
    changes: ["A queue for PDFs, Excel and email", "Workers of their own to empty it"],
  },
  {
    name: "Past one machine",
    icon: "flow",
    status: "Planned",
    title: "Split by shop",
    reason: "When one database is not enough, the shop id is already the natural place to cut.",
    changes: [
      "Shard on the shop id",
      "Bills, stock and dues already carry it",
      "A bill’s transaction stays inside one shard",
    ],
  },
];

// `from` is the index of the scaling stage in which a part first appears.
export const systemParts = [
  { name: "Browsers", from: 0, span: "1/-1" },
  { name: "Load balancer", from: 1, span: "1/-1" },
  { name: "API", from: 0 },
  { name: "API copy", from: 1 },
  { name: "API copy", from: 1 },
  { name: "Worker", from: 3 },
  { name: "Redis", from: 1, span: "span 2" },
  { name: "Queue", from: 3, span: "span 2" },
  { name: "MongoDB", from: 0 },
  { name: "Read replica", from: 2 },
  { name: "Shard 2", from: 4 },
  { name: "Shard 3", from: 4 },
];
