import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { fetchProducts } from "../features/products/productSlice";
import ProductPreview from "../components/ProductPreview";

const Admin = () => {
  const dispatch = useDispatch();
  const { products } = useSelector((state) => state.products);
  const authUser = useSelector((state) => state.auth.user);

  //token safety
  const token =
    authUser?.token || authUser?.user?.token || null;

  // form state
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [countInStock, setCountInStock] = useState("");
  const [category, setCategory] = useState("Computers");

  // edit state
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    dispatch(fetchProducts({}));
  }, [dispatch]);

  const resetForm = () => {
    setName("");
    setPrice("");
    setDescription("");
    setImage("");
    setCountInStock("");
    setCategory("Computers");
    setEditingId(null);
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    if (!token) {
      alert("Authentication error. Please login again.");
      return;
    }

    const payload = {
      name,
      price,
      description,
      image,
      countInStock,
      category: category || "Computers",
    };

    try {
      if (editingId) {
        // UPDATE
        await axios.put(
          `http://localhost:5000/api/products/${editingId}`,
          payload,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
      } else {
        // CREATE
        await axios.post(
          "http://localhost:5000/api/products",
          payload,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
      }

      resetForm();
      dispatch(fetchProducts({}));
    } catch (error) {
      console.error(
        "ADMIN ERROR:",
        error.response?.data || error.message
      );
      alert(error.response?.data || "Operation failed");
    }
  };

  const deleteProduct = async (id) => {
    if (!window.confirm("Delete this product?")) return;

    try {
      await axios.delete(
        `http://localhost:5000/api/products/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      dispatch(fetchProducts({}));
    } catch (error) {
      console.error(error.response?.data || error.message);
      alert("Delete failed");
    }
  };

  const startEdit = (product) => {
    setEditingId(product._id);
    setName(product.name);
    setPrice(product.price);
    setDescription(product.description);
    setImage(product.image || "");
    setCountInStock(product.countInStock);
    setCategory(product.category || "Computers");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">
        Admin Dashboard
      </h1>

      {/* preview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* form */}
        <div>
          <h2 className="text-2xl font-semibold mb-4">
            {editingId ? "Edit Product" : "Add New Product"}
          </h2>

          <form
            onSubmit={submitHandler}
            className="bg-white border rounded-lg shadow p-6 grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            <div>
              <label className="text-sm font-medium">
                Product Name
              </label>
              <input
                className="border p-2 w-full rounded mt-1"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="text-sm font-medium">
                Price (₹)
              </label>
              <input
                type="number"
                className="border p-2 w-full rounded mt-1"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="text-sm font-medium">
                Category
              </label>
              <select
                className="border p-2 w-full rounded mt-1"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                required
              >
                <option value="Computers">Computers</option>
                <option value="Mobiles">Mobiles</option>
                <option value="Accessories">Accessories</option>
                <option value="Electronics">Electronics</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-medium">
                Stock Count
              </label>
              <input
                type="number"
                className="border p-2 w-full rounded mt-1"
                value={countInStock}
                onChange={(e) =>
                  setCountInStock(e.target.value)
                }
                required
              />
            </div>

            <div className="md:col-span-2">
              <label className="text-sm font-medium">
                Image URL
              </label>
              <input
                className="border p-2 w-full rounded mt-1"
                value={image}
                onChange={(e) => setImage(e.target.value)}
              />
            </div>

            <div className="md:col-span-2">
              <label className="text-sm font-medium">
                Description
              </label>
              <textarea
                rows="3"
                className="border p-2 w-full rounded mt-1"
                value={description}
                onChange={(e) =>
                  setDescription(e.target.value)
                }
                required
              />
            </div>

            <div className="md:col-span-2 flex gap-2">
              <button className="bg-blue-600 hover:bg-blue-700 text-white py-2 rounded w-full font-semibold">
                {editingId
                  ? "Update Product"
                  : "Add Product"}
              </button>

              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="bg-gray-400 hover:bg-gray-500 text-white py-2 rounded w-full"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        {/* product preview */}
        <ProductPreview
          name={name}
          price={price}
          description={description}
          image={image}
          countInStock={countInStock}
        />
      </div>

      {/* product list */}
      <div className="mt-12">
        <h2 className="text-2xl font-semibold mb-4">
          All Products
        </h2>

        <div className="space-y-4">
          {products.map((product) => (
            <div
              key={product._id}
              className="bg-white border rounded p-4 flex justify-between items-center"
            >
              <div>
                <p className="font-semibold">
                  {product.name}
                </p>
                <p className="text-sm text-gray-600">
                  ₹{product.price} • {product.category}
                </p>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => startEdit(product)}
                  className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded"
                >
                  Edit
                </button>

                <button
                  onClick={() =>
                    deleteProduct(product._id)
                  }
                  className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Admin;
