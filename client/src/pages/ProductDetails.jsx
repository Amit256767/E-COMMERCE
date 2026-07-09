import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, removeFromCart } from "../features/cart/cartSlice";

const ProductDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();

  const cartItems = useSelector((state) => state.cart.items);
  const cartItem = cartItems.find((i) => i.product === id);

  const [product, setProduct] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      const { data } = await axios.get(
        `http://localhost:5000/api/products/${id}`
      );
      setProduct(data);
    };
    fetchProduct();
  }, [id]);

  if (!product) return <p className="p-6">Loading...</p>;

  const add = () => {
    dispatch(
      addToCart({
        product: product._id,
        name: product.name,
        price: product.price,
        image: product.image,
        qty: 1,
      })
    );
  };

  const increase = () => {
    if (!cartItem) return; 

    dispatch(
      addToCart({
        ...cartItem,
        image: cartItem.image || product.image,
        qty: cartItem.qty + 1,
      })
    );
  };

  const decrease = () => {
    if (!cartItem) return;

    if (cartItem.qty === 1) {
      dispatch(removeFromCart(product._id));
    } else {
      dispatch(
        addToCart({
          ...cartItem,
          image: cartItem.image || product.image,
          qty: cartItem.qty - 1,
        })
      );
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen p-6">
      <div className="max-w-5xl mx-auto bg-white p-6 rounded shadow grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="flex items-center justify-center">
          <img
            src={product.image}
            alt={product.name}
            className="max-h-96 object-contain"
          />
        </div>

        <div>
          <h1 className="text-2xl font-bold">{product.name}</h1>
          <p className="text-gray-600 mt-3">
            {product.description}
          </p>
          <p className="text-3xl font-bold mt-4">
            ₹{product.price}
          </p>

          {!cartItem ? (
            <button
              onClick={add}
              className="mt-6 bg-yellow-400 hover:bg-yellow-500 px-6 py-2 rounded font-semibold"
            >
              Add to Cart
            </button>
          ) : (
            <div className="mt-6 flex border rounded w-fit">
              <button onClick={decrease} className="px-4 py-2">
                −
              </button>
              <span className="px-4 py-2 font-semibold">
                {cartItem.qty}
              </span>
              <button onClick={increase} className="px-4 py-2">
                +
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
