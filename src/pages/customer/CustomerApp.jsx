import { useState, useCallback, useEffect } from "react";
import { useApp } from "../../context/AppContext";
import Layout from "../../components/Layout";
import Toast from "../../components/Toast";
import { StatusBadge, OrderTimeline, formatDate, formatCurrency } from "../../components/StatusHelpers";
import { RESTAURANTS, CUISINE_CATEGORIES } from "../../data/mockData";

// ─── SVG icon set (no emojis) ───
const Icon = ({ name, size = 16, color = "currentColor" }) => {
  const icons = {
    home: <><path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z"/><path d="M9 21V12h6v9"/></>,
    cart: <><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6"/></>,
    orders: <><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/></>,
    profile: <><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></>,
    logout: <><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></>,
    search: <><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></>,
    star: <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>,
    clock: <><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></>,
    bike: <><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="18.5" cy="17.5" r="3.5"/><path d="M15 6a1 1 0 000-2v2zm-10 0h10V4H5v2zm0 0l-1.5 6m1.5-6H3m11.5 5.5L12 6"/></>,
    check: <polyline points="20 6 9 17 4 12"/>,
    close: <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>,
    back: <><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></>,
    tag: <><path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></>,
    info: <><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></>,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {icons[name]}
    </svg>
  );
};

// ─── Skeleton ───
function Skeleton({ w = "100%", h = 20, r = 8, style = {} }) {
  return <div className="skeleton" style={{ width: w, height: h, borderRadius: r, ...style }} />;
}
function RestaurantCardSkeleton() {
  return (
    <div className="restaurant-card" style={{ cursor: "default" }}>
      <Skeleton h={150} r="12px 12px 0 0" />
      <div style={{ padding: 16, display: "flex", flexDirection: "column", gap: 8 }}>
        <Skeleton h={18} w="60%" />
        <Skeleton h={14} w="45%" />
        <Skeleton h={14} w="80%" />
      </div>
    </div>
  );
}

