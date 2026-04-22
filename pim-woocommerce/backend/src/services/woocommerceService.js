const WooCommerceRestApi = require("@woocommerce/woocommerce-rest-api").default;
require("dotenv").config();

const wooApi = new WooCommerceRestApi({
  url: process.env.WC_URL,
  consumerKey: process.env.WC_CONSUMER_KEY,
  consumerSecret: process.env.WC_CONSUMER_SECRET,
  version: "wc/v3",
  verifySsl: false
});

const getAllProducts = async (params = {}) => {
  try {
    const response = await wooApi.get("products", { per_page: 100, ...params });
    return { success: true, data: response.data };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

const getProductById = async (id) => {
  try {
    const response = await wooApi.get(`products/${id}`);
    return { success: true, data: response.data };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

const createProduct = async (productData) => {
  try {
    const response = await wooApi.post("products", productData);
    return { success: true, data: response.data };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

const updateProduct = async (id, productData) => {
  try {
    const response = await wooApi.put(`products/${id}`, productData);
    return { success: true, data: response.data };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

const deleteProduct = async (id) => {
  try {
    const response = await wooApi.delete(`products/${id}`, { force: true });
    return { success: true, data: response.data };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

const syncProducts = async (externalProducts) => {
  const results = { created: [], updated: [], failed: [] };
  for (const product of externalProducts) {
    try {
      const existing = await wooApi.get("products", { sku: product.sku });
      if (existing.data.length > 0) {
        const updated = await wooApi.put(`products/${existing.data[0].id}`, product);
        results.updated.push(updated.data);
      } else {
        const created = await wooApi.post("products", product);
        results.created.push(created.data);
      }
    } catch (error) {
      results.failed.push({ sku: product.sku, error: error.message });
    }
  }
  return { success: true, data: results };
};

module.exports = { getAllProducts, getProductById, createProduct, updateProduct, deleteProduct, syncProducts };