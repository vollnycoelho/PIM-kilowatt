const wooService = require("../services/woocommerceService");

const listProducts = async (req, res) => {
  const result = await wooService.getAllProducts(req.query);
  if (!result.success) return res.status(500).json({ error: result.error });
  res.json({ count: result.data.length, products: result.data });
};

const getProduct = async (req, res) => {
  const result = await wooService.getProductById(req.params.id);
  if (!result.success) return res.status(404).json({ error: result.error });
  res.json(result.data);
};

const createProduct = async (req, res) => {
  const { name, sku, regular_price, description } = req.body;
  if (!name || !sku || !regular_price)
    return res.status(400).json({ error: "name, sku, and regular_price are required" });
  const result = await wooService.createProduct({
    name, sku,
    regular_price: String(regular_price),
    description: description || "",
    status: "publish"
  });
  if (!result.success) return res.status(500).json({ error: result.error });
  res.status(201).json(result.data);
};

const updateProduct = async (req, res) => {
  const result = await wooService.updateProduct(req.params.id, req.body);
  if (!result.success) return res.status(500).json({ error: result.error });
  res.json(result.data);
};

const deleteProduct = async (req, res) => {
  const result = await wooService.deleteProduct(req.params.id);
  if (!result.success) return res.status(500).json({ error: result.error });
  res.json({ message: "Product deleted" });
};

const syncProducts = async (req, res) => {
  const { products } = req.body;
  if (!products || !Array.isArray(products))
    return res.status(400).json({ error: "products array is required" });
  const result = await wooService.syncProducts(products);
  res.json(result.data);
};

module.exports = { listProducts, getProduct, createProduct, updateProduct, deleteProduct, syncProducts };