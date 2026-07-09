import { Routes, Route, Navigate } from "react-router-dom";
import { useEffect, useState } from "react";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Admin from "./pages/Admin";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ProductPreview from "./pages/ProductDetails";

function App() {
  const [user, setUser] = useState(null);
  const [search, setSearch] = useState("");

useEffect(() => {
  const storedUser = localStorage.getItem("userInfo");
  if (storedUser) {
   setUser(JSON.parse(storedUser));
  }
}, []);

  return (
    <>
      {user && (
          <Navbar
            search={search}
            setSearch={setSearch}
            user={user}
            setUser={setUser}
          />
      )}
        <Routes>
          <Route
            path="/login"
            element={<Login setUser={setUser} />}
          />
          
          <Route
            path="/register"
            element={<Register setUser={setUser} />}
          />

          <Route
            path="/"
            element={
              user ? <Home search={search} /> : <Navigate to="/login" />
            }
          />

          <Route
            path="/product/:id"
            element={
              user ? <ProductPreview /> : <Navigate to="/login" />
            }
          />

          <Route
            path="/cart"
            element={
              user ? <Cart /> : <Navigate to="/login" />
            }
          />

          <Route
            path="/admin"
            element={
              user ? <Admin /> : <Navigate to="/login" />
            }
          />

          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
    </>
  );
}

export default App;
