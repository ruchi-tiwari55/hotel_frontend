import { useDispatch } from "react-redux";
import { addToCart } from "../redux/imageCartSlice";

const MenuServices = () => {
  const dispatch = useDispatch();

const images = [
  // 🍽️ FOOD / RESTAURANT (10 images)
  {
    id: 1,
    title: "Luxury Dining",
    img: "https://images.unsplash.com/photo-1551218808-94e220e084d2",
    available: 6,
  },
  {
    id: 2,
    title: "Fine Dining Hall",
    img: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0",
    available: 4,
  },
  {
    id: 3,
    title: "Family Dinner Area",
    img: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5",
    available: 5,
  },
  {
    id: 4,
    title: "Sea View Restaurant",
    img: "https://images.unsplash.com/photo-1541542684-4c1a1f7f90c6",
    available: 3,
  },
  {
    id: 5,
    title: "Buffet Section",
    img: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092",
    available: 7,
  },
  {
    id: 6,
    title: "Premium Food Service",
    img: "https://images.unsplash.com/photo-1559339352-11d035aa65de",
    available: 5,
  },
  {
    id: 7,
    title: "Candle Light Dinner",
    img: "https://images.unsplash.com/photo-1528605248644-14dd04022da1",
    available: 2,
  },
  {
    id: 8,
    title: "Hotel Café",
    img: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4",
    available: 6,
  },
  {
    id: 9,
    title: "Breakfast Area",
    img: "https://images.unsplash.com/photo-1555992336-03a23cba3c8b",
    available: 4,
  },
  {
    id: 10,
    title: "Multi Cuisine Restaurant",
    img: "https://images.unsplash.com/photo-1521017432531-fbd92d768814",
    available: 5,
  },

  // 🏨 ROOMS (6 images)
  {
    id: 11,
    title: "Deluxe Room",
    img: "https://images.unsplash.com/photo-1618773928121-c32242e63f39",
    available: 3,
  },
  {
    id: 12,
    title: "Premium Room",
    img: "https://images.unsplash.com/photo-1590490360182-c33d57733427",
    available: 4,
  },
  {
    id: 13,
    title: "Luxury Room",
    img: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85",
    available: 2,
  },
  {
    id: 14,
    title: "Suite Room",
    img: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa",
    available: 1,
  },
  {
    id: 15,
    title: "Executive Room",
    img: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2",
    available: 0,
  },
  {
    id: 16,
    title: "Royal Suite",
    img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b",
    available: 2,
  },

  // 🌿 GARDEN / OUTDOOR (4 images)
  {
    id: 17,
    title: "Garden Restaurant",
    img: "https://images.unsplash.com/photo-1523528283115-9bf9b1699245",
    available: 3,
  },
  {
    id: 18,
    title: "Garden View Seating",
    img: "https://images.unsplash.com/photo-1508615070457-7baeba4003a1",
    available: 2,
  },
  {
    id: 19,
    title: "Outdoor Event Garden",
    img: "https://images.unsplash.com/photo-1498654896293-37aacf113fd9",
    available: 1,
  },
  {
    id: 20,
    title: "Open Lawn Dining",
    img: "https://images.unsplash.com/photo-1466979939565-131c4b39a51b",
    available: 4,
  },
];




  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h2 className="text-3xl font-bold mb-8 text-gray-800">
        🏨 All sevices available here 
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8">
        {images.map((item) => (
          <div
            key={item.id}
            className="group bg-white rounded-2xl shadow-md hover:shadow-xl transition-all overflow-hidden"
          >
            {/* IMAGE */}
            <div className="relative">
              <img
                src={item.img}
                alt={item.title}
                className="h-44 w-full object-cover group-hover:scale-105 transition-transform duration-300"
              />

              {/* Availability Badge */}
              <span
                className={`absolute top-3 right-3 text-xs px-3 py-1 rounded-full font-semibold ${
                  item.available > 0
                    ? "bg-green-600 text-white"
                    : "bg-red-600 text-white"
                }`}
              >
                {item.available > 0
                  ? `${item.available} Rooms Available`
                  : "Sold Out"}
              </span>

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </div>

            {/* CONTENT */}
            <div className="p-4 text-center">
              <h3 className="text-lg font-semibold text-gray-800">
                {item.title}
              </h3>

              <p className="text-sm text-gray-500 mt-1">
                Luxury comfort & premium service
              </p>

              <button
                disabled={item.available === 0}
                onClick={() => dispatch(addToCart(item))}
                className={`mt-4 w-full py-2 rounded-xl text-sm font-semibold transition-all
                  ${
                    item.available > 0
                      ? "bg-blue-600 text-white hover:bg-blue-700"
                      : "bg-gray-300 text-gray-600 cursor-not-allowed"
                  }`}
              >
                {item.available > 0 ? "Book Now" : "Not Available"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MenuServices;
