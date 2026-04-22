// import { useState, useEffect, useCallback } from "react";
// import axios from "axios";

// const API = "http://localhost:5000/api";

// const style = document.createElement("style");
// style.textContent = `
//   @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

//   * { margin: 0; padding: 0; box-sizing: border-box; }

//   :root {
//     --bg: #0a0a0f;
//     --surface: #111118;
//     --card: #16161f;
//     --border: rgba(255,255,255,0.07);
//     --accent: #7c3aed;
//     --accent2: #06b6d4;
//     --accent3: #f59e0b;
//     --danger: #ef4444;
//     --success: #10b981;
//     --text: #f1f5f9;
//     --muted: #64748b;
//   }

//   body {
//     background: var(--bg);
//     font-family: 'DM Sans', sans-serif;
//     color: var(--text);
//     min-height: 100vh;
//     overflow-x: hidden;
//   }

//   body::before {
//     content: '';
//     position: fixed;
//     top: -40%;
//     left: -20%;
//     width: 600px;
//     height: 600px;
//     background: radial-gradient(circle, rgba(124,58,237,0.15) 0%, transparent 70%);
//     pointer-events: none;
//     z-index: 0;
//     animation: drift 8s ease-in-out infinite alternate;
//   }

//   body::after {
//     content: '';
//     position: fixed;
//     bottom: -30%;
//     right: -10%;
//     width: 500px;
//     height: 500px;
//     background: radial-gradient(circle, rgba(6,182,212,0.1) 0%, transparent 70%);
//     pointer-events: none;
//     z-index: 0;
//     animation: drift 10s ease-in-out infinite alternate-reverse;
//   }

//   @keyframes drift {
//     from { transform: translate(0, 0) scale(1); }
//     to { transform: translate(40px, 30px) scale(1.1); }
//   }

//   @keyframes fadeInUp {
//     from { opacity: 0; transform: translateY(24px); }
//     to { opacity: 1; transform: translateY(0); }
//   }

//   @keyframes fadeIn {
//     from { opacity: 0; }
//     to { opacity: 1; }
//   }

//   @keyframes pulse-ring {
//     0% { box-shadow: 0 0 0 0 rgba(124,58,237,0.4); }
//     70% { box-shadow: 0 0 0 10px rgba(124,58,237,0); }
//     100% { box-shadow: 0 0 0 0 rgba(124,58,237,0); }
//   }

//   @keyframes shimmer {
//     0% { background-position: -200% 0; }
//     100% { background-position: 200% 0; }
//   }

//   @keyframes spin {
//     to { transform: rotate(360deg); }
//   }

//   @keyframes slideDown {
//     from { opacity: 0; transform: translateY(-16px); }
//     to { opacity: 1; transform: translateY(0); }
//   }

//   @keyframes rowIn {
//     from { opacity: 0; transform: translateX(-12px); }
//     to { opacity: 1; transform: translateX(0); }
//   }

//   .app-wrap {
//     position: relative;
//     z-index: 1;
//     max-width: 1100px;
//     margin: 0 auto;
//     padding: 40px 24px;
//     animation: fadeIn 0.5s ease;
//   }

//   /* ── Header ── */
//   .header {
//     display: flex;
//     justify-content: space-between;
//     align-items: center;
//     margin-bottom: 40px;
//     animation: fadeInUp 0.6s ease both;
//   }

//   .header-logo {
//     display: flex;
//     align-items: center;
//     gap: 14px;
//   }

//   .logo-icon {
//     width: 48px; height: 48px;
//     background: linear-gradient(135deg, var(--accent), var(--accent2));
//     border-radius: 14px;
//     display: flex; align-items: center; justify-content: center;
//     font-size: 22px;
//     animation: pulse-ring 2.5s infinite;
//     flex-shrink: 0;
//   }

//   .logo-title {
//     font-family: 'Syne', sans-serif;
//     font-size: 26px;
//     font-weight: 800;
//     background: linear-gradient(90deg, #fff, var(--accent2));
//     -webkit-background-clip: text;
//     -webkit-text-fill-color: transparent;
//     background-clip: text;
//   }

//   .logo-sub {
//     font-size: 12px;
//     color: var(--muted);
//     margin-top: 2px;
//     letter-spacing: 0.05em;
//     text-transform: uppercase;
//   }

//   .header-actions { display: flex; gap: 10px; }

//   /* ── Buttons ── */
//   .btn {
//     font-family: 'DM Sans', sans-serif;
//     font-weight: 500;
//     font-size: 14px;
//     border: none;
//     border-radius: 10px;
//     padding: 10px 18px;
//     cursor: pointer;
//     transition: all 0.2s ease;
//     display: flex; align-items: center; gap: 7px;
//   }

//   .btn:hover { transform: translateY(-2px); filter: brightness(1.15); }
//   .btn:active { transform: scale(0.97); }

//   .btn-primary {
//     background: linear-gradient(135deg, var(--accent), #6d28d9);
//     color: white;
//     box-shadow: 0 4px 20px rgba(124,58,237,0.35);
//   }

//   .btn-cyan {
//     background: linear-gradient(135deg, var(--accent2), #0891b2);
//     color: white;
//     box-shadow: 0 4px 20px rgba(6,182,212,0.3);
//   }

//   .btn-ghost {
//     background: var(--card);
//     color: var(--muted);
//     border: 1px solid var(--border);
//   }

//   .btn-ghost:hover { color: var(--text); }

//   .btn-danger {
//     background: rgba(239,68,68,0.15);
//     color: #f87171;
//     border: 1px solid rgba(239,68,68,0.2);
//   }

//   .btn-danger:hover { background: rgba(239,68,68,0.25); }

//   .btn-edit {
//     background: rgba(124,58,237,0.15);
//     color: #a78bfa;
//     border: 1px solid rgba(124,58,237,0.2);
//   }

//   .btn-edit:hover { background: rgba(124,58,237,0.25); }

//   .btn:disabled { opacity: 0.5; cursor: not-allowed; transform: none; }