// ─── Food image with graceful fallback ───
function FoodImage({ item }) {
  const [failed, setFailed] = useState(false);
  const initials = item.name.split(" ").slice(0,2).map(w => w[0]).join("").toUpperCase();
  return (
    <div style={{ position: "relative", flexShrink: 0, width: 88, height: 88 }}>
      {failed ? (
        <div style={{ width: 88, height: 88, borderRadius: 10, background: "linear-gradient(135deg, var(--brand-light) 0%, var(--slate-100) 100%)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 2 }}>
          <span style={{ fontSize: 18, fontWeight: 800, color: "var(--brand-dark)" }}>{initials}</span>
          <span style={{ fontSize: 8, color: "var(--slate-400)", textAlign: "center", padding: "0 4px", lineHeight: 1.2 }}>{item.category}</span>
        </div>
      ) : (
        <img src={item.image} alt={item.name}
          style={{ width: 88, height: 88, objectFit: "cover", borderRadius: 10, display: "block" }}
          onError={() => setFailed(true)} />
      )}
      {item.discount && (
        <span style={{ position: "absolute", top: -6, left: -6, background: "#dc2626", color: "white", fontSize: 9, fontWeight: 700, padding: "2px 6px", borderRadius: 20 }}>{item.discount}</span>
      )}
      {item.dealLabel && !item.discount && (
        <span style={{ position: "absolute", top: -6, left: -6, background: "var(--brand)", color: "#0F172A", fontSize: 9, fontWeight: 700, padding: "2px 6px", borderRadius: 20 }}>{item.dealLabel}</span>
      )}
    </div>
  );
}

// ─── Restaurant ad banners (no free delivery) ───
const RESTAURANT_ADS = [
  {
    restaurantId: 1,
    restaurantName: "Burger Barn",
    title: "20% OFF All Burgers Today",
    subtitle: "Double smash patties, crispy sides & thick shakes. Limited time deal!",
    cta: "Order from Burger Barn",
    bg: "linear-gradient(120deg, #1a0a00 0%, #7c2d00 55%, #c2410c 100%)",
    img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&q=80",
    badge: "20% OFF",
    badgeColor: "#ef4444",
  },
  {
    restaurantId: 3,
    restaurantName: "Pizza Palace",
    title: "15% OFF on Every Pizza Order",
    subtitle: "Margherita, BBQ Chicken & more — always fresh, always hot.",
    cta: "Order from Pizza Palace",
    bg: "linear-gradient(120deg, #0f1f3d 0%, #1e3a6e 55%, #2563eb 100%)",
    img: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500&q=80",
    badge: "15% OFF",
    badgeColor: "#3b82f6",
  },
  {
    restaurantId: 6,
    restaurantName: "Sweet Cravings",
    title: "15% OFF Desserts This Weekend",
    subtitle: "Lava cakes, cheesecakes & more — satisfy your sweet tooth for less.",
    cta: "Order from Sweet Cravings",
    bg: "linear-gradient(120deg, #1a0523 0%, #4a1268 55%, #7c3aed 100%)",
    img: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500&q=80",
    badge: "15% OFF",
    badgeColor: "#8b5cf6",
  },
  {
    restaurantId: 2,
    restaurantName: "Desi Dhaba",
    title: "Authentic Desi Flavours",
    subtitle: "Karahi, Biryani, Naan — home-style cooking delivered to your door.",
    cta: "Order from Desi Dhaba",
    bg: "linear-gradient(120deg, #052e16 0%, #065f46 55%, #059669 100%)",
    img: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500&q=80",
    badge: "Popular",
    badgeColor: "#10b981",
  },
];

function PromoBanner({ onRestaurantSelect }) {
  const [active, setActive] = useState(0);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    const t = setInterval(() => goTo((active + 1) % RESTAURANT_ADS.length), 4500);
    return () => clearInterval(t);
  }, [active]);

  const goTo = (i) => {
    setAnimating(true);
    setTimeout(() => { setActive(i); setAnimating(false); }, 220);
  };

  const p = RESTAURANT_ADS[active];
  const handleClick = () => {
    const r = RESTAURANTS.find(r => r.id === p.restaurantId);
    if (r && onRestaurantSelect) onRestaurantSelect(r);
  };

  return (
    <div style={{ marginBottom: 32, borderRadius: 20, overflow: "hidden", boxShadow: "0 8px 32px rgba(0,0,0,0.18)", cursor: "pointer" }} onClick={handleClick}>
      <div style={{ background: p.bg, height: 200, display: "flex", alignItems: "stretch", position: "relative", opacity: animating ? 0 : 1, transition: "opacity 0.22s ease" }}>
        <div style={{ flex: 1, padding: "28px 32px", display: "flex", flexDirection: "column", justifyContent: "center", overflow: "hidden", zIndex: 3, position: "relative" }}>
          <span style={{ display: "inline-block", background: p.badgeColor, color: "white", fontSize: 11, fontWeight: 700, padding: "4px 10px", borderRadius: 20, marginBottom: 14, width: "fit-content" }}>
            {p.badge}
          </span>
          <h2 style={{ fontSize: 20, fontWeight: 900, color: "white", marginBottom: 6, lineHeight: 1.25, textShadow: "0 2px 8px rgba(0,0,0,0.3)", overflow: "hidden", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" }}>{p.title}</h2>
          <p style={{ fontSize: 12, color: "rgba(255,255,255,0.8)", marginBottom: 16, lineHeight: 1.45, overflow: "hidden", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" }}>{p.subtitle}</p>
          <button
            onClick={e => { e.stopPropagation(); handleClick(); }}
            style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "white", color: "#111827", border: "none", borderRadius: 10, padding: "10px 20px", fontSize: 13, fontWeight: 700, cursor: "pointer", width: "fit-content", boxShadow: "0 4px 12px rgba(0,0,0,0.2)", transition: "transform 0.15s", position: "relative", zIndex: 4 }}
            onMouseEnter={e => e.currentTarget.style.transform = "scale(1.04)"}
            onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
          >
            {p.cta}
          </button>
        </div>
        <div style={{ width: 260, position: "relative", flexShrink: 0, overflow: "hidden", zIndex: 1 }}>
          <img src={p.img} alt={p.restaurantName} style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.55 }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, rgba(0,0,0,0.45) 0%, transparent 60%)" }} />
        </div>
        <div style={{ position: "absolute", bottom: 16, right: 20, display: "flex", gap: 6, zIndex: 3 }}>
          {RESTAURANT_ADS.map((_, i) => (
            <button key={i} onClick={e => { e.stopPropagation(); goTo(i); }} style={{ width: i === active ? 22 : 7, height: 7, borderRadius: 20, background: i === active ? "white" : "rgba(255,255,255,0.4)", border: "none", cursor: "pointer", transition: "all 0.3s ease", padding: 0 }} />
          ))}
        </div>
        <div style={{ position: "absolute", top: 16, right: 20, background: "rgba(0,0,0,0.3)", color: "white", fontSize: 11, fontWeight: 700, padding: "3px 9px", borderRadius: 20, backdropFilter: "blur(4px)", zIndex: 3 }}>
          {active + 1} / {RESTAURANT_ADS.length}
        </div>
      </div>
    </div>
  );
}

