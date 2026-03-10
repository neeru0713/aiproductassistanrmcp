const { z } = require("zod");
const Product = require("../../server/models/Product");

const toToolResult = (message, data) => ({
  content: [
    {
      type: "text",
      text: JSON.stringify({ message, data }, null, 2),
    },
  ],
});

/**
 * Register all product-related MCP tools.
 */
const registerProductTools = (server) => {
  server.registerTool(
    "getProducts",
    {
      description: "Get all products from the MongoDB product catalog",
      inputSchema: {},
    },
    async () => {
      const products = await Product.find().sort({ createdAt: -1 }).lean();
      return toToolResult("Products fetched successfully", products);
    }
  );

  server.registerTool(
    "getProductById",
    {
      description: "Get product details by MongoDB product id",
      inputSchema: {
        id: z.string().min(1, "Product id is required"),
      },
    },
    async ({ id }) => {
      const product = await Product.findById(id).lean();

      if (!product) {
        return toToolResult("Product not found", null);
      }

      return toToolResult("Product fetched successfully", product);
    }
  );

  server.registerTool(
    "searchProducts",
    {
      description: "Search products by product name keyword",
      inputSchema: {
        keyword: z.string().min(1, "Keyword is required"),
      },
    },
    async ({ keyword }) => {
      const products = await Product.find({
        name: { $regex: keyword, $options: "i" },
      })
        .sort({ createdAt: -1 })
        .lean();

      return toToolResult("Search completed successfully", products);
    }
  );

  server.registerTool(
    "createProduct",
    {
      description: "Create a new product in the MongoDB database",
      inputSchema: {
        name: z.string().min(2, "Name must be at least 2 characters"),
        price: z.number().min(0, "Price must be 0 or more"),
        description: z
          .string()
          .min(5, "Description must be at least 5 characters"),
        category: z.string().min(2, "Category must be at least 2 characters"),
        stock: z.number().int().min(0, "Stock must be 0 or more"),
      },
    },
    async ({ name, price, description, category, stock }) => {
      const product = await Product.create({
        name,
        price,
        description,
        category,
        stock,
      });

      return toToolResult("Product created successfully", product.toObject());
    }
  );
};

module.exports = registerProductTools;
