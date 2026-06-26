import { createContext, useContext, useState, useCallback } from "react";
import { USERS, ORDERS, FOOD_ITEMS } from "../data/mockData";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [user, setUser] = useState(null);
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState(ORDERS);
  const [foodItems, setFoodItems] = useState(FOOD_ITEMS);
  const login = (email, password) => {
    const found = USERS.find(u => u.email === email && u.password === password);
    if (found) { setUser(found); return { success: true }; }
    return { success: false, error: "Invalid email or password" };
  };

  const logout = () => { setUser(null); setCart([]); };

  const addToCart = useCallback((item) => {
    setCart(prev => {
      const exists = prev.find(c => c.id === item.id);
      if (exists) return prev.map(c => c.id === item.id ? { ...c, qty: c.qty + 1 } : c);
      return [...prev, { ...item, qty: 1 }];
    });
  }, []);

  const removeFromCart = useCallback((itemId) => setCart(prev => prev.filter(c => c.id !== itemId)), []);

  const updateQty = useCallback((itemId, delta) => {
    setCart(prev => prev.map(c => c.id === itemId ? { ...c, qty: c.qty + delta } : c).filter(c => c.qty > 0));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const placeOrder = useCallback((restaurantId, restaurantName, paymentMethod) => {
    const newOrder = {
      id: `DD-${1000 + orders.length + 1}`,
      customerId: user?.id,
      restaurantId,
      restaurantName,
      items: cart.map(c => ({ name: c.name, qty: c.qty, price: c.price })),
      total: cart.reduce((s, c) => s + c.price * c.qty, 0) + 50,
      status: "PENDING",
      paymentMethod,
      date: new Date().toISOString(),
      riderId: null,
      rating: null,
      review: null,
    };
    setOrders(prev => [newOrder, ...prev]);
    setCart([]);
    return newOrder;
  }, [cart, orders, user]);

  const updateOrderStatus = useCallback((orderId, status) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status } : o));
  }, []);

  const rateOrder = useCallback((orderId, rating, review) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, rating, review } : o));
  }, []);

  const toggleFoodAvailability = useCallback((itemId) => {
    setFoodItems(prev => prev.map(f => f.id === itemId ? { ...f, available: !f.available } : f));
  }, []);

  const addFoodItem = useCallback((item) => {
    setFoodItems(prev => [...prev, { ...item, id: Date.now() }]);
  }, []);

  const deleteFoodItem = useCallback((itemId) => {
    setFoodItems(prev => prev.filter(f => f.id !== itemId));
  }, []);

  const cartTotal = cart.reduce((s, c) => s + c.price * c.qty, 0);
  const cartCount = cart.reduce((s, c) => s + c.qty, 0);
  const myOrders = orders.filter(o => o.customerId === user?.id);

  return (
    <AppContext.Provider value={{
      user, login, logout,
      cart, cartTotal, cartCount, addToCart, removeFromCart, updateQty, clearCart, placeOrder,
      orders, myOrders, updateOrderStatus, rateOrder,
      foodItems, toggleFoodAvailability, addFoodItem, deleteFoodItem,
    }}>
      <>{children}</>
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
