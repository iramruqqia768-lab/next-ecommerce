"use client";

import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const {
    cart,
    removeFromCart,
    increaseQty,
    decreaseQty,
  } = useCart();

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="min-h-screen bg-[#071a2f] text-white p-6">
      <h1 className="text-3xl font-bold mb-8">Your Cart 🛒</h1>

      {cart.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20">
          <h2 className="text-5xl">🛒</h2>
          <p className="text-gray-300 text-xl mt-3">
            Your cart is empty
          </p>
        </div>
      ) : (
        <>
          <div className="space-y-5">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex justify-between items-center bg-[#0b2a4a] p-5 rounded-xl"
              >
                <div className="flex items-center gap-5">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-24 h-24 object-cover rounded-lg bg-white"
                  />

                  <div>
                    <h2 className="font-bold text-lg">
                      {item.title}
                    </h2>

                    <p className="text-cyan-400 mt-1">
                      ${item.price}
                    </p>

                    <div className="flex items-center gap-3 mt-3">
                      <button
                        onClick={() => decreaseQty(item.id)}
                        className="w-8 h-8 rounded bg-gray-700 hover:bg-gray-600"
                      >
                        -
                      </button>

                      <span className="font-semibold">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() => increaseQty(item.id)}
                        className="w-8 h-8 rounded bg-gray-700 hover:bg-gray-600"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => removeFromCart(item.id)}
                  className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <div className="mt-8 bg-[#0b2a4a] rounded-xl p-6 flex justify-between items-center">
            <h2 className="text-2xl font-bold">
              Total
            </h2>

            <span className="text-3xl font-bold text-cyan-400">
              ${total.toFixed(2)}
            </span>
          </div>
        </>
      )}
    </div>
  );
}