const dotenv = require("dotenv");
const { McpServer } = require("@modelcontextprotocol/sdk/server/mcp.js");
const {
  StdioServerTransport,
} = require("@modelcontextprotocol/sdk/server/stdio.js");
const connectDB = require("./config/db");
const registerProductTools = require("./tools/productTools");

dotenv.config();

const startServer = async () => {
  await connectDB();

  const server = new McpServer({
    name: "ai-product-assistant-mcp",
    version: "1.0.0",
  });

  registerProductTools(server);

  const transport = new StdioServerTransport();
  await server.connect(transport);

  console.log("MCP server is running over stdio");
};

startServer().catch((error) => {
  console.error("Failed to start MCP server:", error);
  process.exit(1);
});