// ─── Search bar ───
function SearchBar({ value, onChange }) {
  const [focused, setFocused] = useState(false);
  const suggestions = value.length > 1
    ? RESTAURANTS.filter(r => r.status === "APPROVED" && (r.name.toLowerCase().includes(value.toLowerCase()) || r.cuisine.toLowerCase().includes(value.toLowerCase()))).slice(0, 4)
    : [];

  return (
    <div style={{ position: "relative", flex: 1, maxWidth: 400 }}>
      <div className="search-bar" style={{ boxShadow: focused ? "0 0 0 3px rgba(13,148,136,0.15)" : "none" }}>
        <span className="search-icon"><Icon name="search" size={15} /></span>
        <input
          placeholder="Search restaurants or cuisines..."
          value={value}
          onChange={e => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setTimeout(() => setFocused(false), 150)}
        />
        {value && (
          <button onClick={() => onChange("")} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--slate-400)", display: "flex", alignItems: "center" }}>
            <Icon name="close" size={14} />
          </button>
        )}
      </div>
      {focused && suggestions.length > 0 && (
        <div style={{ position: "absolute", top: "calc(100% + 6px)", left: 0, right: 0, background: "white", borderRadius: "var(--radius-sm)", boxShadow: "var(--shadow-lg)", border: "1px solid var(--slate-200)", zIndex: 50, overflow: "hidden" }}>
          {suggestions.map(r => (
            <div key={r.id} onMouseDown={() => onChange(r.name)}
              style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 14px", cursor: "pointer", transition: "background 0.15s" }}
              onMouseEnter={e => e.currentTarget.style.background = "var(--surface)"}
              onMouseLeave={e => e.currentTarget.style.background = "white"}>
              <img src={r.image} alt={r.name} style={{ width: 36, height: 36, borderRadius: 8, objectFit: "cover" }} />
              <div>
                <div style={{ fontSize: 13, fontWeight: 600 }}>{r.name}</div>
                <div style={{ fontSize: 11, color: "var(--slate-400)" }}>{r.cuisine}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Restaurants page ───
const CATEGORY_IMAGES = {
  "All":      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=200&q=70",
  "Burgers":  "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200&q=70",
  "Desi":     "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=200&q=70",
  "Pizza":    "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=200&q=70",
  "Sushi":    "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=200&q=70",
  "Desserts": "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=200&q=70",
};

function RestaurantsPage({ onSelect, search }) {
  const [loading, setLoading] = useState(true);
  const [cuisine, setCuisine] = useState("All");

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(t);
  }, []);

  const cuisineMap = { "Burgers": "Burgers", "Desi": "Pakistani", "Pizza": "Pizza", "Sushi": "Japanese", "Desserts": "Desserts" };
  const approved = RESTAURANTS.filter(r => r.status === "APPROVED");
  const filtered = approved.filter(r => {
    const matchSearch = r.name.toLowerCase().includes(search.toLowerCase()) || r.cuisine.toLowerCase().includes(search.toLowerCase());
    const matchCuisine = cuisine === "All" || r.cuisine.toLowerCase().includes((cuisineMap[cuisine] || cuisine).toLowerCase());
    return matchSearch && matchCuisine;
  });

  return (
    <>
      <PromoBanner onRestaurantSelect={onSelect} />

      <div style={{ marginBottom: 28 }}>
        <h3 style={{ fontSize: 15, fontWeight: 700, color: "var(--slate-900)", marginBottom: 14 }}>What are you craving?</h3>
        <div style={{ display: "flex", gap: 12, overflowX: "auto", paddingBottom: 6, scrollbarWidth: "none" }}>
          {CUISINE_CATEGORIES.map(c => {
            const isActive = cuisine === c.label;
            return (
              <button key={c.label} onClick={() => setCuisine(c.label)} style={{ flexShrink: 0, width: 84, border: "none", background: "none", cursor: "pointer", padding: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
                <div style={{ width: 74, height: 74, borderRadius: 18, overflow: "hidden", position: "relative", border: isActive ? "3px solid var(--brand)" : "3px solid transparent", boxShadow: isActive ? "0 0 0 2px rgba(13,148,136,0.25), 0 4px 12px rgba(0,0,0,0.12)" : "0 2px 8px rgba(0,0,0,0.08)", transition: "all 0.2s ease", transform: isActive ? "scale(1.08)" : "scale(1)" }}>
                  <img src={CATEGORY_IMAGES[c.label]} alt={c.label} style={{ width: "100%", height: "100%", objectFit: "cover", filter: isActive ? "brightness(0.72)" : "brightness(0.88)" }} />
                  {isActive && <div style={{ position: "absolute", inset: 0, background: "rgba(13,148,136,0.22)" }} />}
                </div>
                <span style={{ fontSize: 12, fontWeight: isActive ? 700 : 500, color: isActive ? "var(--brand)" : "var(--slate-600)", transition: "all 0.2s" }}>{c.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
        <h2 style={{ fontSize: 16, fontWeight: 700, color: "var(--slate-900)" }}>
          {cuisine === "All" ? "All Restaurants" : cuisine} <span style={{ color: "var(--slate-400)", fontWeight: 400 }}>({filtered.length})</span>
        </h2>
      </div>

      {loading ? (
        <div className="restaurant-grid">{[1,2,3,4,5,6].map(i => <RestaurantCardSkeleton key={i} />)}</div>
      ) : filtered.length === 0 ? (
        <div className="empty-state">
          <div style={{ fontSize: 40, marginBottom: 12 }}><Icon name="search" size={40} color="var(--slate-300)" /></div>
          <h3>No restaurants found</h3>
          <p>Try a different search or category</p>
        </div>
      ) : (
        <div className="restaurant-grid">
          {filtered.map(r => (
            <div key={r.id} className="restaurant-card" onClick={() => onSelect(r)}>
              <div className="restaurant-card-img">
                {r.tag && <div className="restaurant-card-tag">{r.tag}</div>}
                {r.discount && (
                  <div style={{ position: "absolute", top: 10, right: 10, background: "#ef4444", color: "white", fontSize: 10, fontWeight: 700, padding: "3px 8px", borderRadius: 20 }}>{r.discount}</div>
                )}
                <img src={r.image} alt={r.name} />
              </div>
              <div className="restaurant-card-body">
                <div className="restaurant-card-name">{r.name}</div>
                <div className="restaurant-card-cuisine">{r.cuisine}</div>
                <div className="restaurant-card-meta">
                  <span> {r.rating} ({r.reviews})</span>
                  <span style={{ display: "flex", alignItems: "center", gap: 4 }}><Icon name="clock" size={12} color="var(--slate-400)" /> {r.deliveryTime}</span>
                  <span style={{ display: "flex", alignItems: "center", gap: 4 }}><Icon name="bike" size={12} color="var(--slate-400)" /> {formatCurrency(r.deliveryFee)}</span>
                </div>
                <div style={{ marginTop: 10 }}>
                  <span style={{ fontSize: 11, background: "var(--surface)", border: "1px solid var(--slate-200)", borderRadius: 6, padding: "3px 8px", color: "var(--slate-500)" }}>
                    Min. {formatCurrency(r.minOrder)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}

// ─── Menu page ───
function MenuPage({ restaurant, onBack, onToast }) {
  const { foodItems, addToCart, cart } = useApp();
  const [cat, setCat] = useState("All");
  const [menuLoading, setMenuLoading] = useState(true);

  useEffect(() => {
    setMenuLoading(true);
    const t = setTimeout(() => setMenuLoading(false), 800);
    return () => clearTimeout(t);
  }, [restaurant.id]);

  const items = foodItems.filter(f => f.restaurantId === restaurant.id && f.available);
  const cats = ["All", ...new Set(items.map(f => f.category))];
  const filtered = cat === "All" ? items : items.filter(f => f.category === cat);
  const cartItem = id => cart.find(c => c.id === id);

  return (
    <>
      <button className="btn btn-ghost" onClick={onBack} style={{ marginBottom: 16, display: "flex", alignItems: "center", gap: 6 }}>
        Back to restaurants
      </button>

      <div style={{ background: "var(--dark)", borderRadius: "var(--radius)", overflow: "hidden", marginBottom: 24, position: "relative" }}>
        <img src={restaurant.image} alt={restaurant.name} style={{ width: "100%", height: 200, objectFit: "cover", opacity: 0.5 }} />
        <div style={{ position: "absolute", inset: 0, padding: "24px 28px", display: "flex", alignItems: "flex-end" }}>
          <div>
            <h2 style={{ fontSize: 24, fontWeight: 800, color: "white", marginBottom: 6 }}>{restaurant.name}</h2>
            <div style={{ display: "flex", gap: 16, fontSize: 13, color: "rgba(255,255,255,0.85)", flexWrap: "wrap" }}>
              <span> {restaurant.rating} ({restaurant.reviews} reviews)</span>
              <span style={{ display: "flex", alignItems: "center", gap: 4 }}><Icon name="clock" size={12} color="rgba(255,255,255,0.7)" /> {restaurant.deliveryTime}</span>
              <span style={{ display: "flex", alignItems: "center", gap: 4 }}><Icon name="bike" size={12} color="rgba(255,255,255,0.7)" /> {formatCurrency(restaurant.deliveryFee)} delivery</span>
            </div>
          </div>
        </div>
      </div>

      <div className="category-tabs" style={{ marginBottom: 20 }}>
        {cats.map(c => <button key={c} className={`cat-tab ${cat === c ? "active" : ""}`} onClick={() => setCat(c)}>{c}</button>)}
      </div>

      {menuLoading ? (
        <div className="menu-grid">
          {[1,2,3,4].map(i => (
            <div key={i} className="food-card">
              <Skeleton w={88} h={88} r={10} style={{ flexShrink: 0 }} />
              <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
                <Skeleton h={16} w="70%" />
                <Skeleton h={12} w="90%" />
                <Skeleton h={12} w="60%" />
              </div>
            </div>
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="empty-state"><h3>No items in this category</h3></div>
      ) : (
        <div className="menu-grid">
          {filtered.map(item => {
            const inCart = cartItem(item.id);
            return (
              <div key={item.id} className="food-card">
                <FoodImage item={item} />
                <div className="food-card-info">
                  <div className="food-card-name">{item.name}</div>
                  <div className="food-card-desc">{item.description}</div>
                  <div className="food-card-footer">
                    <div style={{ display: "flex", alignItems: "baseline", gap: 0 }}>
                      <span className="food-price">{formatCurrency(item.price)}</span>
                      {item.originalPrice && <span className="food-price-original">{formatCurrency(item.originalPrice)}</span>}
                    </div>
                    {inCart ? (
                      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                        <span style={{ fontSize: 12, color: "var(--brand)", fontWeight: 600 }}>{inCart.qty} in cart</span>
                        <button className="btn btn-primary btn-sm" onClick={() => { addToCart(item); onToast(`${item.name} added!`); }}>+ Add</button>
                      </div>
                    ) : (
                      <button className="btn btn-primary btn-sm" onClick={() => { addToCart(item); onToast(`${item.name} added to cart!`); }}>+ Add</button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}

// ─── Cart page ───
function CartPage({ onToast }) {
  const { cart, cartTotal, updateQty, removeFromCart, clearCart, placeOrder } = useApp();
  const [payment, setPayment] = useState("CARD");
  const [placing, setPlacing] = useState(false);
  const [placed, setPlaced] = useState(null);

  if (placed) return (
    <div style={{ maxWidth: 500, margin: "40px auto", textAlign: "center" }}>
      <div style={{ width: 72, height: 72, borderRadius: "50%", background: "var(--brand-light)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px", animation: "bounceIn 0.5s ease" }}>
        <Icon name="check" size={36} color="var(--brand)" />
      </div>
      <h2 style={{ fontSize: 24, fontWeight: 800, marginBottom: 8 }}>Order Confirmed!</h2>
      <p style={{ color: "var(--slate-500)", marginBottom: 4 }}>Order <strong style={{ color: "var(--brand)" }}>{placed.id}</strong> is being processed.</p>
      <p style={{ color: "var(--slate-400)", fontSize: 13, marginBottom: 28 }}>Estimated delivery: 30–45 minutes</p>
      <div className="card" style={{ marginBottom: 24 }}>
        <div className="card-body"><OrderTimeline status="PENDING" /></div>
      </div>
      <button className="btn btn-primary btn-lg" onClick={() => setPlaced(null)}>Continue Ordering</button>
    </div>
  );

  if (cart.length === 0) return (
    <div className="empty-state">
      <div style={{ marginBottom: 12 }}><Icon name="cart" size={48} color="var(--slate-300)" /></div>
      <h3>Your cart is empty</h3>
      <p>Browse restaurants and add something delicious!</p>
    </div>
  );

  const restaurantId = cart[0]?.restaurantId;
  const restaurantName = RESTAURANTS.find(r => r.id === restaurantId)?.name || "";
  const deliveryFee = RESTAURANTS.find(r => r.id === restaurantId)?.deliveryFee || 50;

  const handlePlace = async () => {
    setPlacing(true);
    await new Promise(r => setTimeout(r, 1200));
    const order = placeOrder(restaurantId, restaurantName, payment);
    setPlaced(order);
    setPlacing(false);
  };

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: 24, alignItems: "start" }}>
      <div className="card">
        <div className="card-header">
          <div className="card-title">Cart ({cart.length} items)</div>
          <button className="btn btn-ghost btn-sm" onClick={clearCart} style={{ color: "var(--red)" }}>Clear all</button>
        </div>
        <div className="card-body">
          {cart.map(item => (
            <div key={item.id} className="cart-item">
              <img src={item.image} alt={item.name} style={{ width: 56, height: 56, objectFit: "cover", borderRadius: 8, flexShrink: 0 }} />
              <div className="cart-item-info">
                <div className="cart-item-name">{item.name}</div>
                <div className="cart-item-price">{formatCurrency(item.price)} each</div>
              </div>
              <div className="qty-control">
                <button className="qty-btn" onClick={() => updateQty(item.id, -1)}>−</button>
                <span className="qty-num">{item.qty}</span>
                <button className="qty-btn" onClick={() => updateQty(item.id, 1)}>+</button>
              </div>
              <div className="cart-item-total">{formatCurrency(item.price * item.qty)}</div>
              <button className="btn btn-ghost btn-sm" onClick={() => removeFromCart(item.id)} style={{ color: "var(--red)", display: "flex", alignItems: "center" }}>
                <Icon name="close" size={14} />
              </button>
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div className="card">
          <div className="card-header"><div className="card-title">Order Summary</div></div>
          <div className="card-body">
            {[["Subtotal", cartTotal], ["Delivery fee", deliveryFee], ["Taxes (5%)", Math.round(cartTotal * 0.05)]].map(([k, v]) => (
              <div key={k} style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "var(--slate-600)", marginBottom: 8 }}>
                <span>{k}</span><span>{formatCurrency(v)}</span>
              </div>
            ))}
            <hr className="divider" />
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 17, fontWeight: 800 }}>
              <span>Total</span>
              <span style={{ color: "var(--brand)" }}>{formatCurrency(cartTotal + deliveryFee + Math.round(cartTotal * 0.05))}</span>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header"><div className="card-title">Payment</div></div>
          <div className="card-body" style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {[{ val: "CARD", label: "Credit / Debit Card" }, { val: "COD", label: "Cash on Delivery" }].map(p => (
              <label key={p.val} style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer", padding: "10px 12px", border: `1.5px solid ${payment === p.val ? "var(--brand)" : "var(--slate-200)"}`, borderRadius: "var(--radius-sm)", background: payment === p.val ? "var(--brand-light)" : "white", transition: "all 0.15s" }}>
                <input type="radio" name="payment" value={p.val} checked={payment === p.val} onChange={() => setPayment(p.val)} />
                <span style={{ fontSize: 13, fontWeight: 600 }}>{p.label}</span>
              </label>
            ))}
          </div>
        </div>

        <button className="btn btn-primary btn-lg" style={{ width: "100%", justifyContent: "center" }} onClick={handlePlace} disabled={placing}>
          {placing ? "Placing Order..." : `Place Order — ${formatCurrency(cartTotal + deliveryFee + Math.round(cartTotal * 0.05))}`}
        </button>
      </div>
    </div>
  );
}

// ─── Rating modal ───
function RatingModal({ order, onClose, onSubmit }) {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [review, setReview] = useState("");

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title">Rate your order</div>
          <button className="modal-close" onClick={onClose}><Icon name="close" size={18} /></button>
        </div>
        <p style={{ fontSize: 13, color: "var(--slate-500)", marginBottom: 20 }}>How was your experience with <strong>{order.restaurantName}</strong>?</p>
        <div style={{ display: "flex", justifyContent: "center", gap: 8, marginBottom: 20 }}>
          {[1,2,3,4,5].map(s => (
            <button key={s} onMouseEnter={() => setHover(s)} onMouseLeave={() => setHover(0)} onClick={() => setRating(s)}
              style={{ fontSize: 34, background: "none", border: "none", cursor: "pointer", transition: "transform 0.15s", transform: (hover || rating) >= s ? "scale(1.2)" : "scale(1)", filter: (hover || rating) >= s ? "none" : "grayscale(1)", color: "var(--yellow)" }}>
              *
            </button>
          ))}
        </div>
        {rating > 0 && <div style={{ textAlign: "center", fontSize: 14, fontWeight: 700, color: "var(--brand)", marginBottom: 16 }}>{["", "Poor", "Fair", "Good", "Very Good", "Excellent!"][rating]}</div>}
        <div className="form-group">
          <label className="form-label">Tell us more (optional)</label>
          <textarea className="form-input" rows={3} placeholder="How was the food? Was it on time?" value={review} onChange={e => setReview(e.target.value)} style={{ resize: "none" }} />
        </div>
        <div style={{ display: "flex", gap: 10, justifyContent: "flex-end", marginTop: 8 }}>
          <button className="btn btn-outline" onClick={onClose}>Skip</button>
          <button className="btn btn-primary" onClick={() => { onSubmit(order.id, rating, review); onClose(); }} disabled={!rating}>Submit Review</button>
        </div>
      </div>
    </div>
  );
}

// ─── Orders page ───
function OrdersPage({ onToast }) {
  const { myOrders, rateOrder } = useApp();
  const [expanded, setExpanded] = useState(null);
  const [ratingOrder, setRatingOrder] = useState(null);

  if (myOrders.length === 0) return (
    <div className="empty-state">
      <div style={{ marginBottom: 12 }}><Icon name="orders" size={48} color="var(--slate-300)" /></div>
      <h3>No orders yet</h3>
      <p>Your order history will appear here</p>
    </div>
  );

  return (
    <>
      {ratingOrder && (
        <RatingModal
          order={ratingOrder}
          onClose={() => setRatingOrder(null)}
          onSubmit={(id, rating, review) => { rateOrder(id, rating, review); onToast("Thanks for your review!"); }}
        />
      )}
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {myOrders.map(order => (
          <div key={order.id} className="card" style={{ transition: "box-shadow 0.2s" }}>
            <div className="card-body">
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
                <div>
                  <div style={{ fontWeight: 800, fontSize: 15 }}>{order.restaurantName}</div>
                  <div style={{ fontSize: 12, color: "var(--slate-400)", marginTop: 2 }}>{order.id}  {formatDate(order.date)}</div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <StatusBadge status={order.status} />
                  <div style={{ fontWeight: 800, color: "var(--brand)", fontSize: 15 }}>{formatCurrency(order.total)}</div>
                </div>
              </div>

              {expanded === order.id && (
                <>
                  <OrderTimeline status={order.status} />
                  <hr className="divider" />
                  <div style={{ fontSize: 13, color: "var(--slate-600)" }}>
                    {order.items.map((it, i) => (
                      <div key={i} style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                        <span>{it.name} x {it.qty}</span>
                        <span>{formatCurrency(it.price * it.qty)}</span>
                      </div>
                    ))}
                    <hr className="divider" />
                    <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700, fontSize: 14 }}>
                      <span>Total</span><span>{formatCurrency(order.total)}</span>
                    </div>
                  </div>
                  {order.status === "DELIVERED" && (
                    <div style={{ marginTop: 14, padding: "12px 14px", background: "var(--surface)", borderRadius: "var(--radius-sm)", border: "1px solid var(--slate-200)" }}>
                      {order.rating ? (
                        <div>
                          <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
                            <span style={{ color: "var(--yellow)", fontSize: 18 }}>{order.rating} out of 5</span>
                            <span style={{ fontSize: 13, fontWeight: 700, color: "var(--brand)" }}>{order.rating}/5</span>
                          </div>
                          {order.review && <div style={{ fontSize: 13, color: "var(--slate-600)", fontStyle: "italic" }}>"{order.review}"</div>}
                        </div>
                      ) : (
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                          <span style={{ fontSize: 13, color: "var(--slate-500)" }}>How was your order?</span>
                          <button className="btn btn-outline btn-sm" onClick={() => setRatingOrder(order)}>Rate Order</button>
                        </div>
                      )}
                    </div>
                  )}
                </>
              )}

              <button className="btn btn-ghost btn-sm" onClick={() => setExpanded(expanded === order.id ? null : order.id)} style={{ marginTop: 8 }}>
                {expanded === order.id ? "Hide details" : "View details"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

// ─── Profile page ───
function ProfilePage() {
  const { user } = useApp();

  const fields = [
    { label: "Full Name",     value: user?.name    },
    { label: "Email Address", value: user?.email   },
    { label: "Phone Number",  value: user?.phone   },
    { label: "Address",       value: user?.address },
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
              <span className="badge badge-brand" style={{ marginTop: 6, display: "inline-block" }}>Customer</span>
            </div>
          </div>
          {fields.map(f => f.value ? (
            <div key={f.label} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid var(--slate-100)" }}>
              <span style={{ fontSize: 13, color: "var(--slate-400)", fontWeight: 500 }}>{f.label}</span>
              <span style={{ fontSize: 13, fontWeight: 600, color: "var(--slate-800)" }}>{f.value}</span>
            </div>
          ) : null)}
        </div>
      </div>
    </div>
  );
}

// ─── Main Customer App ───
export default function CustomerApp() {
  const { cartCount } = useApp();
  const [page, setPage] = useState("home");
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  const [search, setSearch] = useState("");
  const [toast, setToast] = useState(null);

  const showToast = useCallback((msg) => { setToast(msg); setTimeout(() => setToast(null), 3000); }, []);

  const nav = [{
    label: "Discover",
    items: [
      { key: "home",    label: "Restaurants", icon: <Icon name="home" size={16} />,    onClick: () => { setPage("home"); setSelectedRestaurant(null); } },
      { key: "cart",    label: "My Cart",      icon: <Icon name="cart" size={16} />,    onClick: () => setPage("cart"), badge: cartCount || null },
      { key: "orders",  label: "My Orders",    icon: <Icon name="orders" size={16} />,  onClick: () => setPage("orders") },
    ]
  }, {
    label: "Account",
    items: [
      { key: "profile", label: "Profile", icon: <Icon name="profile" size={16} />, onClick: () => setPage("profile") },
    ]
  }];

  const titleMap = {
    home:    { title: "Restaurants",  subtitle: "What are you craving today?" },
    menu:    { title: selectedRestaurant?.name || "Menu", subtitle: selectedRestaurant?.cuisine },
    cart:    { title: "My Cart",      subtitle: `${cartCount} item${cartCount !== 1 ? "s" : ""} in your cart` },
    orders:  { title: "My Orders",    subtitle: "Track and manage your orders" },
    profile: { title: "My Profile",   subtitle: "Manage your account and address" },
  };

  const currentPage = page === "menu" ? "menu" : page;
  const current = titleMap[currentPage] || titleMap.home;

  const topbarRight = (
    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
      {(page === "home" || page === "menu") && <SearchBar value={search} onChange={setSearch} />}
    </div>
  );

  return (
    <Layout nav={nav} page={page === "menu" ? "home" : page} title={current.title} subtitle={current.subtitle} topbarRight={topbarRight} onAvatarClick={() => setPage("profile")}>
      {page === "home"   && <RestaurantsPage onSelect={r => { setSelectedRestaurant(r); setPage("menu"); }} search={search} />}
      {page === "menu"   && selectedRestaurant && <MenuPage restaurant={selectedRestaurant} onBack={() => setPage("home")} onToast={showToast} />}
      {page === "cart"   && <CartPage onToast={showToast} />}
      {page === "orders" && <OrdersPage onToast={showToast} />}
      {page === "profile" && <ProfilePage />}
      {toast && <Toast message={toast} type="success" onClose={() => setToast(null)} />}
    </Layout>
  );
}
