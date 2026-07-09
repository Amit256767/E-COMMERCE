import { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../components/ProductCard";

const Home = ({ search }) => {
  const [products, setProducts] = useState([]); 
  const [selectedCategory, setSelectedCategory] =
    useState("All");
  const [maxPrice, setMaxPrice] = useState(200000);
  const [sort, setSort] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get(
          "http://localhost:5000/api/products"
        );

        
        const data = Array.isArray(res.data)
          ? res.data
          : res.data.products || [];

        setProducts(data);
      } catch (err) {
        console.error("Failed to load products", err);
        setProducts([]); 
      }
    };

    fetchProducts();
  }, []);


  const safeProducts = Array.isArray(products)
    ? products
    : [];

  let filteredProducts = [...safeProducts];

  if (search) {
    filteredProducts = filteredProducts.filter((p) =>
      p?.name
        ?.toLowerCase()
        .includes(search.toLowerCase())
    );
  }

  if (selectedCategory !== "All") {
    filteredProducts = filteredProducts.filter(
      (p) => p?.category === selectedCategory
    );
  }

  filteredProducts = filteredProducts.filter(
    (p) => Number(p?.price) <= maxPrice
  );

  if (sort === "low") {
    filteredProducts.sort(
      (a, b) => a.price - b.price
    );
  }
  if (sort === "high") {
    filteredProducts.sort(
      (a, b) => b.price - a.price
    );
  }

  return (
    <div className="bg-gray-100 min-h-screen p-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* FILTERS */}
        <div className="bg-white p-4 rounded shadow h-fit">
          <h3 className="font-semibold mb-4">
            Filters
          </h3>

          {/* CATEGORY */}
          <div className="mb-4">
            <p className="font-medium mb-2">
              Category
            </p>
            {[
              "All",
              "Computers",
              "Mobiles",
              "Accessories",
              "Electronics",
            ].map((cat) => (
              <button
                key={cat}
                onClick={() =>
                  setSelectedCategory(cat)
                }
                className={`block w-full text-left px-2 py-1 rounded ${
                  selectedCategory === cat
                    ? "bg-blue-100 text-blue-600"
                    : "hover:bg-gray-100"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* PRICE */}
          <div className="mb-4">
            <p className="font-medium mb-2">
              Price
            </p>
            <input
              type="range"
              min="0"
              max="200000"
              step="5000"
              value={maxPrice}
              onChange={(e) =>
                setMaxPrice(Number(e.target.value))
              }
              className="w-full"
            />
            <p className="text-sm mt-1">
              Up to ₹{maxPrice}
            </p>
          </div>

          {/* SORT */}
          <div>
            <p className="font-medium mb-2">
              Sort By
            </p>
            <select
              className="w-full border rounded p-2"
              value={sort}
              onChange={(e) =>
                setSort(e.target.value)
              }
            >
              <option value="">
                Featured
              </option>
              <option value="low">
                Price: Low to High
              </option>
              <option value="high">
                Price: High to Low
              </option>
            </select>
          </div>
        </div>

        {/* PRODUCTS */}
        <div className="md:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.length === 0 && (
            <p className="text-gray-600">
              No products found
            </p>
          )}

          {filteredProducts.map((product) => (
            <ProductCard
              key={product._id}
              product={product}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
