# AI Product Assistant (MERN + MCP)

AI Product Assistant is a portfolio-ready demo that shows how a Model Context Protocol (MCP) server can sit beside a standard MERN application and expose safe product tools for AI models.

The project includes:

- A React frontend for browsing products
- An Express API for CRUD and search operations
- A MongoDB database accessed through Mongoose
- A dedicated MCP server that exposes product tools to AI clients

## Folder Structure

```text
ai-product-assistant-mcp
│
├── server
│   ├── config
│   │   └── db.js
│   │
│   ├── models
│   │   └── Product.js
│   │
│   ├── controllers
│   │   └── productController.js
│   │
│   ├── routes
│   │   └── productRoutes.js
│   │
│   ├── server.js
│   └── package.json
│
├── mcp-server
│   ├── tools
│   │   └── productTools.js
│   │
│   ├── config
│   │   └── db.js
│   │
│   ├── server.js
│   └── package.json
│
├── client
│   ├── src
│   │   ├── components
│   │   │   └── ProductCard.jsx
│   │   │
│   │   ├── pages
│   │   │   ├── Home.jsx
│   │   │   └── ProductDetails.jsx
│   │   │
│   │   ├── services
│   │   │   └── api.js
│   │   │
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── index.html
│   └── package.json
│
└── README.md
```

## Architecture

### React Frontend

The frontend is built with React and Vite. It shows a searchable product grid on the home page and a product details page for a single product.

### Express Backend

The backend exposes REST APIs under `/api/products`:

- `POST /api/products` creates a product
- `GET /api/products` returns all products
- `GET /api/products/:id` returns one product
- `GET /api/products/search?q=keyword` searches products by name
- `PUT /api/products/:id` updates a product
- `DELETE /api/products/:id` deletes a product

### MongoDB Database

MongoDB stores product data with the following fields:

- `name`
- `price`
- `description`
- `category`
- `stock`
- `createdAt`

### MCP Server For AI Tools

The MCP server connects to the same MongoDB database and exposes tools that an AI model can call:

- `getProducts`
- `getProductById`
- `searchProducts`
- `createProduct`

This makes the backend AI-accessible without exposing direct database logic to the frontend.

## How To Run

### 1. Start MongoDB

Make sure MongoDB is running locally on:

```bash
mongodb://127.0.0.1:27017/ai-product-assistant
```

If you want to use another database URL, set `MONGO_URI` before starting the backend and MCP server.

### 2. Install Dependencies

Install packages in each project folder:

```bash
cd server
npm install
```

```bash
cd mcp-server
npm install
```

```bash
cd client
npm install
```

### 3. Run The Backend

```bash
cd server
npm run dev
```

The Express backend starts on:

```bash
http://localhost:5000
```

### 4. Run The MCP Server

```bash
cd mcp-server
npm start
```

The MCP server runs over stdio, which is the common transport used by MCP-compatible AI clients.

### 5. Run The Frontend

```bash
cd client
npm run dev
```

Vite will print the local frontend URL, usually:

```bash
http://localhost:5173
```

## Example Product Payload

Use this payload when testing the backend:

```json
{
  "name": "Wireless Headphones",
  "price": 149.99,
  "description": "Comfortable over-ear headphones with noise cancellation.",
  "category": "Audio",
  "stock": 20
}
```

## MCP Tool Notes

The MCP server uses:

- The official `@modelcontextprotocol/sdk`
- `zod` for validating tool inputs
- Shared MongoDB data via the same `Product` model used by the backend

This makes the project a clean demonstration of how AI tools can read from and write to the same business data used by a MERN application.
# aiproductassistanrmcp
