import React from "react";
import Services from "../component/Services";
import Cart from "../component/Cart"

export default function ServicePage() {
  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <Services />
      <Cart />
    </div>
  );
}