//   /* ── Toast ── */
//   .toast {
//     position: fixed;
//     top: 24px; right: 24px;
//     z-index: 999;
//     padding: 14px 20px;
//     border-radius: 12px;
//     font-size: 14px;
//     font-weight: 500;
//     display: flex; align-items: center; gap: 10px;
//     animation: slideDown 0.3s ease;
//     backdrop-filter: blur(12px);
//     max-width: 340px;
//     box-shadow: 0 8px 32px rgba(0,0,0,0.4);
//   }

//   .toast-success {
//     background: rgba(16,185,129,0.15);
//     border: 1px solid rgba(16,185,129,0.3);
//     color: #6ee7b7;
//   }

//   .toast-error {
//     background: rgba(239,68,68,0.15);
//     border: 1px solid rgba(239,68,68,0.3);
//     color: #fca5a5;
//   }

//   /* ── Stats ── */
//   .stats-grid {
//     display: grid;
//     grid-template-columns: repeat(3, 1fr);
//     gap: 16px;
//     margin-bottom: 28px;
//     animation: fadeInUp 0.6s 0.1s ease both;
//   }

//   .stat-card {
//     background: var(--card);
//     border: 1px solid var(--border);
//     border-radius: 16px;
//     padding: 22px;
//     position: relative;
//     overflow: hidden;
//     transition: transform 0.2s, border-color 0.2s;
//   }

//   .stat-card:hover { transform: translateY(-3px); border-color: rgba(255,255,255,0.14); }

//   .stat-card::before {
//     content: '';
//     position: absolute;
//     top: 0; left: 0; right: 0;
//     height: 2px;
//   }

//   .stat-card:nth-child(1)::before { background: linear-gradient(90deg, var(--accent), var(--accent2)); }
//   .stat-card:nth-child(2)::before { background: linear-gradient(90deg, var(--success), #34d399); }
//   .stat-card:nth-child(3)::before { background: linear-gradient(90deg, var(--accent3), #fbbf24); }

//   .stat-label {
//     font-size: 12px;
//     color: var(--muted);
//     text-transform: uppercase;
//     letter-spacing: 0.08em;
//     margin-bottom: 10px;
//   }

//   .stat-value {
//     font-family: 'Syne', sans-serif;
//     font-size: 38px;
//     font-weight: 800;
//     line-height: 1;
//   }

//   .stat-card:nth-child(1) .stat-value { color: var(--accent2); }
//   .stat-card:nth-child(2) .stat-value { color: var(--success); }
//   .stat-card:nth-child(3) .stat-value { color: var(--accent3); }

//   .stat-icon {
//     position: absolute;
//     right: 18px; top: 18px;
//     font-size: 28px;
//     opacity: 0.2;
//   }

//   /* ── Form ── */
//   .form-panel {
//     background: var(--card);
//     border: 1px solid var(--border);
//     border-radius: 18px;
//     padding: 28px;
//     margin-bottom: 28px;
//     animation: slideDown 0.35s ease;
//   }

//   .form-title {
//     font-family: 'Syne', sans-serif;
//     font-size: 18px;
//     font-weight: 700;
//     margin-bottom: 20px;
//     display: flex; align-items: center; gap: 8px;
//   }

//   .form-grid {
//     display: grid;
//     grid-template-columns: 1fr 1fr;
//     gap: 14px;
//     margin-bottom: 20px;
//   }

//   .input-wrap { display: flex; flex-direction: column; gap: 6px; }
//   .input-label { font-size: 12px; color: var(--muted); text-transform: uppercase; letter-spacing: 0.07em; }

//   .input {
//     background: var(--surface);
//     border: 1px solid var(--border);
//     border-radius: 10px;
//     padding: 11px 14px;
//     color: var(--text);
//     font-family: 'DM Sans', sans-serif;
//     font-size: 14px;
//     outline: none;
//     transition: border-color 0.2s, box-shadow 0.2s;
//   }

//   .input:focus {
//     border-color: var(--accent);
//     box-shadow: 0 0 0 3px rgba(124,58,237,0.15);
//   }

//   .input::placeholder { color: var(--muted); }
//   .form-actions { display: flex; gap: 10px; }

//   /* ── Table ── */
//   .table-wrap {
//     background: var(--card);
//     border: 1px solid var(--border);
//     border-radius: 18px;
//     overflow: hidden;
//     animation: fadeInUp 0.6s 0.2s ease both;
//   }

//   .table-header {
//     display: flex;
//     justify-content: space-between;
//     align-items: center;
//     padding: 20px 24px;
//     border-bottom: 1px solid var(--border);
//   }

//   .table-title {
//     font-family: 'Syne', sans-serif;
//     font-size: 16px;
//     font-weight: 700;
//   }

//   .product-count {
//     font-size: 12px;
//     color: var(--muted);
//     background: var(--surface);
//     border: 1px solid var(--border);
//     padding: 4px 12px;
//     border-radius: 20px;
//   }

//   table { width: 100%; border-collapse: collapse; }

//   thead tr {
//     background: var(--surface);
//     border-bottom: 1px solid var(--border);
//   }

//   th {
//     padding: 13px 20px;
//     text-align: left;
//     font-size: 11px;
//     font-weight: 600;
//     color: var(--muted);
//     text-transform: uppercase;
//     letter-spacing: 0.1em;
//   }

//   tbody tr {
//     border-bottom: 1px solid var(--border);
//     transition: background 0.15s;
//     animation: rowIn 0.4s ease both;
//   }

//   tbody tr:last-child { border-bottom: none; }
//   tbody tr:hover { background: rgba(255,255,255,0.03); }

//   td {
//     padding: 14px 20px;
//     font-size: 14px;
//   }

//   .product-name { font-weight: 500; color: var(--text); }

//   .sku-badge {
//     font-size: 11px;
//     font-family: 'Courier New', monospace;
//     color: var(--accent2);
//     background: rgba(6,182,212,0.1);
//     border: 1px solid rgba(6,182,212,0.2);
//     padding: 3px 8px;
//     border-radius: 6px;
//   }

