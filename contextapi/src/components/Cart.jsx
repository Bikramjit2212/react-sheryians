
import React, { useContext } from "react";
import { myShop } from "../context/MyWeb";

const Cart = () => {

  let {cartItems}= useContext(myShop)
  const updateQuantity = (id, amount) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: Math.max(1, (item.quantity || 1) + amount),
            }
          : item
      )
    );
  };

  const removeItem = (id) => {
    setCartItems((prev) =>
      prev.filter((item) => item.id !== id)
    );
  };

  const totalPrice = cartItems.reduce(
    (total, item) =>
      total + item.price * (item.quantity || 1),
    0
  );

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <h1 className="text-3xl font-bold mb-2">
        Shopping Cart
      </h1>

      <p className="text-gray-500 mb-8">
        {cartItems.length} products in your cart
      </p>

      {cartItems.length === 0 ? (

        <div className="bg-white p-10 rounded-xl text-center">
          <h2 className="text-xl font-semibold">
            Your cart is empty!
          </h2>
          <p className="text-gray-500 mt-2">
            Add some products to continue shopping.
          </p>
        </div>

      ) : (

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Products */}
          <div className="lg:col-span-2 flex flex-col gap-4">

            {cartItems.map((item) => (

              <div
                key={item.id}
                className="bg-white p-5 rounded-xl flex flex-col sm:flex-row gap-5 shadow-sm"
              >

                <div className="bg-gray-50 rounded-lg w-full sm:w-36 h-36 p-3 shrink-0">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-contain"
                  />
                </div>

                <div className="flex-1 flex flex-col justify-between">

                  <div>
                    <p className="text-xs uppercase text-gray-400">
                      {item.category}
                    </p>

                    <h2 className="font-semibold text-lg mt-1">
                      {item.title}
                    </h2>

                    <p className="text-gray-500 text-sm mt-2">
                      ${item.price.toFixed(2)} / unit
                    </p>
                  </div>

                  <div className="flex justify-between items-center mt-4">

                    {/* Quantity */}
                    <div className="flex items-center gap-3">

                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                        disabled={(item.quantity || 1) === 1}
                        className="bg-gray-100 w-8 h-8 rounded-md disabled:opacity-40"
                      >
                        -
                      </button>

                      <span className="font-semibold">
                        {item.quantity || 1}
                      </span>

                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                        className="bg-gray-100 w-8 h-8 rounded-md"
                      >
                        +
                      </button>

                    </div>

                    {/* Remove */}
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-red-500 text-sm font-medium hover:text-red-700"
                    >
                      Remove
                    </button>

                  </div>

                </div>

                <div className="sm:text-right">
                  <p className="text-xs text-gray-400">
                    Subtotal
                  </p>

                  <h3 className="font-bold text-xl">
                    ${(item.price * (item.quantity || 1)).toFixed(2)}
                  </h3>
                </div>

              </div>

            ))}

          </div>

          {/* Order Summary */}
          <div className="bg-white p-6 rounded-xl shadow-sm h-fit">

            <h2 className="text-xl font-bold mb-6">
              Order Summary
            </h2>

            <div className="flex justify-between mb-4 text-gray-500">
              <span>Total Items</span>
              <span>
                {cartItems.reduce(
                  (sum, item) => sum + (item.quantity || 1),
                  0
                )}
              </span>
            </div>

            <div className="flex justify-between mb-4 text-gray-500">
              <span>Shipping</span>
              <span className="text-green-600">Free</span>
            </div>

            <div className="border-t pt-4 flex justify-between">
              <span className="font-semibold">Total</span>
              <span className="text-2xl font-bold">
                ${totalPrice.toFixed(2)}
              </span>
            </div>

            <button className="w-full bg-black text-white py-3 rounded-lg mt-6 hover:bg-gray-800 transition">
              Checkout
            </button>

          </div>

        </div>

      )}

    </div>
  );
};

export default Cart;
