import React from "react";
import { useSelector } from "react-redux";

const CartSummary = () => {
  const { items, totalAmount } = useSelector(state => state.servicesCart);

  return (
    <div className="fixed bottom-4 right-4 bg-white shadow-lg p-4 rounded">
      <h3 className="font-semibold">Cart Summary</h3>
      <ul>
        {items.map((item, idx) => (
          <li key={idx}>{item.item} - {item.price}</li>
        ))}
      </ul>
      <p className="mt-2 font-bold">Total: ₹{totalAmount}</p>
    </div>
  );
};

export default CartSummary;
