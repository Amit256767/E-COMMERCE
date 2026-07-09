import { useDispatch, useSelector } from "react-redux";
import { addToCart, removeFromCart } from "../features/cart/cartSlice";
import { useNavigate } from "react-router-dom";

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const cartItems = useSelector((state) => state.cart.items);
  const item = cartItems.find(
    (i) => i.product === product._id
  );

  const add = () => {
    dispatch(
      addToCart({
        product: product._id,
        name: product.name,
        price: product.price,
        qty: 1,
      })
    );
  };

  const increase = () => {
    dispatch(
      addToCart({
        ...item,
        qty: item.qty + 1,
      })
    );
  };

  const decrease = () => {
    if (item.qty === 1) {
      dispatch(removeFromCart(product._id));
    } else {
      dispatch(
        addToCart({
          ...item,
          qty: item.qty - 1,
        })
      );
    }
  };

  return (
    <div className="bg-white border rounded flex flex-col hover:shadow-lg transition">
      <div
        onClick={() => navigate(`/product/${product._id}`)}
        className="h-48 flex items-center justify-center bg-gray-50 cursor-pointer"
      >
        <img
          src={product.image}
          alt={product.name}
          className="max-h-40 object-contain"
        />
      </div>

      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-sm font-semibold">
          {product.name}
        </h3>

        <p className="text-xs text-gray-500">
          {product.category}
        </p>

        <p className="text-lg font-bold mt-2">
          ₹{product.price}
        </p>

        {!item ? (
          <button
            onClick={add}
            className="mt-auto bg-yellow-400 hover:bg-yellow-500 py-2 rounded font-semibold"
          >
            Add to Cart
          </button>
        ) : (
          <div className="mt-auto flex items-center justify-between border rounded">
            <button
              onClick={decrease}
              className="px-3 py-2 text-lg"
            >
              −
            </button>
            <span className="font-semibold">
              {item.qty}
            </span>
            <button
              onClick={increase}
              className="px-3 py-2 text-lg"
            >
              +
            </button>
          </div>
        )}

        {item && (
          <p className="text-green-600 text-xs mt-2">
            ✓ Added to cart
          </p>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
