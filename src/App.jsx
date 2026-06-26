import { AppProvider, useApp } from "./context/AppContext";
import LoginPage from "./pages/LoginPage";
import CustomerApp from "./pages/customer/CustomerApp";
import RestaurantApp from "./pages/restaurant/RestaurantApp";
import AdminApp from "./pages/admin/AdminApp";

function AppRouter() {
  const { user } = useApp();
  if (!user) return <LoginPage />;
  if (user.role === "customer") return <CustomerApp />;
  if (user.role === "restaurant") return <RestaurantApp />;
  if (user.role === "admin") return <AdminApp />;
  return <LoginPage />;
}

export default function App() {
  return (
    <AppProvider>
      <AppRouter />
    </AppProvider>
  );
}
