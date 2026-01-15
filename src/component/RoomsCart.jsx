import { useDispatch, useSelector } from "react-redux";
import { clearRooms } from "../redux/roomsCartSlice";

const RoomsCart = () => {
  const rooms = useSelector((state) => state.roomsCart.rooms);
  const dispatch = useDispatch();

  return (
    <div>
      {rooms.map((room) => (
        <p key={room.id}>{room.title}</p>
      ))}

      <button
        onClick={() => dispatch(clearRooms())}
        className="bg-red-600 text-white px-4 py-2 rounded"
      >
        Clear Rooms
      </button>
    </div>
  );
};

export default RoomsCart;
