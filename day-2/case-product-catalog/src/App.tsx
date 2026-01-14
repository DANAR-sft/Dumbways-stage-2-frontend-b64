import { useState } from "react";
import "./App.css";
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import { Button } from "./components/ui/button";
import Home from "./pages/home";
import Product from "./pages/product";
import About from "./pages/about";
import Login from "./pages/login";
import { AuthProvider } from "./context/auth-provider";
import { useAuth } from "./hooks/use-auth";
import PrivateRoute from "./lib/private-route";
import ThemeToggle from "./components/ui/theme-toggle";

function Header() {
  const { token, logout } = useAuth();

  return (
    <div className="flex border-b justify-center p-10 gap-2">
      <Button asChild variant="outline">
        <Link to="/">Home</Link>
      </Button>
      {token && (
        <Button asChild variant="outline">
          <Link to="/products">Products</Link>
        </Button>
      )}
      <Button asChild variant="outline">
        <Link to="/about">About</Link>
      </Button>

      {token ? (
        <Button onClick={logout} variant="destructive">
          Logout
        </Button>
      ) : (
        <Button asChild variant="outline">
          <Link to="/login">Login</Link>
        </Button>
      )}
      <ThemeToggle />
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/products"
            element={
              <PrivateRoute>
                <Product />
              </PrivateRoute>
            }
          ></Route>
          <Route path="/about" element={<About />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
