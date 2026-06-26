import { useState, useCallback } from "react";
import { useApp } from "../../context/AppContext";
import Layout from "../../components/Layout";
import Toast from "../../components/Toast";
import { StatusBadge, formatDate, formatCurrency } from "../../components/StatusHelpers";
import { RESTAURANTS, RIDERS } from "../../data/mockData";

// ── SVG icons ──
const NavIcon = ({ d, d2 }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d={d}/>{d2 && <path d={d2}/>}
  </svg>
);

function SimpleBarChart({ data, color = "var(--brand)" }) {
  const max = Math.max(...data.map(d => d.value), 1);
  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: 6, height: 100 }}>
      {data.map((d, i) => (
        <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 3 }}>
          <div style={{ width: "100%", background: color, opacity: 0.6 + (d.value / max) * 0.4, borderRadius: "4px 4px 0 0", height: `${(d.value / max) * 80}px`, minHeight: d.value > 0 ? 4 : 0, transition: "height 0.6s ease" }} />
          <div style={{ fontSize: 10, color: "var(--slate-400)" }}>{d.label}</div>
        </div>
      ))}
    </div>
  );
}

function AdminDashboard({ orders }) {
  const { foodItems } = useApp();
  const approved = RESTAURANTS.filter(r => r.status === "APPROVED");
  const pending  = RESTAURANTS.filter(r => r.status === "PENDING");
  const revenue  = orders.filter(o => o.status === "DELIVERED").reduce((s, o) => s + o.total, 0);

  const weekData    = [{ label: "Mon", value: 18 }, { label: "Tue", value: 24 }, { label: "Wed", value: 20 }, { label: "Thu", value: 31 }, { label: "Fri", value: 42 }, { label: "Sat", value: 55 }, { label: "Sun", value: 38 }];
  const revenueData = [{ label: "Mon", value: 45000 }, { label: "Tue", value: 62000 }, { label: "Wed", value: 51000 }, { label: "Thu", value: 78000 }, { label: "Fri", value: 95000 }, { label: "Sat", value: 121000 }, { label: "Sun", value: 88000 }];

  const stats = [
    { label: "Platform Revenue",   value: formatCurrency(revenue),                                                          sub: "18% this month",          up: true  },
    { label: "Active Restaurants", value: approved.length,                                                                   sub: `${pending.length} pending`, up: true  },
    { label: "Total Orders",       value: orders.length,                                                                     sub: "34 today",                up: true  },
    { label: "Riders Available",   value: RIDERS.filter(r => r.status === "AVAILABLE").length,                              sub: `${RIDERS.length} total`,  up: true  },
    { label: "Menu Items",         value: foodItems.length,                                                                  sub: "All restaurants",         up: true  },
    { label: "Avg Rating",         value: (RESTAURANTS.reduce((s, r) => s + r.rating, 0) / RESTAURANTS.length).toFixed(1), sub: "Platform average",         up: true  },
  ];

  return (
    <>
      <div className="stats-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))" }}>
        {stats.map((s, i) => (
          <div key={i} className="stat-card">
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
            <div className={`stat-change ${s.up ? "up" : "down"}`}>{s.sub}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }}>
        <div className="card">
          <div className="card-header"><div className="card-title">Orders This Week</div></div>
          <div className="card-body"><SimpleBarChart data={weekData} color="var(--brand)" /></div>
        </div>
        <div className="card">
          <div className="card-header"><div className="card-title">Revenue This Week</div></div>
          <div className="card-body"><SimpleBarChart data={revenueData} color="var(--brand-mid)" /></div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: 20 }}>
        <div className="card">
          <div className="card-header"><div className="card-title">Recent Orders</div></div>
          <div className="card-body" style={{ padding: "0 0 8px" }}>
            <div className="table-wrap">
              <table>
                <thead><tr><th>Order ID</th><th>Restaurant</th><th>Date</th><th>Total</th><th>Status</th></tr></thead>
                <tbody>
                  {[...orders].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 7).map(o => (
                    <tr key={o.id}>
                      <td><strong>{o.id}</strong></td>
                      <td style={{ fontSize: 13 }}>{o.restaurantName}</td>
                      <td style={{ color: "var(--slate-400)", fontSize: 12 }}>{formatDate(o.date)}</td>
                      <td><strong style={{ color: "var(--brand)" }}>{formatCurrency(o.total)}</strong></td>
                      <td><StatusBadge status={o.status} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="card-header"><div className="card-title">Order Breakdown</div></div>
          <div className="card-body">
            {["PENDING","PREPARING","OUT_FOR_DELIVERY","DELIVERED","CANCELLED"].map(status => {
              const count = orders.filter(o => o.status === status).length;
              const pct   = orders.length ? Math.round((count / orders.length) * 100) : 0;
              const colors = { PENDING: "var(--yellow-bg)", PREPARING: "var(--blue)", OUT_FOR_DELIVERY: "var(--brand-mid)", DELIVERED: "var(--green)", CANCELLED: "var(--red)" };
              const labels = { PENDING: "Pending", PREPARING: "Preparing", OUT_FOR_DELIVERY: "Delivering", DELIVERED: "Delivered", CANCELLED: "Cancelled" };
              return (
                <div key={status} style={{ marginBottom: 12 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 4 }}>
                    <span style={{ fontWeight: 600 }}>{labels[status]}</span>
                    <span style={{ color: "var(--slate-400)" }}>{count} ({pct}%)</span>
                  </div>
                  <div style={{ height: 6, background: "var(--slate-100)", borderRadius: 20, overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${pct}%`, background: colors[status], borderRadius: 20, transition: "width 0.6s ease" }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}

function RestaurantsManagement({ onToast }) {
  const [restaurants, setRestaurants] = useState(RESTAURANTS);
  const [filter, setFilter] = useState("ALL");
  const [search, setSearch] = useState("");

  const filtered = restaurants
    .filter(r => filter === "ALL" || r.status === filter)
    .filter(r => r.name.toLowerCase().includes(search.toLowerCase()) || r.cuisine.toLowerCase().includes(search.toLowerCase()));

  const toggleStatus = (id) => {
    setRestaurants(prev => prev.map(r => {
      if (r.id !== id) return r;
      const next = r.status === "APPROVED" ? "SUSPENDED" : "APPROVED";
      onToast(`Restaurant ${next.toLowerCase()}`);
      return { ...r, status: next };
    }));
  };

  const approveRestaurant = (id) => {
    setRestaurants(prev => prev.map(r => r.id === id ? { ...r, status: "APPROVED" } : r));
    onToast("Restaurant approved");
  };

  const statusBadgeCls = { APPROVED: "badge-green", PENDING: "badge-yellow", SUSPENDED: "badge-red" };

  return (
    <>
      <div style={{ display: "flex", gap: 12, marginBottom: 20, flexWrap: "wrap", alignItems: "center" }}>
        <div className="search-bar" style={{ flex: 1, minWidth: 220 }}>
          <span className="search-icon">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          </span>
          <input placeholder="Search restaurants..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        {["ALL", "APPROVED", "PENDING", "SUSPENDED"].map(s => (
          <button key={s} className={`cat-tab ${filter === s ? "active" : ""}`} onClick={() => setFilter(s)}>
            {s === "ALL" ? "All" : s.charAt(0) + s.slice(1).toLowerCase()}
            <span style={{ marginLeft: 5, background: filter === s ? "rgba(255,255,255,0.3)" : "var(--slate-100)", color: filter === s ? "white" : "var(--slate-500)", borderRadius: 20, padding: "0 6px", fontSize: 11 }}>
              {s === "ALL" ? restaurants.length : restaurants.filter(r => r.status === s).length}
            </span>
          </button>
        ))}
      </div>

      <div className="card">
        <div className="table-wrap">
          <table>
            <thead><tr><th>Restaurant</th><th>Cuisine</th><th>Rating</th><th>Delivery Time</th><th>Min Order</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              {filtered.map(r => (
                <tr key={r.id}>
                  <td>
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <img src={r.image} alt={r.name} style={{ width: 44, height: 44, objectFit: "cover", borderRadius: 8, flexShrink: 0 }} />
                      <div>
                        <div style={{ fontWeight: 700 }}>{r.name}</div>
                        {r.tag && <span className="badge badge-brand" style={{ fontSize: 10 }}>{r.tag}</span>}
                      </div>
                    </div>
                  </td>
                  <td style={{ color: "var(--slate-500)", fontSize: 13 }}>{r.cuisine}</td>
                  <td>{r.rating} <span style={{ color: "var(--slate-400)", fontSize: 12 }}>({r.reviews})</span></td>
                  <td style={{ fontSize: 13 }}>{r.deliveryTime}</td>
                  <td style={{ fontSize: 13 }}>{formatCurrency(r.minOrder)}</td>
                  <td><span className={`badge ${statusBadgeCls[r.status] || "badge-gray"}`}>{r.status}</span></td>
                  <td>
                    <div style={{ display: "flex", gap: 6 }}>
                      {r.status === "PENDING"    && <button className="btn btn-primary btn-sm" onClick={() => approveRestaurant(r.id)}>Approve</button>}
                      {r.status === "APPROVED"   && <button className="btn btn-danger btn-sm"  onClick={() => toggleStatus(r.id)}>Suspend</button>}
                      {r.status === "SUSPENDED"  && <button className="btn btn-outline btn-sm" onClick={() => toggleStatus(r.id)}>Reinstate</button>}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

function RidersManagement({ onToast }) {
  const [riders, setRiders]     = useState(RIDERS);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm]         = useState({ name: "", phone: "", vehicle: "" });
  const [search, setSearch]     = useState("");

  const statusCls   = { AVAILABLE: "badge-green", ON_DELIVERY: "badge-brand", OFF_DUTY: "badge-gray" };
  const statusLabel = { AVAILABLE: "Available",   ON_DELIVERY: "On Delivery",  OFF_DUTY: "Off Duty"  };

  const cycleStatus = (id) => {
    setRiders(prev => prev.map(r => {
      if (r.id !== id) return r;
      const next = r.status === "AVAILABLE" ? "ON_DELIVERY" : r.status === "ON_DELIVERY" ? "OFF_DUTY" : "AVAILABLE";
      return { ...r, status: next };
    }));
    onToast("Rider status updated");
  };

  const handleAdd = () => {
    if (!form.name || !form.phone || !form.vehicle) return;
    setRiders(prev => [...prev, { ...form, id: Date.now(), status: "AVAILABLE", ordersCompleted: 0, rating: 5.0 }]);
    setForm({ name: "", phone: "", vehicle: "" });
    setShowForm(false);
    onToast("Rider added successfully");
  };

  const filtered = riders.filter(r => r.name.toLowerCase().includes(search.toLowerCase()));

  const miniStats = [
    { label: "Total Riders", val: riders.length },
    { label: "Available",    val: riders.filter(r => r.status === "AVAILABLE").length },
    { label: "On Delivery",  val: riders.filter(r => r.status === "ON_DELIVERY").length },
    { label: "Off Duty",     val: riders.filter(r => r.status === "OFF_DUTY").length },
  ];

  return (
    <>
      <div className="stats-grid" style={{ gridTemplateColumns: "repeat(4, 1fr)", marginBottom: 20 }}>
        {miniStats.map((s, i) => (
          <div key={i} className="stat-card" style={{ padding: 16 }}>
            <div className="stat-value" style={{ fontSize: 24 }}>{s.val}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "flex", gap: 12, marginBottom: 16, alignItems: "center" }}>
        <div className="search-bar" style={{ flex: 1 }}>
          <span className="search-icon">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          </span>
          <input placeholder="Search riders..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <button className="btn btn-primary" onClick={() => setShowForm(true)}>Add Rider</button>
      </div>

      {showForm && (
        <div className="modal-overlay" onClick={() => setShowForm(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title">Add New Rider</div>
              <button className="modal-close" onClick={() => setShowForm(false)}>x</button>
            </div>
            {[
              { label: "Full Name",     key: "name",    placeholder: "e.g. Ali Hassan"     },
              { label: "Phone Number",  key: "phone",   placeholder: "e.g. 0312-1234567"   },
              { label: "Vehicle",       key: "vehicle", placeholder: "e.g. Honda 125"       },
            ].map(f => (
              <div key={f.key} className="form-group">
                <label className="form-label">{f.label}</label>
                <input className="form-input" placeholder={f.placeholder} value={form[f.key]} onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))} />
              </div>
            ))}
            <div style={{ display: "flex", gap: 10, justifyContent: "flex-end", marginTop: 8 }}>
              <button className="btn btn-outline" onClick={() => setShowForm(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleAdd}>Add Rider</button>
            </div>
          </div>
        </div>
      )}

      <div className="card">
        <div className="table-wrap">
          <table>
            <thead><tr><th>Rider</th><th>Phone</th><th>Vehicle</th><th>Orders</th><th>Rating</th><th>Status</th><th>Action</th></tr></thead>
            <tbody>
              {filtered.map(r => (
                <tr key={r.id}>
                  <td>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div className="avatar" style={{ background: "var(--dark-2)", fontSize: 12 }}>{r.name.split(" ").map(n => n[0]).join("")}</div>
                      <strong>{r.name}</strong>
                    </div>
                  </td>
                  <td style={{ fontSize: 13, color: "var(--slate-500)" }}>{r.phone}</td>
                  <td style={{ fontSize: 13 }}>{r.vehicle}</td>
                  <td><strong>{r.ordersCompleted}</strong></td>
                  <td>{r.rating}</td>
                  <td><span className={`badge ${statusCls[r.status]}`}>{statusLabel[r.status]}</span></td>
                  <td><button className="btn btn-outline btn-sm" onClick={() => cycleStatus(r.id)}>Change Status</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

function AllOrders({ orders }) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("ALL");
  const filtered = orders
    .filter(o => filter === "ALL" || o.status === filter)
    .filter(o => o.id.toLowerCase().includes(search.toLowerCase()) || o.restaurantName.toLowerCase().includes(search.toLowerCase()));

  return (
    <>
      <div style={{ display: "flex", gap: 12, marginBottom: 20, flexWrap: "wrap", alignItems: "center" }}>
        <div className="search-bar" style={{ flex: 1, minWidth: 220 }}>
          <span className="search-icon">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          </span>
          <input placeholder="Search by order ID or restaurant..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        {["ALL","PENDING","PREPARING","OUT_FOR_DELIVERY","DELIVERED"].map(s => (
          <button key={s} className={`cat-tab ${filter === s ? "active" : ""}`} onClick={() => setFilter(s)}>
            {s === "ALL" ? "All" : s === "OUT_FOR_DELIVERY" ? "Delivering" : s.charAt(0) + s.slice(1).toLowerCase()}
            <span style={{ marginLeft: 5, background: filter === s ? "rgba(255,255,255,0.3)" : "var(--slate-100)", color: filter === s ? "white" : "var(--slate-500)", borderRadius: 20, padding: "0 6px", fontSize: 11 }}>
              {s === "ALL" ? orders.length : orders.filter(o => o.status === s).length}
            </span>
          </button>
        ))}
      </div>
      <div className="card">
        <div className="table-wrap">
          <table>
            <thead><tr><th>Order ID</th><th>Restaurant</th><th>Items</th><th>Payment</th><th>Total</th><th>Date</th><th>Status</th></tr></thead>
            <tbody>
              {filtered.map(o => (
                <tr key={o.id}>
                  <td><strong>{o.id}</strong></td>
                  <td>{o.restaurantName}</td>
                  <td style={{ color: "var(--slate-500)", fontSize: 13 }}>{o.items.length} item{o.items.length !== 1 ? "s" : ""}</td>
                  <td><span className={`badge ${o.paymentMethod === "CARD" ? "badge-blue" : "badge-gray"}`}>{o.paymentMethod}</span></td>
                  <td><strong style={{ color: "var(--brand)" }}>{formatCurrency(o.total)}</strong></td>
                  <td style={{ fontSize: 12, color: "var(--slate-400)" }}>{formatDate(o.date)}</td>
                  <td><StatusBadge status={o.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

// ── Nav icons ──
const DashIcon = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>;
const ResIcon  = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>;
const RiderIcon= () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="4"/><path d="M20 21a8 8 0 10-16 0"/></svg>;
const OrdIcon  = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/></svg>;


function AdminProfilePage() {
  const { user } = useApp();
  const fields = [
    { label: "Full Name",  value: user?.name  },
    { label: "Email",      value: user?.email },
    { label: "Role",       value: "Administrator" },
  ];
  return (
    <div style={{ maxWidth: 520 }}>
      <div className="card">
        <div className="card-header"><div className="card-title">My Account</div></div>
        <div className="card-body">
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 24, paddingBottom: 20, borderBottom: "1px solid var(--slate-100)" }}>
            <div className="avatar" style={{ width: 60, height: 60, fontSize: 20 }}>{user?.avatar}</div>
            <div>
              <div style={{ fontWeight: 800, fontSize: 17 }}>{user?.name}</div>
              <div style={{ fontSize: 13, color: "var(--slate-400)", marginTop: 2 }}>{user?.email}</div>
              <span className="badge badge-brand" style={{ marginTop: 6, display: "inline-block" }}>Administrator</span>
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

export default function AdminApp() {
  const { orders } = useApp();
  const [page, setPage] = useState("dashboard");
  const [toast, setToast] = useState(null);
  const pendingRestaurants = RESTAURANTS.filter(r => r.status === "PENDING").length;
  const showToast = useCallback((msg) => { setToast(msg); setTimeout(() => setToast(null), 3000); }, []);

  const nav = [{
    label: "Platform",
    items: [
      { key: "dashboard",   label: "Dashboard",   icon: <DashIcon />,  onClick: () => setPage("dashboard")   },
      { key: "restaurants", label: "Restaurants", icon: <ResIcon />,   onClick: () => setPage("restaurants"), badge: pendingRestaurants || null },
      { key: "riders",      label: "Riders",      icon: <RiderIcon />, onClick: () => setPage("riders")       },
      { key: "orders",      label: "All Orders",  icon: <OrdIcon />,   onClick: () => setPage("orders")       },
    ]
  }];

  const titles = {
    dashboard:   { title: "Admin Dashboard",   subtitle: "Platform-wide overview"                         },
    restaurants: { title: "Restaurants",        subtitle: "Manage all restaurants"                         },
    riders:      { title: "Delivery Riders",    subtitle: "Manage your delivery fleet"                     },
    profile:     { title: "My Profile",   subtitle: "Account details" },
    orders:      { title: "All Orders",         subtitle: `${orders.length} total orders across platform`  },
  };

  return (
    <Layout nav={nav} page={page} {...(titles[page] || titles.dashboard)} topbarRight={null} onAvatarClick={() => setPage("profile")}>
      {page === "dashboard"   && <AdminDashboard orders={orders} />}
      {page === "restaurants" && <RestaurantsManagement onToast={showToast} />}
      {page === "riders"      && <RidersManagement onToast={showToast} />}
      {page === "orders"      && <AllOrders orders={orders} />}
      {page === "profile"     && <AdminProfilePage />}
      {toast && <Toast message={toast} type="success" onClose={() => setToast(null)} />}
    </Layout>
  );
}
