import { useDispatch } from "react-redux";
import { addToCart } from "../redux/imageCartSlice";

const ImageCards = () => {
  const dispatch = useDispatch();

 const images = [
  {
    id: 1,
    title: "Deluxe Room",
    img: "https://images.unsplash.com/photo-1566073771259-6a8506099945",
    available: 3,
  },
  {
    id: 2,
    title: "Luxury Room",
    img: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85",
    available: 0,
  },
  {
    id: 3,
    title: "Premium Room",
    img: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb",
    available: 5,
  },
  {
    id: 4,
    title: "Suite Room",
    img: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa",
    available: 2,
  },
  {
    id: 5,
    title: "Sea View Room",
    img: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461",
    available: 1,
  },
  {
    id: 6,
    title: "Family Room",
    img: "https://images.unsplash.com/photo-1611892440504-42a792e24d32",
    available: 4,
  },
  {
    id: 7,
    title: "Executive Room",
    img: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af",
    available: 0,
  },
  {
    id: 8,
    title: "Garden View Room",
    img: "https://images.unsplash.com/photo-1590490360182-c33d57733427",
    available: 2,
  },
  {
    id: 9,
    title: "Classic Room",
    img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b",
    available: 6,
  },
  {
    id: 10,
    title: "Royal Suite",
    img: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2",
    available: 1,
  },
];


  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h2 className="text-3xl font-bold mb-8 text-gray-800">
        🏨 Room Gallery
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

export default ImageCards;
