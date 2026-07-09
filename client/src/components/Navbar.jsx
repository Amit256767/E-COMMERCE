import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

const Navbar = ({ search, setSearch, user, setUser }) => {
  const navigate = useNavigate();
  const cartItems = useSelector((state) => state.cart.items);

  const logout = () => {
    localStorage.removeItem("userInfo");
    setUser(null);
    navigate("/login");
  };

  return (
    <nav className="bg-slate-900 px-6 py-3 flex items-center justify-between">
      {/* nav logo */}
      <div className="flex items-center gap-4">
        <div
          className="text-white font-bold text-xl cursor-pointer"
          onClick={() => navigate("/")}
        >
          ShopKart
        </div>

        {user && (
          <div className="hidden md:flex flex-col text-white">
            <span className="text-xs opacity-70">
              Welcome back,
            </span>
            <span className="text-sm font-semibold">
              {(user.name && user.name.trim()) ||
                user.username ||
                user.email?.split("@")[0] ||
                "Admin"} 
            </span>
          </div>
        )}
      </div>

      {/* search */}
      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-[420px] px-4 py-2 rounded outline-none"
      />

      {/* home and admin */}
      <div className="flex items-center gap-6 text-white">
        <button onClick={() => navigate("/")}>
          Home
        </button>

        <button onClick={() => navigate("/admin")}>
          Admin
        </button>

        {/* cart */}
        <button
          onClick={() => navigate("/cart")}
          className="relative"
        >
          🛒 Cart
          {cartItems.length > 0 && (
            <span className="absolute -top-2 -right-3 bg-yellow-400 text-black text-xs px-2 rounded-full">
              {cartItems.length}
            </span>
          )}
        </button>

        <button
          onClick={logout}
          className="bg-red-500 px-4 py-1 rounded"
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