//   .price {
//     font-family: 'Syne', sans-serif;
//     font-weight: 700;
//     color: var(--text);
//   }

//   .badge {
//     display: inline-flex;
//     align-items: center;
//     gap: 4px;
//     font-size: 11px;
//     font-weight: 500;
//     padding: 4px 10px;
//     border-radius: 20px;
//   }

//   .badge-published {
//     background: rgba(16,185,129,0.12);
//     color: #6ee7b7;
//     border: 1px solid rgba(16,185,129,0.2);
//   }

//   .badge-instock {
//     background: rgba(6,182,212,0.12);
//     color: #67e8f9;
//     border: 1px solid rgba(6,182,212,0.2);
//   }

//   .badge-onsale {
//     background: rgba(245,158,11,0.12);
//     color: #fcd34d;
//     border: 1px solid rgba(245,158,11,0.2);
//   }

//   .actions-cell { display: flex; gap: 8px; }

//   /* ── Loading ── */
//   .spinner {
//     width: 36px; height: 36px;
//     border: 3px solid var(--border);
//     border-top-color: var(--accent);
//     border-radius: 50%;
//     animation: spin 0.7s linear infinite;
//     margin: 60px auto;
//   }

//   .loading-wrap { text-align: center; padding: 60px; }
//   .loading-text { color: var(--muted); margin-top: 16px; font-size: 14px; }

//   /* ── Empty ── */
//   .empty { text-align: center; padding: 60px 20px; color: var(--muted); }
//   .empty-icon { font-size: 48px; margin-bottom: 14px; opacity: 0.4; }

//   /* ── Divider ── */
//   .divider {
//     height: 1px;
//     background: var(--border);
//     margin: 28px 0;
//   }

//   @media (max-width: 700px) {
//     .stats-grid { grid-template-columns: 1fr; }
//     .form-grid { grid-template-columns: 1fr; }
//     .header { flex-direction: column; gap: 16px; align-items: flex-start; }
//   }
// `;
// document.head.appendChild(style);

// export default function App() {
//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [showForm, setShowForm] = useState(false);
//   const [editProduct, setEditProduct] = useState(null);
//   const [form, setForm] = useState({ name: "", sku: "", regular_price: "", description: "" });
//   const [syncing, setSyncing] = useState(false);
//   const [toast, setToast] = useState(null);

//   const showToast = (type, text) => {
//     setToast({ type, text });
//     setTimeout(() => setToast(null), 3500);
//   };

//   const fetchProducts = useCallback(async () => {
//     try {
//       setLoading(true);
//       const res = await axios.get(`${API}/products`);
//       setProducts(res.data.products);
//     } catch {
//       showToast("error", "Failed to fetch products");
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => { fetchProducts(); }, [fetchProducts]);

//   const handleSubmit = async () => {
//     if (!form.name || !form.sku || !form.regular_price) {
//       showToast("error", "Name, SKU and Price are required!");
//       return;
//     }
//     try {
//       if (editProduct) {
//         await axios.put(`${API}/products/${editProduct.id}`, form);
//         showToast("success", "✓ Product updated successfully!");
//       } else {
//         await axios.post(`${API}/products`, form);
//         showToast("success", "✓ Product created successfully!");
//       }
//       setForm({ name: "", sku: "", regular_price: "", description: "" });
//       setShowForm(false);
//       setEditProduct(null);
//       fetchProducts();
//     } catch {
//       showToast("error", "Something went wrong!");
//     }
//   };

//   const handleDelete = async (id) => {
//     if (!window.confirm("Delete this product?")) return;
//     try {
//       await axios.delete(`${API}/products/${id}`);
//       showToast("success", "✓ Product deleted!");
//       fetchProducts();
//     } catch {
//       showToast("error", "Failed to delete product!");
//     }
//   };

