import { useSelector, useDispatch } from "react-redux";
import { removeService } from "../redux/servicesCartSlice";
import { useNavigate } from "react-router-dom";

const ServicesCart = () => {
  const { items } = useSelector((state) => state.servicesCart);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const total = items.reduce(
    (sum, i) => sum + Number(i.price.replace("₹", "")),
    0
  );

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">🛒 Services Cart</h2>

      {items.length === 0 ? (
        <p>No services added</p>
      ) : (
        <>
          {items.map((item, index) => (
            <div
              key={index}
              className="flex justify-between items-center bg-white p-3 mb-2 rounded shadow"
            >
              <div>
                <p className="font-semibold">{item.item}</p>
                <p className="text-sm text-gray-500">{item.service}</p>
              </div>

              <div className="flex items-center gap-3">
                <span className="font-bold">{item.price}</span>
                <button
                  onClick={() => dispatch(removeService(item.item))}
                  className="text-red-600"
                >
                  ✖
                </button>
              </div>
            </div>
          ))}

          <div className="text-right font-bold mt-4">
            Total: ₹{total}
          </div>

          <button
            onClick={() => navigate("/payment")}
            className="mt-4 w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700"
          >
            Proceed to Payment
          </button>
        </>
      )}
    </div>
  );
};

export default ServicesCart;
