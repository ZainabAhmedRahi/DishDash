import { useState, useCallback } from "react";
import { useApp } from "../../context/AppContext";
import Layout from "../../components/Layout";
import Toast from "../../components/Toast";
import { StatusBadge, formatDate, formatCurrency } from "../../components/StatusHelpers";
import { RESTAURANTS } from "../../data/mockData";

function SimpleBarChart({ data }) {
  const max = Math.max(...data.map(d => d.value), 1);
  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: 120, padding: "0 4px" }}>
      {data.map((d, i) => (
        <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
          <div style={{ fontSize: 10, fontWeight: 700, color: "var(--brand)" }}>{d.value > 0 ? d.value : ""}</div>
          <div style={{ width: "100%", background: `rgba(124,45,62,${0.25 + (d.value / max) * 0.75})`, borderRadius: "4px 4px 0 0", height: `${(d.value / max) * 90}px`, minHeight: d.value > 0 ? 8 : 0, transition: "height 0.5s ease" }} />
          <div style={{ fontSize: 10, color: "var(--slate-400)", fontWeight: 500 }}>{d.label}</div>
        </div>
      ))}
    </div>
  );
}

function RestaurantDashboard({ restaurant, orders }) {
  const delivered = orders.filter(o => o.status === "DELIVERED");
  const active    = orders.filter(o => o.status === "PENDING" || o.status === "PREPARING");
  const revenue   = delivered.reduce((s, o) => s + o.total, 0);
  const avgRating = orders.filter(o => o.rating).reduce((s, o, _, a) => s + o.rating / a.length, 0);

  const chartData = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map((label, i) => ({ label, value: [3,5,4,7,9,12,8][i] }));

  const topItems = [
    { name: "Classic Smash Burger", orders: 48, revenue: 26400 },
    { name: "BBQ Bacon Burger",      orders: 31, revenue: 21080 },
    { name: "Loaded Fries",          orders: 29, revenue: 7250  },
    { name: "Chocolate Shake",       orders: 22, revenue: 4840  },
  ];

  const stats = [
    { label: "Total Revenue",  value: formatCurrency(revenue),                                    sub: "12% this week",     up: true  },
    { label: "Total Orders",   value: orders.length,                                              sub: "8 new today",       up: true  },
    { label: "Delivered",      value: delivered.length,                                           sub: "98% success rate",  up: true  },
    { label: "Active Orders",  value: active.length,                                              sub: `${active.length} in progress`, up: false },
    { label: "Avg Rating",     value: avgRating ? avgRating.toFixed(1) : restaurant.rating,       sub: "Based on reviews",  up: true  },
  ];

  return (
    <>
      <div className="stats-grid">
        {stats.map((s, i) => (
          <div key={i} className="stat-card">
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
            <div className={`stat-change ${s.up ? "up" : "down"}`}>{s.sub}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 20, marginBottom: 20 }}>
        <div className="card">
          <div className="card-header"><div className="card-title">Orders This Week</div></div>
          <div className="card-body"><SimpleBarChart data={chartData} /></div>
        </div>
        <div className="card">
          <div className="card-header"><div className="card-title">Top Selling Items</div></div>
          <div className="card-body" style={{ padding: "0 0 8px" }}>
            {topItems.map((item, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 20px", borderBottom: i < topItems.length - 1 ? "1px solid var(--slate-100)" : "none" }}>
                <div style={{ width: 24, height: 24, borderRadius: "50%", background: i === 0 ? "var(--brand)" : "var(--slate-100)", color: i === 0 ? "white" : "var(--slate-500)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, flexShrink: 0 }}>{i + 1}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{item.name}</div>
                  <div style={{ fontSize: 11, color: "var(--slate-400)" }}>{item.orders} orders</div>
                </div>
                <div style={{ fontSize: 13, fontWeight: 700, color: "var(--brand)" }}>{formatCurrency(item.revenue)}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header"><div className="card-title">Recent Orders</div></div>
        <div className="card-body" style={{ padding: "0 0 8px" }}>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Order ID</th><th>Items</th><th>Total</th><th>Payment</th><th>Status</th><th>Date</th></tr></thead>
              <tbody>
                {orders.slice(0, 6).map(o => (
                  <tr key={o.id}>
                    <td><strong>{o.id}</strong></td>
                    <td style={{ color: "var(--slate-500)" }}>{o.items.length} item{o.items.length !== 1 ? "s" : ""}</td>
                    <td><strong style={{ color: "var(--brand)" }}>{formatCurrency(o.total)}</strong></td>
                    <td><span className={`badge ${o.paymentMethod === "CARD" ? "badge-blue" : "badge-gray"}`}>{o.paymentMethod}</span></td>
                    <td><StatusBadge status={o.status} /></td>
                    <td style={{ fontSize: 12, color: "var(--slate-400)" }}>{formatDate(o.date)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}

function MenuManager({ restaurantId, onToast }) {
  const { foodItems, toggleFoodAvailability, addFoodItem, deleteFoodItem } = useApp();
  const items     = foodItems.filter(f => f.restaurantId === restaurantId);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm]         = useState({ name: "", description: "", price: "", category: "", image: "" });

  const handleAdd = () => {
    if (!form.name || !form.price || !form.category) return;
    addFoodItem({ ...form, price: Number(form.price), restaurantId, available: true, image: form.image || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=300&q=80" });
    setForm({ name: "", description: "", price: "", category: "", image: "" });
    setShowForm(false);
    onToast("Menu item added");
  };

  const cats      = [...new Set(items.map(f => f.category))];
  const available = items.filter(f => f.available).length;

  return (
    <>
      <div className="stats-grid" style={{ gridTemplateColumns: "repeat(3, 1fr)", marginBottom: 20 }}>
        {[
          { label: "Total Items",  value: items.length },
          { label: "Available",    value: available },
          { label: "Unavailable",  value: items.length - available },
        ].map((s, i) => (
          <div key={i} className="stat-card">
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 16 }}>
        <button className="btn btn-primary" onClick={() => setShowForm(true)}>Add Menu Item</button>
      </div>

      {showForm && (
        <div className="modal-overlay" onClick={() => setShowForm(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title">Add Menu Item</div>
              <button className="modal-close" onClick={() => setShowForm(false)}>x</button>
            </div>
            {[
              { label: "Item Name",          key: "name",        placeholder: "e.g. Chicken Burger" },
              { label: "Description",        key: "description", placeholder: "Short description"   },
              { label: "Price (Rs.)",        key: "price",       placeholder: "e.g. 450", type: "number" },
              { label: "Category",           key: "category",    placeholder: "e.g. Burgers"        },
              { label: "Image URL",          key: "image",       placeholder: "https://..."          },
            ].map(f => (
              <div key={f.key} className="form-group">
                <label className="form-label">{f.label}</label>
                <input className="form-input" type={f.type || "text"} placeholder={f.placeholder} value={form[f.key]} onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))} />
              </div>
            ))}
            <div style={{ display: "flex", gap: 10, justifyContent: "flex-end", marginTop: 8 }}>
              <button className="btn btn-outline" onClick={() => setShowForm(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleAdd}>Add Item</button>
            </div>
          </div>
        </div>
      )}

      {cats.length === 0 ? (
        <div className="empty-state"><h3>No menu items yet</h3></div>
      ) : cats.map(cat => (
        <div key={cat} style={{ marginBottom: 24 }}>
          <h3 style={{ fontSize: 13, fontWeight: 700, color: "var(--slate-500)", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: 10 }}>{cat}</h3>
          <div className="card">
            <div className="table-wrap">
              <table>
                <thead><tr><th>Item</th><th>Description</th><th>Price</th><th>Status</th><th>Actions</th></tr></thead>
                <tbody>
                  {items.filter(f => f.category === cat).map(item => (
                    <tr key={item.id}>
                      <td>
                        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                          <img src={item.image} alt={item.name} style={{ width: 44, height: 44, objectFit: "cover", borderRadius: 8 }} />
                          <strong>{item.name}</strong>
                        </div>
                      </td>
                      <td style={{ color: "var(--slate-400)", maxWidth: 200, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{item.description}</td>
                      <td><strong style={{ color: "var(--brand)" }}>{formatCurrency(item.price)}</strong></td>
                      <td><span className={`badge ${item.available ? "badge-green" : "badge-red"}`}>{item.available ? "Available" : "Unavailable"}</span></td>
                      <td>
                        <div style={{ display: "flex", gap: 8 }}>
                          <button className="btn btn-outline btn-sm" onClick={() => { toggleFoodAvailability(item.id); onToast("Item updated"); }}>
                            {item.available ? "Mark Off" : "Mark On"}
                          </button>
                          <button className="btn btn-danger btn-sm" onClick={() => { deleteFoodItem(item.id); onToast("Item deleted"); }}>Delete</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ))}
    </>
  );
}

function OrdersManager({ orders, onToast }) {
  const { updateOrderStatus } = useApp();
  const [filter, setFilter]   = useState("ALL");
  const NEXT       = { PENDING: "PREPARING", PREPARING: "OUT_FOR_DELIVERY", OUT_FOR_DELIVERY: "DELIVERED" };
  const NEXT_LABEL = { PENDING: "Start Preparing", PREPARING: "Out for Delivery", OUT_FOR_DELIVERY: "Mark Delivered" };
  const filtered   = filter === "ALL" ? orders : orders.filter(o => o.status === filter);

  return (
    <>
      <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
        {["ALL","PENDING","PREPARING","OUT_FOR_DELIVERY","DELIVERED"].map(s => (
          <button key={s} className={`cat-tab ${filter === s ? "active" : ""}`} onClick={() => setFilter(s)}>
            {s === "ALL" ? "All" : s === "OUT_FOR_DELIVERY" ? "Delivering" : s.charAt(0) + s.slice(1).toLowerCase()}
            <span style={{ marginLeft: 6, background: filter === s ? "rgba(255,255,255,0.3)" : "var(--slate-100)", color: filter === s ? "white" : "var(--slate-500)", borderRadius: 20, padding: "0 6px", fontSize: 11 }}>
              {s === "ALL" ? orders.length : orders.filter(o => o.status === s).length}
            </span>
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state"><h3>No orders here</h3></div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {filtered.map(order => (
            <div key={order.id} className="card" style={{ borderLeft: order.status === "PENDING" ? "4px solid var(--brand)" : "4px solid transparent" }}>
              <div className="card-body">
                <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 12 }}>
                  <div>
                    <div style={{ fontWeight: 800, fontSize: 15, marginBottom: 2 }}>{order.id}</div>
                    <div style={{ fontSize: 12, color: "var(--slate-400)" }}>{formatDate(order.date)}</div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <StatusBadge status={order.status} />
                    <strong style={{ color: "var(--brand)", fontSize: 16 }}>{formatCurrency(order.total)}</strong>
                  </div>
                </div>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 12 }}>
                  {order.items.map((it, i) => (
                    <span key={i} style={{ background: "var(--cream)", border: "1px solid var(--slate-200)", borderRadius: 8, padding: "4px 10px", fontSize: 12, fontWeight: 500 }}>
                      {it.name} x{it.qty}
                    </span>
                  ))}
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span className={`badge ${order.paymentMethod === "CARD" ? "badge-blue" : "badge-gray"}`}>{order.paymentMethod}</span>
                  {NEXT[order.status] && (
                    <button className="btn btn-primary btn-sm" onClick={() => { updateOrderStatus(order.id, NEXT[order.status]); onToast("Order updated"); }}>
                      {NEXT_LABEL[order.status]}
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}

function ReviewsPage({ orders }) {
  const reviewed = orders.filter(o => o.rating);
  const avg      = reviewed.length ? (reviewed.reduce((s, o) => s + o.rating, 0) / reviewed.length).toFixed(1) : "—";
  const dist     = [5,4,3,2,1].map(s => ({ star: s, count: reviewed.filter(o => o.rating === s).length }));

  return (
    <div style={{ display: "grid", gridTemplateColumns: "280px 1fr", gap: 20 }}>
      <div className="card">
        <div className="card-body" style={{ textAlign: "center" }}>
          <div style={{ fontSize: 56, fontWeight: 800, color: "var(--brand)", marginBottom: 4 }}>{avg}</div>
          <div style={{ fontSize: 13, color: "var(--slate-400)", marginBottom: 12 }}>{reviewed.length} reviews</div>
          <hr className="divider" />
          {dist.map(d => (
            <div key={d.star} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
              <span style={{ fontSize: 12, minWidth: 16, color: "var(--slate-500)", fontWeight: 600 }}>{d.star}</span>
              <div style={{ flex: 1, height: 6, background: "var(--slate-100)", borderRadius: 20, overflow: "hidden" }}>
                <div style={{ height: "100%", width: `${reviewed.length ? (d.count / reviewed.length) * 100 : 0}%`, background: "var(--brand)", borderRadius: 20 }} />
              </div>
              <span style={{ fontSize: 12, color: "var(--slate-400)", minWidth: 16 }}>{d.count}</span>
            </div>
          ))}
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {reviewed.length === 0 ? (
          <div className="empty-state"><h3>No reviews yet</h3><p>Customer reviews will appear here</p></div>
        ) : reviewed.map(o => (
          <div key={o.id} className="card">
            <div className="card-body">
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
                <div style={{ fontWeight: 700 }}>{o.id}</div>
                <div style={{ fontSize: 13, fontWeight: 700, color: "var(--brand)" }}>{o.rating} / 5</div>
              </div>
              {o.review && <div style={{ fontSize: 13, color: "var(--slate-600)", fontStyle: "italic" }}>"{o.review}"</div>}
              <div style={{ fontSize: 11, color: "var(--slate-400)", marginTop: 6 }}>{formatDate(o.date)}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Nav icons ──
const DashIcon = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>;
const MenuIcon = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>;
const OrdIcon  = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/></svg>;
const RevIcon  = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>;


function RestaurantProfilePage({ restaurant }) {
  const { user } = useApp();
  const fields = [
    { label: "Restaurant Name", value: restaurant.name    },
    { label: "Cuisine",         value: restaurant.cuisine },
    { label: "Email",           value: user?.email        },
    { label: "Rating",          value: `${restaurant.rating} / 5 (${restaurant.reviews} reviews)` },
    { label: "Delivery Time",   value: restaurant.deliveryTime },
    { label: "Min Order",       value: `Rs. ${restaurant.minOrder}` },
  ];
  return (
    <div style={{ maxWidth: 520 }}>
      <div className="card">
        <div className="card-header"><div className="card-title">Restaurant Account</div></div>
        <div className="card-body">
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 24, paddingBottom: 20, borderBottom: "1px solid var(--slate-100)" }}>
            <img src={restaurant.image} alt={restaurant.name} style={{ width: 60, height: 60, objectFit: "cover", borderRadius: 12, flexShrink: 0 }} />
            <div>
              <div style={{ fontWeight: 800, fontSize: 17 }}>{restaurant.name}</div>
              <div style={{ fontSize: 13, color: "var(--slate-400)", marginTop: 2 }}>{user?.email}</div>
              <span className="badge badge-brand" style={{ marginTop: 6, display: "inline-block" }}>Restaurant Owner</span>
            </div>
          </div>
          {fields.map(f => (
            <div key={f.label} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid var(--slate-100)" }}>
              <span style={{ fontSize: 13, color: "var(--slate-400)", fontWeight: 500 }}>{f.label}</span>
              <span style={{ fontSize: 13, fontWeight: 600, color: "var(--slate-800)" }}>{f.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function RestaurantApp() {
  const { user, orders } = useApp();
  const [page, setPage]   = useState("dashboard");
  const [toast, setToast] = useState(null);
  const restaurant  = RESTAURANTS.find(r => r.id === user?.restaurantId) || RESTAURANTS[0];
  const myOrders    = orders.filter(o => o.restaurantId === restaurant.id);
  const pendingCount= myOrders.filter(o => o.status === "PENDING").length;
  const showToast   = useCallback((msg) => { setToast(msg); setTimeout(() => setToast(null), 3000); }, []);

  const nav = [{
    label: "Restaurant",
    items: [
      { key: "dashboard", label: "Dashboard",    icon: <DashIcon />, onClick: () => setPage("dashboard") },
      { key: "menu",      label: "Menu Manager", icon: <MenuIcon />, onClick: () => setPage("menu")      },
      { key: "orders",    label: "Orders",       icon: <OrdIcon />,  onClick: () => setPage("orders"),    badge: pendingCount || null },
      { key: "reviews",   label: "Reviews",      icon: <RevIcon />,  onClick: () => setPage("reviews")   },
    ]
  }];

  const titles = {
    dashboard: { title: "Dashboard",        subtitle: `${restaurant.name} overview`       },
    menu:      { title: "Menu Manager",     subtitle: "Manage your food items"             },
    orders:    { title: "Incoming Orders",  subtitle: `${myOrders.length} total orders`    },
    reviews:   { title: "Customer Reviews", subtitle: "See what customers are saying"      },
    profile:  { title: "My Profile",        subtitle: "Restaurant account details"         },
  };

  return (
    <Layout nav={nav} page={page} {...(titles[page] || titles.dashboard)} topbarRight={null} onAvatarClick={() => setPage("profile")}>
      {page === "dashboard" && <RestaurantDashboard restaurant={restaurant} orders={myOrders} />}
      {page === "menu"      && <MenuManager restaurantId={restaurant.id} onToast={showToast} />}
      {page === "orders"    && <OrdersManager orders={myOrders} onToast={showToast} />}
      {page === "reviews"   && <ReviewsPage orders={myOrders} />}
      {page === "profile"  && <RestaurantProfilePage restaurant={restaurant} />}
      {toast && <Toast message={toast} type="success" onClose={() => setToast(null)} />}
    </Layout>
  );
}
