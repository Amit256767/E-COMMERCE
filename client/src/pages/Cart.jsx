import { useDispatch, useSelector } from "react-redux";
import { addToCart, removeFromCart } from "../features/cart/cartSlice";

const Cart = () => {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);

  const total = items.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const increase = (item) => {
    dispatch(
      addToCart({
        ...item,
        qty: item.qty + 1,
      })
    );
  };

  const decrease = (item) => {
    if (item.qty === 1) {
      dispatch(removeFromCart(item.product));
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
    <div className="bg-gray-100 min-h-screen p-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* cart items */}
        <div className="md:col-span-2 bg-white p-4 rounded shadow">
          <h1 className="text-xl font-semibold mb-4">
            Shopping Cart
          </h1>

          {items.map((item) => (
            <div
              key={item.product}
              className="flex justify-between items-center border-b py-4"
            >
              <div>
                <p className="font-semibold">{item.name}</p>
                <p className="text-sm text-gray-600">
                  ₹{item.price}
                </p>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex border rounded">
                  <button
                    onClick={() => decrease(item)}
                    className="px-3 py-1"
                  >
                    −
                  </button>
                  <span className="px-3 py-1">
                    {item.qty}
                  </span>
                  <button
                    onClick={() => increase(item)}
                    className="px-3 py-1"
                  >
                    +
                  </button>
                </div>

                <button
                  onClick={() =>
                    dispatch(removeFromCart(item.product))
                  }
                  className="text-red-500 text-sm"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* summary */}
        <div className="bg-white p-4 rounded shadow h-fit">
          <h2 className="text-lg font-semibold mb-3">
            Order Summary
          </h2>
          <p className="mb-2">Items: {items.length}</p>
          <p className="text-xl font-bold mb-4">
            Total: ₹{total}
          </p>

          <button className="w-full bg-yellow-400 hover:bg-yellow-500 py-2 rounded font-semibold">
            Place Order
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
