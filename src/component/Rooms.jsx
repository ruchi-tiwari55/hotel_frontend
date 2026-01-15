import { useDispatch } from "react-redux";
import { addRoom } from "../redux/roomsCartSlice";
import roomsData from "../data/roomsData";

const Rooms = () => {
  const dispatch = useDispatch();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {roomsData.map(room => (
        <div key={room.id} className="border rounded shadow p-4 bg-white">
          <img src={room.image} alt={room.name} className="w-full h-40 object-cover rounded mb-3"/>
          <h2 className="text-xl font-bold mb-1">{room.name}</h2>
          <p className="text-gray-600 mb-2">{room.description}</p>
          <p className="font-bold mb-3">₹{room.price}</p>
          <button
            onClick={() => dispatch(addRoom(room))}
            className="w-full bg-blue-600 text-white py-2 rounded"
          >
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
};

export default Rooms;