//   const handleEdit = (product) => {
//     setEditProduct(product);
//     setForm({ name: product.name, sku: product.sku || "", regular_price: product.regular_price, description: product.description || "" });
//     setShowForm(true);
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   const handleSync = async () => {
//     setSyncing(true);
//     try {
//       const sampleProducts = [
//         { name: "Red Hoodie", sku: "HOODIE-001", regular_price: "59.99", description: "Warm red hoodie" },
//         { name: "Green Cap", sku: "CAP-001", regular_price: "24.99", description: "Stylish green cap" },
//       ];
//       const res = await axios.post(`${API}/products/sync`, { products: sampleProducts });
//       showToast("success", `⚡ Sync done! +${res.data.created.length} created, ~${res.data.updated.length} updated`);
//       fetchProducts();
//     } catch {
//       showToast("error", "Sync failed!");
//     } finally {
//       setSyncing(false);
//     }
//   };

//   const inStock = products.filter(p => p.stock_status === "instock").length;
//   const onSale = products.filter(p => p.on_sale).length;

//   return (
//     <div className="app-wrap">

//       {/* Toast */}
//       {toast && (
//         <div className={`toast toast-${toast.type}`}>
//           <span>{toast.type === "success" ? "✓" : "✕"}</span>
//           {toast.text}
//         </div>
//       )}

//       {/* Header */}
//       <div className="header">
//         <div className="header-logo">
//           <div className="logo-icon">🛍️</div>
//           <div>
//             <div className="logo-title">PIM Dashboard</div>
//             <div className="logo-sub">WooCommerce Product Manager</div>
//           </div>
//         </div>
//         <div className="header-actions">
//           <button className="btn btn-cyan" onClick={handleSync} disabled={syncing}>
//             {syncing ? <><span style={{width:14,height:14,border:"2px solid rgba(255,255,255,0.3)",borderTop:"2px solid white",borderRadius:"50%",display:"inline-block",animation:"spin 0.7s linear infinite"}}></span> Syncing...</> : <><span>⚡</span> Sync Products</>}
//           </button>
//           <button className="btn btn-primary" onClick={() => { setShowForm(true); setEditProduct(null); setForm({ name: "", sku: "", regular_price: "", description: "" }); }}>
//             <span>＋</span> Add Product
//           </button>
//         </div>
//       </div>

//       {/* Stats */}
//       <div className="stats-grid">
//         <div className="stat-card">
//           <div className="stat-label">Total Products</div>
//           <div className="stat-value">{products.length}</div>
//           <div className="stat-icon">📦</div>
//         </div>
//         <div className="stat-card">
//           <div className="stat-label">In Stock</div>
//           <div className="stat-value">{inStock}</div>
//           <div className="stat-icon">✅</div>
//         </div>
//         <div className="stat-card">
//           <div className="stat-label">On Sale</div>
//           <div className="stat-value">{onSale}</div>
//           <div className="stat-icon">🏷️</div>
//         </div>
//       </div>

//       {/* Form */}
//       {showForm && (
//         <div className="form-panel">
//           <div className="form-title">
//             {editProduct ? "✏️ Edit Product" : "＋ New Product"}
//           </div>
//           <div className="form-grid">
//             <div className="input-wrap">
//               <label className="input-label">Product Name *</label>
//               <input className="input" placeholder="e.g. Blue T-Shirt" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
//             </div>
//             <div className="input-wrap">
//               <label className="input-label">SKU *</label>
//               <input className="input" placeholder="e.g. TSHIRT-001" value={form.sku} onChange={e => setForm({ ...form, sku: e.target.value })} />
//             </div>
//             <div className="input-wrap">
//               <label className="input-label">Price (USD) *</label>
//               <input className="input" placeholder="e.g. 29.99" value={form.regular_price} onChange={e => setForm({ ...form, regular_price: e.target.value })} />
//             </div>
//             <div className="input-wrap">
//               <label className="input-label">Description</label>
//               <input className="input" placeholder="Short product description" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
//             </div>
//           </div>
//           <div className="form-actions">
//             <button className="btn btn-primary" onClick={handleSubmit}>
//               {editProduct ? "Update Product" : "Create Product"}
//             </button>
//             <button className="btn btn-ghost" onClick={() => { setShowForm(false); setEditProduct(null); }}>
//               Cancel
//             </button>
//           </div>
//         </div>
//       )}

//       {/* Table */}
//       <div className="table-wrap">
//         <div className="table-header">
//           <div className="table-title">Product Catalog</div>
//           <div className="product-count">{products.length} products</div>
//         </div>

//         {loading ? (
//           <div className="loading-wrap">
//             <div className="spinner"></div>
//             <div className="loading-text">Fetching from WooCommerce...</div>
//           </div>
//         ) : products.length === 0 ? (
//           <div className="empty">
//             <div className="empty-icon">📭</div>
//             <div>No products found</div>
//           </div>
//         ) : (
//           <table>
//             <thead>
//               <tr>
//                 <th>ID</th>
//                 <th>Product</th>
//                 <th>SKU</th>
//                 <th>Price</th>
//                 <th>Status</th>
//                 <th>Stock</th>
//                 <th>Actions</th>
//               </tr>
//             </thead>
//             <tbody>
//               {products.map((p, i) => (
//                 <tr key={p.id} style={{ animationDelay: `${i * 0.05}s` }}>
//                   <td style={{ color: "var(--muted)", fontFamily: "monospace", fontSize: 12 }}>#{p.id}</td>
//                   <td>
//                     <div className="product-name">{p.name}</div>
//                     {p.description && <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 2 }}>{p.description.substring(0, 40)}{p.description.length > 40 ? "…" : ""}</div>}
//                   </td>
//                   <td>{p.sku ? <span className="sku-badge">{p.sku}</span> : <span style={{ color: "var(--muted)" }}>—</span>}</td>
//                   <td><span className="price">${p.regular_price}</span>{p.on_sale && <span className="badge badge-onsale" style={{ marginLeft: 8 }}>Sale</span>}</td>
//                   <td><span className="badge badge-published">● {p.status}</span></td>
//                   <td><span className="badge badge-instock">{p.stock_status}</span></td>
//                   <td>
//                     <div className="actions-cell">
//                       <button className="btn btn-edit" onClick={() => handleEdit(p)}>Edit</button>
//                       <button className="btn btn-danger" onClick={() => handleDelete(p.id)}>Delete</button>
//                     </div>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         )}
//       </div>
//     </div>
//   );
// }

import { useState, useEffect, useCallback } from "react";
import axios from "axios";
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from "recharts";

const API = "http://localhost:5000/api";

const style = document.createElement("style");
style.textContent = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

  * { margin: 0; padding: 0; box-sizing: border-box; }

  :root {
    --bg: #0a0a0f;
    --surface: #111118;
    --card: #16161f;
    --border: rgba(255,255,255,0.07);
    --accent: #7c3aed;
    --accent2: #06b6d4;
    --accent3: #f59e0b;
    --danger: #ef4444;
    --success: #10b981;
    --text: #f1f5f9;
    --muted: #64748b;
  }

  body {
    background: var(--bg);
    font-family: 'DM Sans', sans-serif;
    color: var(--text);
    min-height: 100vh;
    overflow-x: hidden;
  }

  body::before {
    content: '';
    position: fixed;
    top: -40%; left: -20%;
    width: 600px; height: 600px;
    background: radial-gradient(circle, rgba(124,58,237,0.15) 0%, transparent 70%);
    pointer-events: none; z-index: 0;
    animation: drift 8s ease-in-out infinite alternate;
  }

  body::after {
    content: '';
    position: fixed;
    bottom: -30%; right: -10%;
    width: 500px; height: 500px;
    background: radial-gradient(circle, rgba(6,182,212,0.1) 0%, transparent 70%);
    pointer-events: none; z-index: 0;
    animation: drift 10s ease-in-out infinite alternate-reverse;
  }

  @keyframes drift {
    from { transform: translate(0,0) scale(1); }
    to { transform: translate(40px,30px) scale(1.1); }
  }
  @keyframes fadeInUp {
    from { opacity:0; transform:translateY(24px); }
    to { opacity:1; transform:translateY(0); }
  }
  @keyframes fadeIn { from{opacity:0} to{opacity:1} }
  @keyframes pulse-ring {
    0%{box-shadow:0 0 0 0 rgba(124,58,237,0.4)}
    70%{box-shadow:0 0 0 10px rgba(124,58,237,0)}
    100%{box-shadow:0 0 0 0 rgba(124,58,237,0)}
  }
  @keyframes spin { to{transform:rotate(360deg)} }
  @keyframes slideDown {
    from{opacity:0;transform:translateY(-16px)}
    to{opacity:1;transform:translateY(0)}
  }
  @keyframes rowIn {
    from{opacity:0;transform:translateX(-12px)}
    to{opacity:1;transform:translateX(0)}
  }
  @keyframes countUp {
    from{opacity:0;transform:scale(0.7)}
    to{opacity:1;transform:scale(1)}
  }

  .app-wrap {
    position: relative; z-index: 1;
    max-width: 1200px; margin: 0 auto;
    padding: 40px 24px;
    animation: fadeIn 0.5s ease;
  }

  /* ── Header ── */
  .header {
    display: flex; justify-content: space-between; align-items: center;
    margin-bottom: 36px;
    animation: fadeInUp 0.6s ease both;
  }
  .header-logo { display: flex; align-items: center; gap: 14px; }
  .logo-icon {
    width: 48px; height: 48px;
    background: linear-gradient(135deg, var(--accent), var(--accent2));
    border-radius: 14px;
    display: flex; align-items: center; justify-content: center;
    font-size: 22px;
    animation: pulse-ring 2.5s infinite;
    flex-shrink: 0;
  }
  .logo-title {
    font-family: 'Syne', sans-serif; font-size: 26px; font-weight: 800;
    background: linear-gradient(90deg, #fff, var(--accent2));
    -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
  }
  .logo-sub { font-size: 12px; color: var(--muted); margin-top: 2px; letter-spacing:.05em; text-transform:uppercase; }
  .header-actions { display: flex; gap: 10px; }

  /* ── Buttons ── */
  .btn {
    font-family: 'DM Sans', sans-serif; font-weight: 500; font-size: 14px;
    border: none; border-radius: 10px; padding: 10px 18px;
    cursor: pointer; transition: all 0.2s ease;
    display: flex; align-items: center; gap: 7px;
  }
  .btn:hover { transform: translateY(-2px); filter: brightness(1.15); }
  .btn:active { transform: scale(0.97); }
  .btn-primary { background: linear-gradient(135deg, var(--accent), #6d28d9); color: white; box-shadow: 0 4px 20px rgba(124,58,237,0.35); }
  .btn-cyan { background: linear-gradient(135deg, var(--accent2), #0891b2); color: white; box-shadow: 0 4px 20px rgba(6,182,212,0.3); }
  .btn-ghost { background: var(--card); color: var(--muted); border: 1px solid var(--border); }
  .btn-ghost:hover { color: var(--text); }
  .btn-danger { background: rgba(239,68,68,0.15); color: #f87171; border: 1px solid rgba(239,68,68,0.2); }
  .btn-danger:hover { background: rgba(239,68,68,0.25); }
  .btn-edit { background: rgba(124,58,237,0.15); color: #a78bfa; border: 1px solid rgba(124,58,237,0.2); }
  .btn-edit:hover { background: rgba(124,58,237,0.25); }
  .btn:disabled { opacity: 0.5; cursor: not-allowed; transform: none; }

  /* ── Toast ── */
  .toast {
    position: fixed; top: 24px; right: 24px; z-index: 999;
    padding: 14px 20px; border-radius: 12px; font-size: 14px; font-weight: 500;
    display: flex; align-items: center; gap: 10px;
    animation: slideDown 0.3s ease; backdrop-filter: blur(12px);
    max-width: 340px; box-shadow: 0 8px 32px rgba(0,0,0,0.4);
  }
  .toast-success { background: rgba(16,185,129,0.15); border: 1px solid rgba(16,185,129,0.3); color: #6ee7b7; }
  .toast-error { background: rgba(239,68,68,0.15); border: 1px solid rgba(239,68,68,0.3); color: #fca5a5; }

  /* ── Stats ── */
  .stats-grid { display: grid; grid-template-columns: repeat(4,1fr); gap: 16px; margin-bottom: 28px; animation: fadeInUp 0.6s 0.1s ease both; }
  .stat-card {
    background: var(--card); border: 1px solid var(--border); border-radius: 16px;
    padding: 22px; position: relative; overflow: hidden;
    transition: transform 0.2s, border-color 0.2s;
  }
  .stat-card:hover { transform: translateY(-3px); border-color: rgba(255,255,255,0.14); }
  .stat-card::before { content:''; position:absolute; top:0; left:0; right:0; height:2px; }
  .stat-card:nth-child(1)::before { background: linear-gradient(90deg, var(--accent), var(--accent2)); }
  .stat-card:nth-child(2)::before { background: linear-gradient(90deg, var(--success), #34d399); }
  .stat-card:nth-child(3)::before { background: linear-gradient(90deg, var(--accent3), #fbbf24); }
  .stat-card:nth-child(4)::before { background: linear-gradient(90deg, var(--danger), #f87171); }
  .stat-label { font-size: 11px; color: var(--muted); text-transform: uppercase; letter-spacing:.08em; margin-bottom: 10px; }
  .stat-value { font-family:'Syne',sans-serif; font-size:36px; font-weight:800; line-height:1; animation: countUp 0.5s ease both; }
  .stat-card:nth-child(1) .stat-value { color: var(--accent2); }
  .stat-card:nth-child(2) .stat-value { color: var(--success); }
  .stat-card:nth-child(3) .stat-value { color: var(--accent3); }
  .stat-card:nth-child(4) .stat-value { color: var(--danger); }
  .stat-icon { position:absolute; right:18px; top:18px; font-size:28px; opacity:0.2; }

  /* ── Charts Grid ── */
  .charts-grid { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 16px; margin-bottom: 28px; animation: fadeInUp 0.6s 0.15s ease both; }
  .chart-card {
    background: var(--card); border: 1px solid var(--border); border-radius: 18px;
    padding: 22px; overflow: hidden;
  }
  .chart-card.wide { grid-column: span 2; }
  .chart-title { font-family:'Syne',sans-serif; font-size:14px; font-weight:700; margin-bottom:6px; }
  .chart-sub { font-size:11px; color:var(--muted); margin-bottom:20px; }

  /* Custom Tooltip */
  .custom-tooltip {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: 10px; padding: 10px 14px; font-size: 13px;
  }
  .custom-tooltip .label { color: var(--muted); font-size: 11px; margin-bottom: 4px; }
  .custom-tooltip .value { font-family:'Syne',sans-serif; font-weight:700; color: var(--text); }

  /* ── Form ── */
  .form-panel {
    background: var(--card); border: 1px solid var(--border); border-radius: 18px;
    padding: 28px; margin-bottom: 28px; animation: slideDown 0.35s ease;
  }
  .form-title { font-family:'Syne',sans-serif; font-size:18px; font-weight:700; margin-bottom:20px; display:flex; align-items:center; gap:8px; }
  .form-grid { display:grid; grid-template-columns:1fr 1fr; gap:14px; margin-bottom:20px; }
  .input-wrap { display:flex; flex-direction:column; gap:6px; }
  .input-label { font-size:12px; color:var(--muted); text-transform:uppercase; letter-spacing:.07em; }
  .input {
    background: var(--surface); border: 1px solid var(--border); border-radius: 10px;
    padding: 11px 14px; color: var(--text); font-family:'DM Sans',sans-serif; font-size:14px;
    outline: none; transition: border-color 0.2s, box-shadow 0.2s;
  }
  .input:focus { border-color: var(--accent); box-shadow: 0 0 0 3px rgba(124,58,237,0.15); }
  .input::placeholder { color: var(--muted); }
  .form-actions { display:flex; gap:10px; }

  /* ── Table ── */
  .table-wrap { background: var(--card); border: 1px solid var(--border); border-radius: 18px; overflow: hidden; animation: fadeInUp 0.6s 0.2s ease both; }
  .table-header { display:flex; justify-content:space-between; align-items:center; padding:20px 24px; border-bottom: 1px solid var(--border); }
  .table-title { font-family:'Syne',sans-serif; font-size:16px; font-weight:700; }
  .product-count { font-size:12px; color:var(--muted); background:var(--surface); border:1px solid var(--border); padding:4px 12px; border-radius:20px; }
  table { width:100%; border-collapse:collapse; }
  thead tr { background: var(--surface); border-bottom: 1px solid var(--border); }
  th { padding:13px 20px; text-align:left; font-size:11px; font-weight:600; color:var(--muted); text-transform:uppercase; letter-spacing:.1em; }
  tbody tr { border-bottom:1px solid var(--border); transition:background 0.15s; animation: rowIn 0.4s ease both; }
  tbody tr:last-child { border-bottom:none; }
  tbody tr:hover { background:rgba(255,255,255,0.03); }
  td { padding:14px 20px; font-size:14px; }
  .product-name { font-weight:500; color:var(--text); }
  .sku-badge { font-size:11px; font-family:'Courier New',monospace; color:var(--accent2); background:rgba(6,182,212,0.1); border:1px solid rgba(6,182,212,0.2); padding:3px 8px; border-radius:6px; }
  .price { font-family:'Syne',sans-serif; font-weight:700; color:var(--text); }
  .badge { display:inline-flex; align-items:center; gap:4px; font-size:11px; font-weight:500; padding:4px 10px; border-radius:20px; }
  .badge-published { background:rgba(16,185,129,0.12); color:#6ee7b7; border:1px solid rgba(16,185,129,0.2); }
  .badge-instock { background:rgba(6,182,212,0.12); color:#67e8f9; border:1px solid rgba(6,182,212,0.2); }
  .badge-onsale { background:rgba(245,158,11,0.12); color:#fcd34d; border:1px solid rgba(245,158,11,0.2); }
  .badge-outofstock { background:rgba(239,68,68,0.12); color:#f87171; border:1px solid rgba(239,68,68,0.2); }
  .actions-cell { display:flex; gap:8px; }

  /* ── Loading ── */
  .spinner { width:36px; height:36px; border:3px solid var(--border); border-top-color:var(--accent); border-radius:50%; animation:spin 0.7s linear infinite; margin:60px auto; }
  .loading-wrap { text-align:center; padding:60px; }
  .loading-text { color:var(--muted); margin-top:16px; font-size:14px; }
  .empty { text-align:center; padding:60px 20px; color:var(--muted); }
  .empty-icon { font-size:48px; margin-bottom:14px; opacity:0.4; }

  @media (max-width:900px) {
    .stats-grid { grid-template-columns: 1fr 1fr; }
    .charts-grid { grid-template-columns: 1fr; }
    .chart-card.wide { grid-column: span 1; }
  }
  @media (max-width:600px) {
    .stats-grid { grid-template-columns: 1fr; }
    .form-grid { grid-template-columns: 1fr; }
    .header { flex-direction:column; gap:16px; align-items:flex-start; }
  }
`;
document.head.appendChild(style);

const COLORS = ["#7c3aed", "#06b6d4", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6"];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="custom-tooltip">
        <div className="label">{label}</div>
        <div className="value">{payload[0].name === "Price" ? `₹${payload[0].value}` : payload[0].value}</div>
      </div>
    );
  }
  return null;
};

export default function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editProduct, setEditProduct] = useState(null);
  const [form, setForm] = useState({ name: "", sku: "", regular_price: "", description: "", stock_status: "instock" });
  const [syncing, setSyncing] = useState(false);
  const [toast, setToast] = useState(null);
  const [search, setSearch] = useState("");

  const showToast = (type, text) => {
    setToast({ type, text });
    setTimeout(() => setToast(null), 3500);
  };

  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API}/products`);
      setProducts(res.data.products);
    } catch {
      showToast("error", "Failed to fetch products");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchProducts(); }, [fetchProducts]);

  const handleSubmit = async () => {
    if (!form.name || !form.sku || !form.regular_price) { showToast("error", "Name, SKU and Price are required!"); return; }
    try {
      if (editProduct) {
        await axios.put(`${API}/products/${editProduct.id}`, form);
        showToast("success", "✓ Product updated!");
      } else {
        await axios.post(`${API}/products`, form);
        showToast("success", "✓ Product created!");
      }
      setForm({ name: "", sku: "", regular_price: "", description: "", stock_status: "instock" });
      setShowForm(false); setEditProduct(null); fetchProducts();
    } catch { showToast("error", "Something went wrong!"); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this product?")) return;
    try { await axios.delete(`${API}/products/${id}`); showToast("success", "✓ Deleted!"); fetchProducts(); }
    catch { showToast("error", "Failed to delete!"); }
  };

  const handleEdit = (product) => {
    setEditProduct(product);
    setForm({ name: product.name, sku: product.sku || "", regular_price: product.regular_price, description: product.description || "", stock_status: product.stock_status || "instock" });
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSync = async () => {
    setSyncing(true);
    try {
      const sampleProducts = [
        { name: "Red Hoodie", sku: "HOODIE-001", regular_price: "4999", description: "Warm red hoodie" },
        { name: "Green Cap", sku: "CAP-001", regular_price: "1999", description: "Stylish green cap" },
      ];
      const res = await axios.post(`${API}/products/sync`, { products: sampleProducts });
      showToast("success", `⚡ Sync done! +${res.data.created.length} created`);
      fetchProducts();
    } catch { showToast("error", "Sync failed!"); }
    finally { setSyncing(false); }
  };

  // ── Chart Data ──────────────────────────────────────────
  const priceBarData = products.map(p => ({
    name: p.name.length > 10 ? p.name.substring(0, 10) + "…" : p.name,
    Price: parseFloat(p.regular_price) || 0,
    Sale: parseFloat(p.sale_price) || 0,
  }));

  const stockPieData = [
    { name: "In Stock", value: products.filter(p => p.stock_status === "instock").length },
    { name: "Out of Stock", value: products.filter(p => p.stock_status !== "instock").length },
  ].filter(d => d.value > 0);

  const salePieData = [
    { name: "On Sale", value: products.filter(p => p.on_sale).length },
    { name: "Regular Price", value: products.filter(p => !p.on_sale).length },
  ].filter(d => d.value > 0);

  const areaData = products.map((p, i) => ({
    name: p.name.length > 8 ? p.name.substring(0, 8) + "…" : p.name,
    Price: parseFloat(p.regular_price) || 0,
    index: i + 1,
  }));

  const inStock = products.filter(p => p.stock_status === "instock").length;
  const onSale = products.filter(p => p.on_sale).length;
  const avgPrice = products.length ? (products.reduce((s, p) => s + (parseFloat(p.regular_price) || 0), 0) / products.length).toFixed(0) : 0;

  const filteredProducts = products.filter(p => {
    const q = search.toLowerCase();
    return (
      p.name.toLowerCase().includes(q) ||
      (p.sku || "").toLowerCase().includes(q) ||
      (p.description || "").toLowerCase().includes(q) ||
      String(p.regular_price).includes(q)
    );
  });

  return (
    <div className="app-wrap">

      {toast && (
        <div className={`toast toast-${toast.type}`}>
          <span>{toast.type === "success" ? "✓" : "✕"}</span>
          {toast.text}
        </div>
      )}

      {/* Header */}
      <div className="header">
        <div className="header-logo">
          <div className="logo-icon">🛍️</div>
          <div>
            <div className="logo-title">PIM Dashboard</div>
            <div className="logo-sub">WooCommerce Product Manager</div>
          </div>
        </div>
        <div className="header-actions">
          <button className="btn btn-cyan" onClick={handleSync} disabled={syncing}>
            {syncing
              ? <><span style={{ width: 14, height: 14, border: "2px solid rgba(255,255,255,0.3)", borderTop: "2px solid white", borderRadius: "50%", display: "inline-block", animation: "spin 0.7s linear infinite" }}></span>Syncing...</>
              : <><span>⚡</span>Sync Products</>}
          </button>
          <button className="btn btn-primary" onClick={() => { setShowForm(true); setEditProduct(null); setForm({ name: "", sku: "", regular_price: "", description: "", stock_status: "instock" }); }}>
            <span>＋</span>Add Product
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="stats-grid">
        {[
          { label: "Total Products", value: products.length, icon: "📦" },
          { label: "In Stock", value: inStock, icon: "✅" },
          { label: "On Sale", value: onSale, icon: "🏷️" },
          { label: "Avg Price", value: `₹${avgPrice}`, icon: "💰" },
        ].map((s, i) => (
          <div className="stat-card" key={i}>
            <div className="stat-label">{s.label}</div>
            <div className="stat-value">{s.value}</div>
            <div className="stat-icon">{s.icon}</div>
          </div>
        ))}
      </div>

      {/* Charts */}
      {!loading && products.length > 0 && (
        <div className="charts-grid">

          {/* Area Chart — Price Trend */}
          <div className="chart-card wide">
            <div className="chart-title">📈 Price Overview</div>
            <div className="chart-sub">Regular price across all products</div>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={areaData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="priceGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#7c3aed" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="name" tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="Price" name="Price" stroke="#7c3aed" strokeWidth={2.5} fill="url(#priceGrad)" dot={{ fill: "#7c3aed", r: 4 }} activeDot={{ r: 6, fill: "#a78bfa" }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Pie — Stock Status */}
          <div className="chart-card">
            <div className="chart-title">📊 Stock Status</div>
            <div className="chart-sub">Inventory breakdown</div>
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie data={stockPieData} cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={4} dataKey="value">
                  {stockPieData.map((_, i) => (
                    <Cell key={i} fill={i === 0 ? "#10b981" : "#ef4444"} stroke="transparent" />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: "#16161f", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 10, fontSize: 13 }} />
                <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 12, color: "#64748b" }} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Bar Chart — Price Comparison */}
          <div className="chart-card wide">
            <div className="chart-title">💰 Price vs Sale Price</div>
            <div className="chart-sub">Regular vs discounted pricing</div>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={priceBarData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }} barGap={4}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="name" tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: "#16161f", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 10, fontSize: 13 }} />
                <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 12, color: "#64748b" }} />
                <Bar dataKey="Price" fill="#7c3aed" radius={[6, 6, 0, 0]} />
                <Bar dataKey="Sale" fill="#06b6d4" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Pie — Sale Status */}
          <div className="chart-card">
            <div className="chart-title">🏷️ Sale Status</div>
            <div className="chart-sub">On sale vs full price</div>
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie data={salePieData} cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={4} dataKey="value">
                  {salePieData.map((_, i) => (
                    <Cell key={i} fill={i === 0 ? "#f59e0b" : "#06b6d4"} stroke="transparent" />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: "#16161f", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 10, fontSize: 13 }} />
                <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 12, color: "#64748b" }} />
              </PieChart>
            </ResponsiveContainer>
          </div>

        </div>
      )}

      {/* Form */}
      {showForm && (
        <div className="form-panel">
          <div className="form-title">{editProduct ? "✏️ Edit Product" : "＋ New Product"}</div>
          <div className="form-grid">
            <div className="input-wrap">
              <label className="input-label">Product Name *</label>
              <input className="input" placeholder="e.g. Blue T-Shirt" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
            </div>
            <div className="input-wrap">
              <label className="input-label">SKU *</label>
              <input className="input" placeholder="e.g. TSHIRT-001" value={form.sku} onChange={e => setForm({ ...form, sku: e.target.value })} />
            </div>
            <div className="input-wrap">
              <label className="input-label">Price (INR) *</label>
              <input className="input" placeholder="e.g. 2999" value={form.regular_price} onChange={e => setForm({ ...form, regular_price: e.target.value })} />
            </div>
            <div className="input-wrap">
              <label className="input-label">Description</label>
              <input className="input" placeholder="Short description" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
            </div>
            <div className="input-wrap">
              <label className="input-label">Stock Status</label>
              <select className="input" value={form.stock_status} onChange={e => setForm({ ...form, stock_status: e.target.value })}>
                <option value="instock">In Stock</option>
                <option value="outofstock">Out of Stock</option>
              </select>
            </div>
          </div>
          <div className="form-actions">
            <button className="btn btn-primary" onClick={handleSubmit}>{editProduct ? "Update Product" : "Create Product"}</button>
            <button className="btn btn-ghost" onClick={() => { setShowForm(false); setEditProduct(null); }}>Cancel</button>
          </div>
        </div>
      )}

      {/* Table */}
      <div className="table-wrap">
        <div className="table-header">
          <div className="table-title">Product Catalog</div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ position: "relative" }}>
              <span style={{ position: "absolute", left: 11, top: "50%", transform: "translateY(-50%)", fontSize: 14, color: "var(--muted)", pointerEvents: "none" }}>🔍</span>
              <input
                className="input"
                style={{ paddingLeft: 32, width: 220, fontSize: 13, padding: "8px 12px 8px 32px" }}
                placeholder="Search by name, SKU, price…"
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
              {search && (
                <span
                  onClick={() => setSearch("")}
                  style={{ position: "absolute", right: 10, top: "50%", transform: "translateY(-50%)", cursor: "pointer", color: "var(--muted)", fontSize: 14, lineHeight: 1 }}
                >✕</span>
              )}
            </div>
            <div className="product-count">
              {search ? `${filteredProducts.length} of ${products.length}` : `${products.length}`} products
            </div>
          </div>
        </div>
        {loading ? (
          <div className="loading-wrap"><div className="spinner"></div><div className="loading-text">Fetching from WooCommerce...</div></div>
        ) : products.length === 0 ? (
          <div className="empty"><div className="empty-icon">📭</div><div>No products found</div></div>
        ) : filteredProducts.length === 0 ? (
          <div className="empty"><div className="empty-icon">🔍</div><div>No products match "<strong>{search}</strong>"</div></div>
        ) : (
          <table>
            <thead>
              <tr>
                {["ID", "Product", "SKU", "Price", "Status", "Stock", "Actions"].map(h => <th key={h}>{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((p, i) => (
                <tr key={p.id} style={{ animationDelay: `${i * 0.05}s` }}>
                  <td style={{ color: "var(--muted)", fontFamily: "monospace", fontSize: 12 }}>#{p.id}</td>
                  <td>
                    <div className="product-name">{p.name}</div>
                    {p.description && <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 2 }}>{p.description.substring(0, 40)}{p.description.length > 40 ? "…" : ""}</div>}
                  </td>
                  <td>{p.sku ? <span className="sku-badge">{p.sku}</span> : <span style={{ color: "var(--muted)" }}>—</span>}</td>
                  <td>
                    <span className="price">₹{p.regular_price}</span>
                    {p.on_sale && <span className="badge badge-onsale" style={{ marginLeft: 8 }}>Sale</span>}
                  </td>
                  <td><span className="badge badge-published">● {p.status}</span></td>
                  <td><span className={`badge ${p.stock_status === "instock" ? "badge-instock" : "badge-outofstock"}`}>{p.stock_status === "instock" ? "In Stock" : "Out of Stock"}</span></td>
                  <td>
                    <div className="actions-cell">
                      <button className="btn btn-edit" onClick={() => handleEdit(p)}>Edit</button>
                      <button className="btn btn-danger" onClick={() => handleDelete(p.id)}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}