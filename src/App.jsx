import { useState } from "react";
import { PRODUCTS } from "./data/products";

import Navbar from "./components/layout/Navbar";
import LoginPage from "./pages/auth/LoginPage";
import SignupPage from "./pages/auth/SignupPage";
import ShopPage from "./pages/shop/ShopPage";
import CartPage from "./pages/cart/CartPage";
import PaymentPage from "./pages/payment/PaymentPage";
import OrdersPage from "./pages/orders/OrdersPage";

export default function App() {
  const [authPage, setAuthPage] = useState("login"); // "login" | "signup"
  const [user, setUser] = useState(null);
  const [page, setPage] = useState("shop"); // "shop" | "cart" | "payment" | "orders"
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([
    { id: "LX-1001", date: "April 2, 2026", status: "Delivered", total: 448, items: [{ ...PRODUCTS[0], qty: 1 }, { ...PRODUCTS[2], qty: 1 }] },
    { id: "LX-1002", date: "April 7, 2026", status: "Shipped", total: 189, items: [{ ...PRODUCTS[3], qty: 1 }] },
  ]);

  const addToCart = (p) =>
    setCart((c) => {
      const existing = c.find((i) => i.id === p.id);
      return existing
        ? c.map((i) => (i.id === p.id ? { ...i, qty: i.qty + 1 } : i))
        : [...c, { ...p, qty: 1 }];
    });

  const updateCart = (id, qty) =>
    qty < 1 ? setCart((c) => c.filter((i) => i.id !== id)) : setCart((c) => c.map((i) => (i.id === id ? { ...i, qty } : i)));

  const removeFromCart = (id) => setCart((c) => c.filter((i) => i.id !== id));

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  const handlePaySuccess = () => {
    const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
    const total = subtotal + (subtotal > 300 ? 0 : 15);
    const newOrder = {
      id: `LX-${1003 + orders.length}`,
      date: new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }),
      status: "Processing",
      total,
      items: [...cart],
    };
    setOrders((o) => [newOrder, ...o]);
    setCart([]);
    setPage("orders");
  };

  if (!user) {
    return authPage === "login" ? (
      <LoginPage onLogin={(u) => setUser(u)} onGoSignup={() => setAuthPage("signup")} />
    ) : (
      <SignupPage onSignup={(u) => setUser(u)} onGoLogin={() => setAuthPage("login")} />
    );
  }

  return (
    <>
      <Navbar
        user={user}
        cartCount={cartCount}
        page={page}
        setPage={setPage}
        onLogout={() => {
          setUser(null);
          setAuthPage("login");
        }}
      />

      {page === "shop" && <ShopPage onAddToCart={addToCart} cart={cart} />}
      {page === "cart" && (
        <CartPage cart={cart} onUpdate={updateCart} onRemove={removeFromCart} onCheckout={() => setPage("payment")} />
      )}
      {page === "payment" && <PaymentPage cart={cart} onSuccess={handlePaySuccess} onBack={() => setPage("cart")} />}
      {page === "orders" && <OrdersPage orders={orders} />}
    </>
  );
}
