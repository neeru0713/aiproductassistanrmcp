const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const productRoutes = require("./routes/productRoutes");

dotenv.config();
connectDB();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/", (_req, res) => {
  res.json({ message: "AI Product Assistant backend is running" });
});

app.use("/api/products", productRoutes);

app.listen(PORT, () => {
  console.log(`Backend server running on port ${PORT}`);
});
